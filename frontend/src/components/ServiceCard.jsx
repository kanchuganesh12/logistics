import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import Icon from './Icon.jsx'

export default function ServiceCard({ service }) {
  return (
    <Link
      to={`/services/${service.slug}`}
      className="card-hover group flex flex-col p-6"
    >
      <div className="mb-5 grid h-12 w-12 place-items-center rounded-xl bg-accent/10 text-accent">
        <Icon name={service.icon} size={24} />
      </div>
      <h3 className="text-lg font-bold text-ink">{service.title}</h3>
      <p className="mt-2 flex-1 text-[15px] leading-relaxed text-ink-muted">{service.short}</p>
      <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-accent">
        Learn more
        <ArrowRight size={16} className="transition group-hover:translate-x-1" />
      </span>
    </Link>
  )
}
