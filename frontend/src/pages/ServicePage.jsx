import { useParams } from 'react-router-dom'
import { CheckCircle2, Phone, MessageCircle } from 'lucide-react'
import Seo from '../components/Seo.jsx'
import NotFound from './NotFound.jsx'
import PageHero from '../components/PageHero.jsx'
import SectionHeading from '../components/SectionHeading.jsx'
import Reveal from '../components/Reveal.jsx'
import StepsRow from '../components/StepsRow.jsx'
import FaqAccordion from '../components/FaqAccordion.jsx'
import ServiceCard from '../components/ServiceCard.jsx'
import LeadForm from '../components/LeadForm.jsx'
import CtaBanner from '../components/CtaBanner.jsx'
import { getService, services } from '../data/services.js'
import { site, whatsappLink } from '../data/site.js'

export default function ServicePage() {
  const { slug } = useParams()
  const service = getService(slug)

  if (!service) return <NotFound />

  const related = services.filter((s) => s.slug !== service.slug).slice(0, 3)

  const serviceLd = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    serviceType: service.title,
    provider: { '@type': 'MovingCompany', name: site.brand, telephone: site.phonePrimary },
    areaServed: 'South India',
    name: `${service.title} | ${site.brand}`,
    description: service.overview[0],
  }

  return (
    <>
      <Seo
        title={`${service.title} in Bangalore`}
        description={service.overview[0].slice(0, 155)}
        path={`/services/${service.slug}`}
        image={service.heroImage}
        jsonLd={serviceLd}
      />
      <PageHero title={service.title} subtitle={service.short} crumb={service.title} image={service.heroImage} />

      <section className="section">
        <div className="container-x grid gap-12 lg:grid-cols-[1.6fr,1fr]">
          {/* Main column */}
          <div>
            {/* Overview */}
            <Reveal>
              <img
                src={service.heroImage}
                alt={service.title}
                loading="lazy"
                className="mb-8 w-full rounded-2xl object-cover shadow-md"
              />
              <p className="eyebrow mb-3">Overview</p>
              <h2 className="text-2xl font-bold text-ink md:text-[28px]">{service.title}</h2>
              <div className="mt-4 space-y-4 text-[16px] leading-relaxed text-ink-muted">
                {service.overview.map((p, i) => <p key={i}>{p}</p>)}
              </div>
            </Reveal>

            {/* What's included */}
            <div className="mt-12">
              <h3 className="text-xl font-bold text-ink">What's Included</h3>
              <div className="mt-5 grid gap-3 sm:grid-cols-2">
                {service.included.map((item) => (
                  <div key={item} className="flex items-start gap-3 rounded-xl border border-line bg-white p-4">
                    <CheckCircle2 size={20} className="mt-0.5 shrink-0 text-success" />
                    <span className="text-[15px] text-ink">{item}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* How it works */}
            <div className="mt-12">
              <h3 className="mb-6 text-xl font-bold text-ink">How It Works</h3>
              <StepsRow steps={service.steps} />
            </div>

            {/* FAQ */}
            <div className="mt-12">
              <h3 className="mb-6 text-xl font-bold text-ink">Frequently Asked Questions</h3>
              <FaqAccordion faqs={service.faqs} />
            </div>
          </div>

          {/* Sidebar */}
          <aside className="lg:sticky lg:top-24 lg:self-start">
            <div className="card p-6">
              <h3 className="text-lg font-bold text-ink">Request a Quick Quote</h3>
              <p className="mt-1 text-sm text-ink-muted">Get a tailored quote for {service.title.toLowerCase()}.</p>
              <div className="mt-5">
                <LeadForm source="service_page" defaultService={service.title} showEmail={false} />
              </div>
              <div className="mt-5 grid grid-cols-2 gap-3">
                <a href={`tel:${site.phonePrimaryDigits}`} className="btn-outline">
                  <Phone size={16} /> Call
                </a>
                <a
                  href={whatsappLink(`Hi, I'm interested in ${service.title}.`)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn bg-success text-white hover:opacity-90"
                >
                  <MessageCircle size={16} /> WhatsApp
                </a>
              </div>
            </div>
          </aside>
        </div>
      </section>

      {/* Other services */}
      <section className="section bg-bg-soft">
        <div className="container-x">
          <SectionHeading eyebrow="Explore More" title="Other Services" />
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {related.map((s) => (
              <ServiceCard key={s.slug} service={s} />
            ))}
          </div>
        </div>
      </section>

      <CtaBanner title={`Ready to book ${service.title}?`} text="Get in touch and we'll take it from here." />
    </>
  )
}
