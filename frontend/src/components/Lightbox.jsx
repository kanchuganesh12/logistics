import { useEffect, useCallback } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { X, ChevronLeft, ChevronRight } from 'lucide-react'

// Lightweight custom lightbox (no external lib).
export default function Lightbox({ images, index, onClose, onIndex }) {
  const open = index != null

  const prev = useCallback(
    (e) => {
      e?.stopPropagation()
      onIndex((index - 1 + images.length) % images.length)
    },
    [index, images.length, onIndex],
  )
  const next = useCallback(
    (e) => {
      e?.stopPropagation()
      onIndex((index + 1) % images.length)
    },
    [index, images.length, onIndex],
  )

  useEffect(() => {
    if (!open) return
    const onKey = (e) => {
      if (e.key === 'Escape') onClose()
      if (e.key === 'ArrowLeft') prev()
      if (e.key === 'ArrowRight') next()
    }
    window.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => {
      window.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [open, onClose, prev, next])

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-[70] flex items-center justify-center bg-black/90 p-4"
        >
          <button onClick={onClose} aria-label="Close" className="absolute right-5 top-5 text-white/80 hover:text-white">
            <X size={30} />
          </button>
          <button onClick={prev} aria-label="Previous" className="absolute left-3 text-white/70 hover:text-white md:left-8">
            <ChevronLeft size={40} />
          </button>
          <motion.img
            key={index}
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            src={images[index].src}
            alt={images[index].alt}
            onClick={(e) => e.stopPropagation()}
            className="max-h-[85vh] max-w-[92vw] rounded-lg object-contain"
          />
          <button onClick={next} aria-label="Next" className="absolute right-3 text-white/70 hover:text-white md:right-8">
            <ChevronRight size={40} />
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
