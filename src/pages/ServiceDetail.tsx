import { Link, Navigate, useParams } from 'react-router-dom'
import { getService, services } from '../data/company'

export function ServiceDetail() {
  const { slug } = useParams()
  const service = slug ? getService(slug) : undefined
  if (!service) return <Navigate to="/services" replace />

  const others = services.filter((item) => item.slug !== service.slug)

  return (
    <article className="pb-28 pt-32">
      <div className="px-5 md:px-10">
        <p className="label">
          {service.index} · Service
        </p>
        <h1 className="mt-3 font-display text-5xl tracking-wide md:text-7xl">{service.title}</h1>
        <p className="mt-6 max-w-2xl text-lg text-paper/75">{service.body}</p>
      </div>
      <img src={service.image} alt="" className="mt-12 aspect-[16/8] w-full object-cover" />
      <div className="grid gap-12 px-5 py-16 md:grid-cols-12 md:px-10">
        <ul className="md:col-span-6">
          {service.points.map((point) => (
            <li key={point} className="flex gap-4 border-b border-paper/10 py-4 text-paper/80">
              <span className="mt-2 h-1.5 w-1.5 shrink-0 bg-tiger" />
              {point}
            </li>
          ))}
        </ul>
        <div className="md:col-span-5 md:col-start-8">
          <p className="label">Start</p>
          <p className="mt-3 text-paper/70">
            Tell us the site, the hours, and what “good” looks like. We will tell you if we are
            the right company — and how fast we can stand it up.
          </p>
          <Link
            to="/contact"
            className="mt-6 inline-flex bg-tiger px-6 py-3.5 text-[0.72rem] uppercase tracking-[0.16em] text-ink"
          >
            Request coverage
          </Link>
        </div>
      </div>
      <div className="border-t border-paper/10 px-5 py-10 md:px-10">
        <p className="label mb-6">Also</p>
        <div className="flex flex-wrap gap-6">
          {others.map((item) => (
            <Link key={item.slug} to={`/services/${item.slug}`} className="font-display text-2xl tracking-wide hover:text-tiger">
              {item.title} →
            </Link>
          ))}
        </div>
      </div>
    </article>
  )
}
