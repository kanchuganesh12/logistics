import { useEffect, useRef, useState } from 'react'
import { statBand } from '../data/stats.js'

function useCountUp(to, decimals = 0, run) {
  const [value, setValue] = useState(0)
  useEffect(() => {
    if (!run) return
    let raf
    const duration = 1600
    const start = performance.now()
    const tick = (now) => {
      const p = Math.min((now - start) / duration, 1)
      const eased = 1 - Math.pow(1 - p, 3)
      setValue(to * eased)
      if (p < 1) raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [to, run])
  return decimals ? value.toFixed(decimals) : Math.round(value)
}

function Stat({ to, suffix, label, decimals, run }) {
  const value = useCountUp(to, decimals, run)
  return (
    <div className="text-center">
      <div className="text-4xl font-extrabold text-accent md:text-5xl">
        {value}
        <span>{suffix}</span>
      </div>
      <div className="mt-2 text-sm font-medium text-white/80 md:text-base">{label}</div>
    </div>
  )
}

export default function StatsBand() {
  const ref = useRef(null)
  const [run, setRun] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setRun(true)
          obs.disconnect()
        }
      },
      { threshold: 0.3 },
    )
    obs.observe(el)
    return () => obs.disconnect()
  }, [])

  return (
    <section ref={ref} className="bg-primary">
      <div className="container-x grid grid-cols-2 gap-8 py-14 md:grid-cols-4 md:py-16">
        {statBand.map((s) => (
          <Stat key={s.label} {...s} run={run} />
        ))}
      </div>
    </section>
  )
}
