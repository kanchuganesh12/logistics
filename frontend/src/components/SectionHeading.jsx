import { motion } from 'framer-motion'

export default function SectionHeading({ eyebrow, title, subtitle, center = true, light = false }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.5 }}
      className={`${center ? 'mx-auto max-w-2xl text-center' : 'max-w-2xl'} mb-10 md:mb-14`}
    >
      {eyebrow && <p className="eyebrow mb-3">{eyebrow}</p>}
      <h2
        className={`text-[26px] font-bold leading-tight md:text-[34px] ${
          light ? 'text-white' : 'text-ink'
        }`}
      >
        {title}
      </h2>
      {subtitle && (
        <p className={`mt-4 text-[16px] leading-relaxed ${light ? 'text-white/70' : 'text-ink-muted'}`}>
          {subtitle}
        </p>
      )}
    </motion.div>
  )
}
