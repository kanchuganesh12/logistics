import { Link } from 'react-router-dom'
import { MapPin, Phone, Mail, Facebook, Instagram, Twitter, Linkedin } from 'lucide-react'
import { site } from '../data/site.js'
import Logo from './Logo.jsx'

const logisticsLinks = [
  { label: 'Packers & Movers', to: '/services/packers-and-movers' },
  { label: 'Household Shifting', to: '/services/household-shifting' },
  { label: 'Packing & Unpacking', to: '/services/packing-and-unpacking' },
  { label: 'Domestic Relocation', to: '/services/domestic-relocation' },
]
const storageLinks = [
  { label: 'Household Storage', to: '/services/household-storage' },
  { label: 'Business Storage', to: '/services/business-storage' },
  { label: 'Documents Storage', to: '/services/documents-storage' },
]
const companyLinks = [
  { label: 'About Us', to: '/about-us' },
  { label: 'Vision & Mission', to: '/about-us#vision' },
  { label: 'Our Team', to: '/our-team' },
  { label: 'Terms & Conditions', to: '/terms' },
]

function Col({ title, links }) {
  return (
    <div>
      <h4 className="mb-4 text-sm font-semibold uppercase tracking-wider text-white">{title}</h4>
      <ul className="space-y-2.5">
        {links.map((l) => (
          <li key={l.to + l.label}>
            <Link to={l.to} className="text-[14.5px] text-white/70 transition hover:text-accent">
              {l.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  )
}

export default function Footer() {
  return (
    <footer className="bg-primary-dark text-white">
      <div className="container-x grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <Logo variant="white" />
          <p className="mt-5 flex items-start gap-2 text-[14.5px] text-white/70">
            <MapPin size={18} className="mt-0.5 shrink-0 text-accent" />
            <span>{site.address.full}</span>
          </p>
          <a href={`tel:${site.phonePrimaryDigits}`} className="mt-3 flex items-center gap-2 text-[14.5px] text-white/70 hover:text-accent">
            <Phone size={16} className="text-accent" /> {site.phonePrimary}
          </a>
          <a href={`tel:${site.phoneSecondary.replace(/\s/g, '')}`} className="mt-2 flex items-center gap-2 text-[14.5px] text-white/70 hover:text-accent">
            <Phone size={16} className="text-accent" /> {site.phoneSecondary}
          </a>
          <a href={`mailto:${site.email}`} className="mt-2 flex items-center gap-2 text-[14.5px] text-white/70 hover:text-accent">
            <Mail size={16} className="text-accent" /> {site.email}
          </a>
        </div>

        <Col title="Company" links={companyLinks} />
        <Col title="Logistics Solutions" links={logisticsLinks} />
        <Col
          title="Storage & Quick Links"
          links={[...storageLinks, { label: 'Gallery', to: '/gallery' }, { label: 'Contact Us', to: '/contact-us' }]}
        />
      </div>

      <div className="border-t border-white/10">
        <div className="container-x flex flex-col items-center justify-between gap-4 py-5 sm:flex-row">
          <p className="text-[13.5px] text-white/60">
            © {new Date().getFullYear()} {site.brand}. All rights reserved.
          </p>
          <div className="flex items-center gap-4">
            <a href={site.social.facebook} aria-label="Facebook" className="text-white/70 hover:text-accent"><Facebook size={18} /></a>
            <a href={site.social.instagram} aria-label="Instagram" className="text-white/70 hover:text-accent"><Instagram size={18} /></a>
            <a href={site.social.x} aria-label="X" className="text-white/70 hover:text-accent"><Twitter size={18} /></a>
            <a href={site.social.linkedin} aria-label="LinkedIn" className="text-white/70 hover:text-accent"><Linkedin size={18} /></a>
          </div>
        </div>
      </div>
    </footer>
  )
}
