import { useState, useEffect } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { X, ChevronDown, Phone } from 'lucide-react'
import { nav } from '../data/nav.js'
import { site } from '../data/site.js'
import Logo from './Logo.jsx'

export default function MobileDrawer({ open, onClose, onQuote }) {
  const [openIndex, setOpenIndex] = useState(null)

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [open])

  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 z-50 bg-black/50 lg:hidden"
          />
          <motion.aside
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'tween', duration: 0.25 }}
            className="fixed right-0 top-0 z-50 flex h-full w-[86%] max-w-sm flex-col bg-white lg:hidden"
          >
            <div className="flex items-center justify-between border-b border-line px-4 py-4">
              <Link to="/" onClick={onClose}>
                <Logo />
              </Link>
              <button onClick={onClose} aria-label="Close menu" className="grid h-9 w-9 place-items-center rounded-lg border border-line">
                <X size={20} />
              </button>
            </div>

            <nav className="flex-1 overflow-y-auto px-3 py-4">
              {nav.map((item, i) =>
                item.children ? (
                  <div key={item.label} className="border-b border-line/70">
                    <button
                      onClick={() => setOpenIndex(openIndex === i ? null : i)}
                      className="flex w-full items-center justify-between px-2 py-3 text-left font-medium text-ink"
                    >
                      {item.label}
                      <ChevronDown
                        size={18}
                        className={`transition ${openIndex === i ? 'rotate-180' : ''}`}
                      />
                    </button>
                    <AnimatePresence initial={false}>
                      {openIndex === i && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          className="overflow-hidden"
                        >
                          <div className="pb-2 pl-3">
                            {item.children.map((c) => (
                              <NavLink
                                key={c.to}
                                to={c.to}
                                onClick={onClose}
                                className="block rounded-lg px-3 py-2 text-[15px] text-ink-muted hover:text-accent"
                              >
                                {c.label}
                              </NavLink>
                            ))}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                ) : (
                  <NavLink
                    key={item.label}
                    to={item.to}
                    end={item.to === '/'}
                    onClick={onClose}
                    className="block border-b border-line/70 px-2 py-3 font-medium text-ink hover:text-accent"
                  >
                    {item.label}
                  </NavLink>
                ),
              )}

              <button
                onClick={() => {
                  onClose()
                  onQuote?.()
                }}
                className="btn-primary mt-5 w-full"
              >
                Get a Quote
              </button>
            </nav>

            <a
              href={`tel:${site.phonePrimaryDigits}`}
              className="flex items-center justify-center gap-2 border-t border-line bg-bg-soft py-4 font-semibold text-primary"
            >
              <Phone size={18} /> {site.phonePrimary}
            </a>
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  )
}
