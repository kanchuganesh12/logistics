import { Link } from 'react-router-dom'
import { ChevronRight } from 'lucide-react'

export default function PageHero({ title, subtitle, crumb, image }) {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-primary-dark to-primary">
      {image && (
        <img
          src={image}
          alt=""
          aria-hidden="true"
          loading="lazy"
          className="absolute inset-0 h-full w-full object-cover opacity-20"
        />
      )}
      <div className="absolute inset-0 bg-primary-dark/40" />
      <div className="container-x relative py-16 md:py-24">
        <h1 className="text-3xl font-bold text-white md:text-[44px]">{title}</h1>
        {subtitle && <p className="mt-3 max-w-2xl text-white/75">{subtitle}</p>}
        <nav className="mt-5 flex items-center gap-1.5 text-sm text-white/70" aria-label="Breadcrumb">
          <Link to="/" className="hover:text-accent">Home</Link>
          <ChevronRight size={15} />
          <span className="text-white">{crumb || title}</span>
        </nav>
      </div>
    </section>
  )
}
