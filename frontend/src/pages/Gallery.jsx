import { useState, useMemo } from 'react'
import Seo from '../components/Seo.jsx'
import PageHero from '../components/PageHero.jsx'
import CtaBanner from '../components/CtaBanner.jsx'
import Lightbox from '../components/Lightbox.jsx'
import { gallery, galleryCategories } from '../data/gallery.js'

export default function Gallery() {
  const [filter, setFilter] = useState('All')
  const [lightIndex, setLightIndex] = useState(null)

  const filtered = useMemo(
    () => (filter === 'All' ? gallery : gallery.filter((g) => g.category === filter)),
    [filter],
  )

  return (
    <>
      <Seo
        title="Gallery"
        description="A look inside Abhiram Logistics — our warehouses, fleet, packing crews and team at work across South India."
        path="/gallery"
      />
      <PageHero title="Gallery" subtitle="A look inside our warehouses, fleet and crews at work." crumb="Gallery" />

      <section className="section">
        <div className="container-x">
          {/* Filter tabs */}
          <div className="mb-10 flex flex-wrap justify-center gap-2">
            {galleryCategories.map((c) => (
              <button
                key={c}
                onClick={() => setFilter(c)}
                className={`rounded-full px-5 py-2 text-sm font-semibold transition ${
                  filter === c ? 'bg-accent text-white' : 'border border-line text-ink-muted hover:border-accent hover:text-accent'
                }`}
              >
                {c}
              </button>
            ))}
          </div>

          {/* Masonry-ish grid */}
          <div className="columns-1 gap-4 sm:columns-2 lg:columns-3 [&>*]:mb-4">
            {filtered.map((img, i) => (
              <button
                key={img.src}
                onClick={() => setLightIndex(i)}
                className="group block w-full overflow-hidden rounded-2xl border border-line"
              >
                <img
                  src={img.src}
                  alt={img.alt}
                  loading="lazy"
                  className="w-full object-cover transition duration-300 group-hover:scale-105"
                />
              </button>
            ))}
          </div>
        </div>
      </section>

      <Lightbox images={filtered} index={lightIndex} onClose={() => setLightIndex(null)} onIndex={setLightIndex} />

      <CtaBanner />
    </>
  )
}
