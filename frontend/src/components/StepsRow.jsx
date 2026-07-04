import { motion } from 'framer-motion'

export default function StepsRow({ steps }) {
  return (
    <div className="grid gap-6 md:grid-cols-4">
      {steps.map((s, i) => (
        <motion.div
          key={i}
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4, delay: i * 0.08 }}
          className="relative"
        >
          <div className="mb-4 grid h-12 w-12 place-items-center rounded-xl bg-primary text-lg font-bold text-white">
            {i + 1}
          </div>
          <h4 className="font-bold text-ink">{s.title}</h4>
          <p className="mt-1.5 text-[14.5px] leading-relaxed text-ink-muted">{s.text}</p>
        </motion.div>
      ))}
    </div>
  )
}
