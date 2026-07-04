import Seo from '../components/Seo.jsx'
import PageHero from '../components/PageHero.jsx'
import { site } from '../data/site.js'

const sections = [
  {
    h: '1. Introduction',
    p: `These Terms & Conditions govern your use of the ${site.brand} website and services. By engaging our transport, relocation or storage services, you agree to these terms. Please read them carefully.`,
  },
  {
    h: '2. Services',
    p: 'We provide logistics, packers & movers, relocation and storage services. Service scope, timelines and pricing are confirmed at the time of booking based on a survey of your requirements. Quotations are estimates and may be revised if actual volume or conditions differ materially.',
  },
  {
    h: '3. Bookings & Payments',
    p: 'A confirmed booking may require an advance. Balance payments are due as per the agreed schedule, typically before delivery. Prices are inclusive of the services specified in your quotation; additional services requested during the job may incur extra charges.',
  },
  {
    h: '4. Customer Responsibilities',
    p: 'You are responsible for declaring the accurate nature of goods, disclosing hazardous or prohibited items, and ensuring access at pickup and delivery locations. Prohibited, illegal or hazardous items will not be accepted for transport or storage.',
  },
  {
    h: '5. Liability & Insurance',
    p: 'We handle every consignment with due care. Our liability is limited to the terms of the service agreement and any transit or storage insurance purchased. We recommend opting for insurance coverage for high-value goods. Claims must be reported within the notified time window.',
  },
  {
    h: '6. Storage Terms',
    p: 'Stored goods remain your property. Storage fees are billed periodically and must be kept current. We reserve the right to recover dues in accordance with applicable law where storage charges remain unpaid for an extended period after due notice.',
  },
  {
    h: '7. Cancellations',
    p: 'Cancellation requests should be made as early as possible. Advance amounts may be adjusted against costs already incurred for materials, crew scheduling or vehicle allocation, as applicable.',
  },
  {
    h: '8. Contact',
    p: `For any questions regarding these terms, contact us at ${site.email} or ${site.phonePrimary}.`,
  },
]

export default function Terms() {
  return (
    <>
      <Seo
        title="Terms & Conditions"
        description={`Terms & Conditions for using ${site.brand} logistics, relocation and storage services.`}
        path="/terms"
      />
      <PageHero title="Terms & Conditions" crumb="Terms & Conditions" />

      <section className="section">
        <div className="container-x mx-auto max-w-3xl">
          <p className="text-sm text-ink-muted">Last updated: July 2026</p>
          <div className="mt-8 space-y-8">
            {sections.map((s) => (
              <div key={s.h}>
                <h2 className="text-xl font-bold text-ink">{s.h}</h2>
                <p className="mt-3 leading-relaxed text-ink-muted">{s.p}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
