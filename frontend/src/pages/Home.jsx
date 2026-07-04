import { Link } from 'react-router-dom'
import { CheckCircle2 } from 'lucide-react'
import Seo from '../components/Seo.jsx'
import SectionHeading from '../components/SectionHeading.jsx'
import Reveal from '../components/Reveal.jsx'
import QuoteWidget from '../components/QuoteWidget.jsx'
import ServiceCard from '../components/ServiceCard.jsx'
import StatsBand from '../components/StatsBand.jsx'
import ClientMarquee from '../components/ClientMarquee.jsx'
import TestimonialCarousel from '../components/TestimonialCarousel.jsx'
import CtaBanner from '../components/CtaBanner.jsx'
import Icon from '../components/Icon.jsx'
import { services } from '../data/services.js'
import { whyUs } from '../data/stats.js'
import { site } from '../data/site.js'

const localBusinessLd = {
  '@context': 'https://schema.org',
  '@type': 'MovingCompany',
  name: site.brand,
  image: `${site.domain}/images/og-default.jpg`,
  '@id': site.domain,
  url: site.domain,
  telephone: site.phonePrimary,
  email: site.email,
  priceRange: '₹₹',
  address: {
    '@type': 'PostalAddress',
    streetAddress: site.address.line1,
    addressLocality: site.address.city,
    addressRegion: site.address.state,
    postalCode: site.address.postalCode,
    addressCountry: site.address.country,
  },
  geo: { '@type': 'GeoCoordinates', latitude: site.address.geo.lat, longitude: site.address.geo.lng },
  openingHoursSpecification: {
    '@type': 'OpeningHoursSpecification',
    dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
    opens: '09:00',
    closes: '19:00',
  },
}

export default function Home() {
  return (
    <>
      <Seo
        title=""
        description="Abhiram Logistics offers end-to-end transport, packers & movers, and secure storage across South India. Get a free quote for household shifting, relocation and warehousing."
        path="/"
        jsonLd={localBusinessLd}
      />

      {/* ===== Hero ===== */}
      <section className="relative overflow-hidden bg-gradient-to-br from-primary-dark to-primary">
        <img
          src="https://images.unsplash.com/photo-1601584115197-04ecc0da31d7?auto=format&fit=crop&w=1600&q=70"
          alt=""
          aria-hidden="true"
          className="absolute inset-0 h-full w-full object-cover opacity-20"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-primary-dark via-primary-dark/85 to-primary/40" />

        <div className="container-x relative flex min-h-[52vh] flex-col justify-center py-12 md:min-h-[70vh] md:py-16">
          <h1 className="sr-only">
            {site.brand} — End-to-End Logistics, Storage & Relocation Solutions in South India
          </h1>
          {/* Horizontal quote bar */}
          <Reveal className="w-full">
            <QuoteWidget />
          </Reveal>
        </div>
      </section>

      {/* ===== About intro ===== */}
      <section className="section">
        <div className="container-x grid items-center gap-12 lg:grid-cols-2">
          <Reveal>
            <img
              src="https://images.unsplash.com/photo-1578575437130-527eed3abbec?auto=format&fit=crop&w=1200&q=70"
              alt="Abhiram logistics fleet and warehouse operations"
              loading="lazy"
              className="w-full rounded-2xl object-cover shadow-lg"
            />
          </Reveal>
          <Reveal delay={0.1}>
            <p className="eyebrow mb-3">Who We Are</p>
            <h2 className="text-[26px] font-bold leading-tight text-ink md:text-[34px]">
              {site.brand} — Transport and Logistics Services
            </h2>
            <div className="mt-5 space-y-4 text-[16px] leading-relaxed text-ink-muted">
              <p>
                We are a leading provider of freight forwarding and logistics services, specialising in
                end-to-end supply chain management. From first-mile pickup to final delivery, we move
                goods reliably across South India and beyond.
              </p>
              <p>
                Quality of service is a continuous effort for us. Over the years we have earned a
                predominant place in road transport and logistics management by pairing a modern fleet
                with trained crews and transparent processes.
              </p>
            </div>
            <ul className="mt-6 space-y-3">
              {['Pan-South-India network', 'Trained & verified crew', 'Real-time shipment updates'].map((t) => (
                <li key={t} className="flex items-center gap-3 text-ink">
                  <CheckCircle2 size={20} className="shrink-0 text-success" />
                  {t}
                </li>
              ))}
            </ul>
            <Link to="/about-us" className="btn-outline mt-8">Learn More About Us</Link>
          </Reveal>
        </div>
      </section>

      {/* ===== Clients ===== */}
      <section className="section bg-bg-soft">
        <div className="container-x">
          <SectionHeading eyebrow="Our Clients" title="Trusted by Leading Brands" />
        </div>
        <ClientMarquee />
      </section>

      {/* ===== Services grid ===== */}
      <section className="section">
        <div className="container-x">
          <SectionHeading eyebrow="What We Do" title="Our Services" subtitle="Comprehensive logistics and storage solutions tailored to your needs." />
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((s, i) => (
              <Reveal key={s.slug} delay={(i % 3) * 0.08}>
                <ServiceCard service={s} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ===== Stats ===== */}
      <StatsBand />

      {/* ===== Why choose us ===== */}
      <section className="section bg-bg-soft">
        <div className="container-x">
          <SectionHeading
            eyebrow="Why Us"
            title="Why We're Different"
            subtitle="Thousands of families and businesses trust us to move and store what matters most."
          />
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {whyUs.map((w, i) => (
              <Reveal key={w.title} delay={(i % 4) * 0.08}>
                <div className="card h-full p-6">
                  <div className="mb-4 grid h-12 w-12 place-items-center rounded-xl bg-primary/10 text-primary">
                    <Icon name={w.icon} size={24} />
                  </div>
                  <h3 className="font-bold text-ink">{w.title}</h3>
                  <p className="mt-2 text-[14.5px] leading-relaxed text-ink-muted">{w.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ===== Testimonials ===== */}
      <section className="section">
        <div className="container-x">
          <SectionHeading eyebrow="Testimonials" title="What Our Customers Say" />
          <TestimonialCarousel />
        </div>
      </section>

      {/* ===== CTA ===== */}
      <CtaBanner />
    </>
  )
}
