import { useState, useEffect } from 'react'
import { Link, NavLink, useNavigate } from 'react-router-dom'
import { ChevronDown, Menu } from 'lucide-react'
import { nav } from '../data/nav.js'
import Logo from './Logo.jsx'
import MobileDrawer from './MobileDrawer.jsx'

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [drawerOpen, setDrawerOpen] = useState(false)
  const navigate = useNavigate()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const goToQuote = () => {
    navigate('/')
    setTimeout(() => {
      document.getElementById('quote')?.scrollIntoView({ behavior: 'smooth' })
    }, 100)
  }

  return (
    <header
      className={`sticky top-0 z-40 bg-white transition-shadow ${
        scrolled ? 'shadow-md' : 'shadow-sm'
      }`}
    >
      <nav className="container-x flex h-[72px] items-center justify-between">
        <Link to="/" aria-label="Home">
          <Logo />
        </Link>

        {/* Desktop nav */}
        <ul className="hidden items-center gap-1 lg:flex">
          {nav.map((item) =>
            item.children ? (
              <li key={item.label} className="group relative">
                <button className="flex items-center gap-1 rounded-md px-3 py-2 text-[15px] font-medium text-ink hover:text-accent">
                  {item.label}
                  <ChevronDown size={15} className="transition group-hover:rotate-180" />
                </button>
                <div className="invisible absolute left-0 top-full min-w-[230px] translate-y-2 rounded-xl border border-line bg-white p-2 opacity-0 shadow-xl transition-all duration-200 group-hover:visible group-hover:translate-y-0 group-hover:opacity-100">
                  {item.children.map((c) => (
                    <NavLink
                      key={c.to}
                      to={c.to}
                      className={({ isActive }) =>
                        `block rounded-lg px-3 py-2 text-[14.5px] transition ${
                          isActive ? 'bg-bg-soft text-accent' : 'text-ink hover:bg-bg-soft hover:text-accent'
                        }`
                      }
                    >
                      {c.label}
                    </NavLink>
                  ))}
                </div>
              </li>
            ) : (
              <li key={item.label}>
                <NavLink
                  to={item.to}
                  end={item.to === '/'}
                  className={({ isActive }) =>
                    `rounded-md px-3 py-2 text-[15px] font-medium transition ${
                      isActive ? 'text-accent' : 'text-ink hover:text-accent'
                    }`
                  }
                >
                  {item.label}
                </NavLink>
              </li>
            ),
          )}
        </ul>

        <div className="flex items-center gap-3">
          <button onClick={goToQuote} className="btn-primary hidden sm:inline-flex">
            Get a Quote
          </button>
          <button
            onClick={() => setDrawerOpen(true)}
            aria-label="Open menu"
            className="grid h-10 w-10 place-items-center rounded-lg border border-line text-ink lg:hidden"
          >
            <Menu size={22} />
          </button>
        </div>
      </nav>

      <MobileDrawer open={drawerOpen} onClose={() => setDrawerOpen(false)} onQuote={goToQuote} />
    </header>
  )
}
