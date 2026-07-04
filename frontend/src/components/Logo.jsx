import { Truck } from 'lucide-react'
import { site } from '../data/site.js'

// Inline SVG-style wordmark so the site works without an uploaded logo asset.
// Swap for an <img src={site.logo}/> once you have a real logo file.
export default function Logo({ variant = 'dark', className = '' }) {
  const isWhite = variant === 'white'
  return (
    <span className={`inline-flex items-center gap-2 ${className}`}>
      <span
        className="grid h-9 w-9 place-items-center rounded-lg bg-accent text-white"
        aria-hidden="true"
      >
        <Truck size={20} strokeWidth={2.4} />
      </span>
      <span className="flex flex-col leading-none">
        <span
          className={`font-heading text-lg font-extrabold tracking-tight ${
            isWhite ? 'text-white' : 'text-primary'
          }`}
        >
          {site.brandShort}
          <span className="text-accent">.</span>
        </span>
        <span
          className={`text-[10px] font-semibold uppercase tracking-[0.16em] ${
            isWhite ? 'text-white/60' : 'text-ink-muted'
          }`}
        >
          Logistics
        </span>
      </span>
    </span>
  )
}
