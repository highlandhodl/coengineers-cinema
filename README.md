# CoEngineers Cinema

A polished cinema booking app built with React, Vite, and Tailwind CSS. Browse films, pick showtimes, select seats, and manage bookings — all in the browser.

## Quick Start

```bash
# Install dependencies
npm install

# Set up environment
cp .env.example .env
# Add your TMDB Read Access Token to .env

# Run development server
npm run dev
```

## Tech Stack

- **React 19** + TypeScript
- **Vite** for builds
- **Tailwind CSS 4** with CoEngineers brand tokens
- **React Router 7** for navigation
- **TMDB API** for movie data
- **localStorage** for booking persistence

## Features

- Browse now-playing films with search and genre filtering
- View film details with trailers
- Interactive seat selection with tiered pricing
- Booking confirmation with visual ticket design
- Booking history with cancel support

## TMDB API

This app requires a [TMDB API](https://www.themoviedb.org/settings/api) Read Access Token. Add it to your `.env` file:

```
VITE_TMDB_API_TOKEN=your_token_here
```

## Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start dev server |
| `npm run build` | Production build |
| `npm run preview` | Preview production build |
| `npm run lint` | Run ESLint |
