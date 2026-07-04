import { User } from 'lucide-react'
import Seo from '../components/Seo.jsx'
import PageHero from '../components/PageHero.jsx'
import SectionHeading from '../components/SectionHeading.jsx'
import Reveal from '../components/Reveal.jsx'
import CtaBanner from '../components/CtaBanner.jsx'
import { team } from '../data/team.js'
import { site } from '../data/site.js'

export default function OurTeam() {
  return (
    <>
      <Seo
        title="Our Team"
        description="Meet the people behind Abhiram Logistics — an experienced team dedicated to safe, on-time transport, relocation and storage."
        path="/our-team"
      />
      <PageHero title="Our Team" subtitle="The people who move your world with care." crumb="Our Team" />

      {/* Leadership message */}
      <section className="section">
        <div className="container-x mx-auto max-w-3xl text-center">
          <p className="eyebrow mb-3">Leadership Message</p>
          <h2 className="text-[26px] font-bold leading-tight text-ink md:text-[32px]">
            A team built on trust and hard work
          </h2>
          <p className="mt-5 text-[17px] leading-relaxed text-ink-muted">
            “Every move we make carries someone's memories or someone's livelihood. Our team turns up
            every day to protect that trust — with skill, honesty and genuine care. That commitment is
            what has made {site.brand} the partner thousands of customers rely on.”
          </p>
          <p className="mt-5 font-semibold text-ink">{team[0].name}</p>
          <p className="text-sm text-ink-muted">{team[0].role}</p>
        </div>
      </section>

      {/* Team grid */}
      <section className="section bg-bg-soft">
        <div className="container-x">
          <SectionHeading eyebrow="Meet the Team" title="People Behind Abhiram" />
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {team.map((m, i) => (
              <Reveal key={m.name} delay={(i % 4) * 0.06}>
                <div className="card-hover overflow-hidden text-center">
                  <div className="grid aspect-square place-items-center bg-gradient-to-br from-primary/10 to-accent/10">
                    <img
                      src={m.photo}
                      alt={m.name}
                      loading="lazy"
                      onError={(e) => {
                        e.currentTarget.style.display = 'none'
                        e.currentTarget.nextSibling.style.display = 'grid'
                      }}
                      className="h-full w-full object-cover"
                    />
                    <div style={{ display: 'none' }} className="h-full w-full place-items-center text-primary/40">
                      <User size={64} />
                    </div>
                  </div>
                  <div className="p-5">
                    <h3 className="font-bold text-ink">{m.name}</h3>
                    <p className="mt-1 text-sm text-accent">{m.role}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <CtaBanner />
    </>
  )
}
