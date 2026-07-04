import { MessageCircle, Phone } from 'lucide-react'
import { site, whatsappLink } from '../data/site.js'

export default function WhatsAppFloat() {
  return (
    <>
      {/* WhatsApp — bottom right */}
      <a
        href={whatsappLink("Hello, I'm looking for a logistics / storage quote.")}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat on WhatsApp"
        className="fixed bottom-5 right-5 z-40"
      >
        <span className="absolute inset-0 animate-pulse-ring rounded-full bg-success" />
        <span className="relative grid h-14 w-14 place-items-center rounded-full bg-success text-white shadow-lg transition hover:scale-105">
          <MessageCircle size={26} />
        </span>
      </a>

      {/* Call now — bottom left, mobile only */}
      <a
        href={`tel:${site.phonePrimaryDigits}`}
        aria-label="Call now"
        className="fixed bottom-5 left-5 z-40 grid h-14 w-14 place-items-center rounded-full bg-primary text-white shadow-lg transition hover:scale-105 sm:hidden"
      >
        <Phone size={24} />
      </a>
    </>
  )
}
