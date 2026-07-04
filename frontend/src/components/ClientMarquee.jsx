import { clients } from '../data/clients.js'

function LogoItem({ name, logo }) {
  return (
    <div className="mx-8 flex h-16 shrink-0 items-center">
      <img
        src={logo}
        alt={name}
        loading="lazy"
        onError={(e) => {
          // Graceful fallback to a text chip if the logo file is missing.
          e.currentTarget.style.display = 'none'
          e.currentTarget.nextSibling.style.display = 'inline-flex'
        }}
        className="h-9 w-auto object-contain opacity-60 grayscale transition hover:opacity-100 hover:grayscale-0"
      />
      <span
        style={{ display: 'none' }}
        className="items-center rounded-lg border border-line px-4 py-2 text-sm font-semibold text-ink-muted"
      >
        {name}
      </span>
    </div>
  )
}

export default function ClientMarquee() {
  const row = [...clients, ...clients]
  return (
    <div className="marquee-wrap relative overflow-hidden">
      <div className="marquee-track">
        {row.map((c, i) => (
          <LogoItem key={i} {...c} />
        ))}
      </div>
      {/* edge fades */}
      <div className="pointer-events-none absolute inset-y-0 left-0 w-16 bg-gradient-to-r from-white to-transparent" />
      <div className="pointer-events-none absolute inset-y-0 right-0 w-16 bg-gradient-to-l from-white to-transparent" />
    </div>
  )
}
