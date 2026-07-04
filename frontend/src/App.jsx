import { Suspense, lazy, useEffect } from 'react'
import { Routes, Route, useLocation, Navigate } from 'react-router-dom'
import TopBar from './components/TopBar.jsx'
import Navbar from './components/Navbar.jsx'
import Footer from './components/Footer.jsx'
import WhatsAppFloat from './components/WhatsAppFloat.jsx'
import { services } from './data/services.js'

const Home = lazy(() => import('./pages/Home.jsx'))
const AboutUs = lazy(() => import('./pages/AboutUs.jsx'))
const OurTeam = lazy(() => import('./pages/OurTeam.jsx'))
const Gallery = lazy(() => import('./pages/Gallery.jsx'))
const ContactUs = lazy(() => import('./pages/ContactUs.jsx'))
const Terms = lazy(() => import('./pages/Terms.jsx'))
const ServicePage = lazy(() => import('./pages/ServicePage.jsx'))
const NotFound = lazy(() => import('./pages/NotFound.jsx'))

function ScrollToTop() {
  const { pathname } = useLocation()
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' in window ? 'instant' : 'auto' })
  }, [pathname])
  return null
}

function PageLoader() {
  return (
    <div className="flex min-h-[60vh] items-center justify-center">
      <div className="h-10 w-10 animate-spin rounded-full border-4 border-line border-t-accent" />
    </div>
  )
}

export default function App() {
  return (
    <div className="flex min-h-screen flex-col">
      <ScrollToTop />
      <TopBar />
      <Navbar />
      <main className="flex-1">
        <Suspense fallback={<PageLoader />}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about-us" element={<AboutUs />} />
            <Route path="/our-team" element={<OurTeam />} />
            <Route path="/gallery" element={<Gallery />} />
            <Route path="/contact-us" element={<ContactUs />} />
            <Route path="/terms" element={<Terms />} />
            {/* Canonical service route */}
            <Route path="/services/:slug" element={<ServicePage />} />
            {/* Friendly top-level aliases for each service */}
            {services.map((s) => (
              <Route
                key={s.slug}
                path={`/${s.slug}`}
                element={<Navigate to={`/services/${s.slug}`} replace />}
              />
            ))}
            <Route path="*" element={<NotFound />} />
          </Routes>
        </Suspense>
      </main>
      <Footer />
      <WhatsAppFloat />
    </div>
  )
}
