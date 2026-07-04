import { Link } from 'react-router-dom'

export default function CtaBanner({
  title = 'Looking for Packers & Movers in Bangalore?',
  text = 'Services designed for maximum customer satisfaction.',
  cta = 'Contact Us',
  to = '/contact-us',
}) {
  return (
    <section className="section">
      <div className="container-x">
        <div className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-accent to-accent-hover px-6 py-12 text-center md:px-12 md:py-16">
          <h3 className="mx-auto max-w-2xl text-2xl font-bold text-white md:text-3xl">{title}</h3>
          <p className="mx-auto mt-3 max-w-xl text-white/90">{text}</p>
          <Link
            to={to}
            className="mt-7 inline-flex rounded-lg bg-white px-6 py-3 font-semibold text-accent transition hover:bg-white/90"
          >
            {cta}
          </Link>
        </div>
      </div>
    </section>
  )
}
