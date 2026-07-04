import { Phone, Mail, Facebook, Instagram, Twitter, Linkedin, FileDown } from 'lucide-react'
import { site } from '../data/site.js'

export default function TopBar() {
  return (
    <div className="hidden bg-primary-dark text-white md:block">
      <div className="container-x flex h-10 items-center justify-between text-[13px]">
        <div className="flex items-center gap-5">
          <a href={`tel:${site.phonePrimaryDigits}`} className="flex items-center gap-1.5 hover:text-accent">
            <Phone size={14} /> {site.phonePrimary}
          </a>
          <a href={`mailto:${site.email}`} className="flex items-center gap-1.5 hover:text-accent">
            <Mail size={14} /> {site.email}
          </a>
        </div>
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-3">
            <a href={site.social.facebook} aria-label="Facebook" className="hover:text-accent"><Facebook size={15} /></a>
            <a href={site.social.instagram} aria-label="Instagram" className="hover:text-accent"><Instagram size={15} /></a>
            <a href={site.social.x} aria-label="X" className="hover:text-accent"><Twitter size={15} /></a>
            <a href={site.social.linkedin} aria-label="LinkedIn" className="hover:text-accent"><Linkedin size={15} /></a>
          </div>
          <span className="h-4 w-px bg-white/20" />
          <a href={site.brochure} className="flex items-center gap-1.5 hover:text-accent">
            <FileDown size={14} /> Download Brochure
          </a>
        </div>
      </div>
    </div>
  )
}
