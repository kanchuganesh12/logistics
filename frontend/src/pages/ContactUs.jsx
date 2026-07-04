import { MapPin, Phone, Mail, Clock, MessageCircle, Facebook, Instagram, Twitter, Linkedin } from 'lucide-react'
import Seo from '../components/Seo.jsx'
import PageHero from '../components/PageHero.jsx'
import LeadForm from '../components/LeadForm.jsx'
import { site, whatsappLink } from '../data/site.js'

const localBusinessLd = {
  '@context': 'https://schema.org',
  '@type': 'MovingCompany',
  name: site.brand,
  url: site.domain,
  telephone: site.phonePrimary,
  email: site.email,
  address: {
    '@type': 'PostalAddress',
    streetAddress: site.address.line1,
    addressLocality: site.address.city,
    addressRegion: site.address.state,
    postalCode: site.address.postalCode,
    addressCountry: site.address.country,
  },
}

export default function ContactUs() {
  return (
    <>
      <Seo
        title="Contact Us"
        description="Contact Abhiram Logistics for transport, packers & movers and storage enquiries. Call, email or WhatsApp us — we respond quickly."
        path="/contact-us"
        jsonLd={localBusinessLd}
      />
      <PageHero title="Contact Us" subtitle="We're here to help — reach out any time." crumb="Contact Us" />

      <section className="section">
        <div className="container-x grid gap-10 lg:grid-cols-2">
          {/* Form */}
          <div className="card p-6 md:p-8">
            <h2 className="text-2xl font-bold text-ink">Send Us a Message</h2>
            <p className="mt-1 text-ink-muted">Fill in the form and our team will get back to you shortly.</p>
            <div className="mt-6">
              <LeadForm source="contact" showEmail />
            </div>
          </div>

          {/* Info */}
          <div className="space-y-4">
            <div className="card p-6 md:p-8">
              <h3 className="text-lg font-bold text-ink">Get in Touch</h3>
              <ul className="mt-5 space-y-4 text-[15px]">
                <li className="flex items-start gap-3">
                  <MapPin size={20} className="mt-0.5 shrink-0 text-accent" />
                  <span className="text-ink-muted">{site.address.full}</span>
                </li>
                <li className="flex items-center gap-3">
                  <Phone size={20} className="shrink-0 text-accent" />
                  <span className="text-ink-muted">
                    <a href={`tel:${site.phonePrimaryDigits}`} className="hover:text-accent">{site.phonePrimary}</a>
                    {' · '}
                    <a href={`tel:${site.phoneSecondary.replace(/\s/g, '')}`} className="hover:text-accent">{site.phoneSecondary}</a>
                  </span>
                </li>
                <li className="flex items-center gap-3">
                  <Mail size={20} className="shrink-0 text-accent" />
                  <a href={`mailto:${site.email}`} className="text-ink-muted hover:text-accent">{site.email}</a>
                </li>
                <li className="flex items-center gap-3">
                  <Clock size={20} className="shrink-0 text-accent" />
                  <span className="text-ink-muted">{site.hours}</span>
                </li>
              </ul>

              <div className="mt-6 flex items-center gap-3">
                <a href={site.social.facebook} aria-label="Facebook" className="grid h-9 w-9 place-items-center rounded-lg bg-bg-soft text-primary hover:bg-accent hover:text-white"><Facebook size={17} /></a>
                <a href={site.social.instagram} aria-label="Instagram" className="grid h-9 w-9 place-items-center rounded-lg bg-bg-soft text-primary hover:bg-accent hover:text-white"><Instagram size={17} /></a>
                <a href={site.social.x} aria-label="X" className="grid h-9 w-9 place-items-center rounded-lg bg-bg-soft text-primary hover:bg-accent hover:text-white"><Twitter size={17} /></a>
                <a href={site.social.linkedin} aria-label="LinkedIn" className="grid h-9 w-9 place-items-center rounded-lg bg-bg-soft text-primary hover:bg-accent hover:text-white"><Linkedin size={17} /></a>
              </div>
            </div>

            <a
              href={whatsappLink('Hello, I have an enquiry.')}
              target="_blank"
              rel="noopener noreferrer"
              className="btn flex w-full bg-success text-white hover:opacity-90"
            >
              <MessageCircle size={18} /> Chat with us on WhatsApp
            </a>
          </div>
        </div>

        {/* Map */}
        <div className="container-x mt-10">
          <div className="overflow-hidden rounded-2xl border border-line">
            <iframe
              title="Abhiram Logistics location"
              src={site.mapEmbed}
              width="100%"
              height="380"
              style={{ border: 0 }}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </section>
    </>
  )
}
