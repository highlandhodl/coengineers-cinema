import type { VercelRequest, VercelResponse } from '@vercel/node'

const TMDB_BASE = 'https://api.themoviedb.org/3'
const TOKEN = process.env.TMDB_API_TOKEN

const ALLOWED_PATHS = [
  /^\/movie\/now_playing/,
  /^\/movie\/\d+$/,
  /^\/movie\/\d+\/videos/,
  /^\/genre\/movie\/list/,
]

export default async function handler(req: VercelRequest, res: VercelResponse) {
  if (req.method !== 'GET') {
    return res.status(405).json({ error: 'Method not allowed' })
  }

  if (!TOKEN) {
    return res.status(500).json({ error: 'TMDB token not configured' })
  }

  const path = req.query.path as string
  if (!path) {
    return res.status(400).json({ error: 'Missing path parameter' })
  }

  // Validate the path against allowlist
  const decodedPath = decodeURIComponent(path)
  const pathOnly = decodedPath.split('?')[0]
  const isAllowed = ALLOWED_PATHS.some((pattern) => pattern.test(pathOnly))
  if (!isAllowed) {
    return res.status(403).json({ error: 'Path not allowed' })
  }

  try {
    const separator = decodedPath.includes('?') ? '&' : '?'
    const url = `${TMDB_BASE}${decodedPath}${separator}language=en-GB`

    const response = await fetch(url, {
      headers: {
        Authorization: `Bearer ${TOKEN}`,
        'Content-Type': 'application/json',
      },
    })

    if (!response.ok) {
      return res.status(response.status).json({ error: `TMDB API error: ${response.statusText}` })
    }

    const data = await response.json()

    // Cache for 5 minutes
    res.setHeader('Cache-Control', 's-maxage=300, stale-while-revalidate=600')
    return res.status(200).json(data)
  } catch (err) {
    return res.status(500).json({ error: 'Failed to fetch from TMDB' })
  }
}
