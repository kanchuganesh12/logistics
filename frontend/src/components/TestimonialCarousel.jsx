import { useState, useEffect, useRef } from 'react'
import { Star, ChevronLeft, ChevronRight, Quote } from 'lucide-react'
import { testimonials } from '../data/testimonials.js'

export default function TestimonialCarousel() {
  const [index, setIndex] = useState(0)
  const touchX = useRef(null)
  const count = testimonials.length

  const go = (i) => setIndex((i + count) % count)
  const next = () => go(index + 1)
  const prev = () => go(index - 1)

  useEffect(() => {
    const t = setInterval(next, 6000)
    return () => clearInterval(t)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [index])

  const onTouchStart = (e) => (touchX.current = e.touches[0].clientX)
  const onTouchEnd = (e) => {
    if (touchX.current == null) return
    const dx = e.changedTouches[0].clientX - touchX.current
    if (dx > 50) prev()
    else if (dx < -50) next()
    touchX.current = null
  }

  return (
    <div className="mx-auto max-w-3xl">
      <div
        className="overflow-hidden"
        onTouchStart={onTouchStart}
        onTouchEnd={onTouchEnd}
      >
        <div
          className="flex transition-transform duration-500 ease-out"
          style={{ transform: `translateX(-${index * 100}%)` }}
        >
          {testimonials.map((t, i) => (
            <div key={i} className="w-full shrink-0 px-2">
              <div className="card mx-auto p-8 text-center md:p-10">
                <Quote className="mx-auto mb-4 text-accent/30" size={40} />
                <div className="mb-4 flex justify-center gap-0.5">
                  {Array.from({ length: t.rating }).map((_, s) => (
                    <Star key={s} size={18} className="fill-accent text-accent" />
                  ))}
                </div>
                <p className="text-lg leading-relaxed text-ink">“{t.quote}”</p>
                <div className="mt-6 flex items-center justify-center gap-3">
                  <div className="grid h-11 w-11 place-items-center rounded-full bg-primary text-sm font-bold text-white">
                    {t.name.charAt(0)}
                  </div>
                  <div className="text-left">
                    <div className="font-semibold text-ink">{t.name}</div>
                    <div className="text-sm text-ink-muted">{t.role}</div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="mt-6 flex items-center justify-center gap-4">
        <button onClick={prev} aria-label="Previous" className="grid h-10 w-10 place-items-center rounded-full border border-line text-ink hover:border-accent hover:text-accent">
          <ChevronLeft size={20} />
        </button>
        <div className="flex gap-2">
          {testimonials.map((_, i) => (
            <button
              key={i}
              onClick={() => go(i)}
              aria-label={`Go to testimonial ${i + 1}`}
              className={`h-2.5 rounded-full transition-all ${i === index ? 'w-6 bg-accent' : 'w-2.5 bg-line'}`}
            />
          ))}
        </div>
        <button onClick={next} aria-label="Next" className="grid h-10 w-10 place-items-center rounded-full border border-line text-ink hover:border-accent hover:text-accent">
          <ChevronRight size={20} />
        </button>
      </div>
    </div>
  )
}
