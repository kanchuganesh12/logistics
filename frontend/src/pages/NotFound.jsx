import { Link } from 'react-router-dom'
import { Home, Compass } from 'lucide-react'
import Seo from '../components/Seo.jsx'

export default function NotFound() {
  return (
    <>
      <Seo title="Page Not Found" description="The page you are looking for could not be found." path="/404" />
      <section className="grid min-h-[70vh] place-items-center bg-bg-soft px-4">
        <div className="text-center">
          <div className="mx-auto mb-6 grid h-20 w-20 place-items-center rounded-2xl bg-accent/10 text-accent">
            <Compass size={40} />
          </div>
          <p className="text-6xl font-extrabold text-primary">404</p>
          <h1 className="mt-3 text-2xl font-bold text-ink">Page Not Found</h1>
          <p className="mx-auto mt-3 max-w-md text-ink-muted">
            Sorry, the page you're looking for doesn't exist or has been moved.
          </p>
          <Link to="/" className="btn-primary mt-8">
            <Home size={18} /> Back to Home
          </Link>
        </div>
      </section>
    </>
  )
}
