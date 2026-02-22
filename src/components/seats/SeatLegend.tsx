import { formatPrice } from '../../lib/seats'

const LEGEND_ITEMS = [
  { label: 'Standard', colour: 'bg-seat-standard', price: 8.5 },
  { label: 'Premium', colour: 'bg-seat-premium', price: 11 },
  { label: 'VIP', colour: 'bg-seat-vip', price: 14.5 },
  { label: 'Occupied', colour: 'bg-seat-occupied', price: null },
  { label: 'Selected', colour: 'bg-white', price: null },
]

export function SeatLegend() {
  return (
    <div className="flex flex-wrap items-center justify-center gap-4 rounded-[var(--radius-card)] bg-surface p-4">
      {LEGEND_ITEMS.map((item) => (
        <div key={item.label} className="flex items-center gap-2">
          <div className={`h-5 w-5 rounded-t-md ${item.colour}`} />
          <span className="text-sm text-muted">
            {item.label}
            {item.price !== null && (
              <span className="ml-1 text-white">{formatPrice(item.price)}</span>
            )}
          </span>
        </div>
      ))}
    </div>
  )
}
