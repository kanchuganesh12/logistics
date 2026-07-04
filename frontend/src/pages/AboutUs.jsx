import { Target, Eye } from 'lucide-react'
import Seo from '../components/Seo.jsx'
import PageHero from '../components/PageHero.jsx'
import SectionHeading from '../components/SectionHeading.jsx'
import Reveal from '../components/Reveal.jsx'
import StatsBand from '../components/StatsBand.jsx'
import CtaBanner from '../components/CtaBanner.jsx'
import Icon from '../components/Icon.jsx'
import { values } from '../data/stats.js'
import { site } from '../data/site.js'

export default function AboutUs() {
  return (
    <>
      <Seo
        title="About Us"
        description="Learn about Abhiram Logistics — a trusted transport, packers & movers and storage company serving homes and businesses across South India."
        path="/about-us"
      />
      <PageHero title="About Us" subtitle="Your reliable partner for transport, relocation and storage." crumb="About Us" />

      {/* Story */}
      <section className="section">
        <div className="container-x grid items-center gap-12 lg:grid-cols-2">
          <Reveal>
            <img
              src="https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=1200&q=70"
              alt="Abhiram team and operations"
              loading="lazy"
              className="w-full rounded-2xl object-cover shadow-lg"
            />
          </Reveal>
          <Reveal delay={0.1}>
            <p className="eyebrow mb-3">Our Story</p>
            <h2 className="text-[26px] font-bold leading-tight text-ink md:text-[32px]">
              Moving South India forward, one shipment at a time
            </h2>
            <div className="mt-5 space-y-4 text-[16px] leading-relaxed text-ink-muted">
              <p>
                {site.brand} began with a simple belief — that logistics should be reliable, transparent
                and stress-free. What started as a small fleet has grown into a trusted network of
                vehicles, warehouses and trained professionals serving thousands of customers.
              </p>
              <p>
                Today we handle household shifting, domestic relocation, packers & movers and secure
                storage for both families and enterprises. Our focus never changes: treat every
                consignment as if it were our own, and deliver on our word.
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Vision & Mission */}
      <section id="vision" className="section bg-bg-soft">
        <div className="container-x">
          <SectionHeading eyebrow="Our Purpose" title="Vision & Mission" />
          <div className="grid gap-6 md:grid-cols-2">
            <Reveal>
              <div className="card h-full p-8">
                <div className="mb-4 grid h-12 w-12 place-items-center rounded-xl bg-accent/10 text-accent">
                  <Eye size={24} />
                </div>
                <h3 className="text-xl font-bold text-ink">Our Vision</h3>
                <p className="mt-3 leading-relaxed text-ink-muted">
                  To be South India's most trusted logistics and storage partner — recognised for
                  reliability, care and technology-driven service that customers can depend on.
                </p>
              </div>
            </Reveal>
            <Reveal delay={0.1}>
              <div className="card h-full p-8">
                <div className="mb-4 grid h-12 w-12 place-items-center rounded-xl bg-primary/10 text-primary">
                  <Target size={24} />
                </div>
                <h3 className="text-xl font-bold text-ink">Our Mission</h3>
                <p className="mt-3 leading-relaxed text-ink-muted">
                  To deliver safe, on-time and transparent logistics and storage solutions, backed by
                  trained people and real-time visibility, at prices that are fair to every customer.
                </p>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="section">
        <div className="container-x">
          <SectionHeading eyebrow="What Drives Us" title="Our Core Values" />
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {values.map((v, i) => (
              <Reveal key={v.title} delay={(i % 4) * 0.08}>
                <div className="card h-full p-6 text-center">
                  <div className="mx-auto mb-4 grid h-12 w-12 place-items-center rounded-xl bg-accent/10 text-accent">
                    <Icon name={v.icon} size={24} />
                  </div>
                  <h3 className="font-bold text-ink">{v.title}</h3>
                  <p className="mt-2 text-[14.5px] leading-relaxed text-ink-muted">{v.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <StatsBand />
      <CtaBanner />
    </>
  )
}
