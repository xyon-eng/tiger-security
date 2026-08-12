import { Link } from 'react-router-dom'
import { Reveal } from '../components/Reveal'
import { services } from '../data/company'

export function Services() {
  return (
    <div className="px-5 pb-28 pt-32 md:px-10">
      <Reveal>
        <p className="label">Services</p>
        <h1 className="mt-3 max-w-3xl font-display text-5xl tracking-wide md:text-7xl">
          Officers, patrol, homes, and sites.
        </h1>
        <p className="mt-5 max-w-xl text-lg text-paper/70">
          Private security and patrol for Sacramento. Standing posts when you need a person.
          Hybrid cars when you need the street covered.
        </p>
      </Reveal>

      <ul className="mt-16 space-y-16">
        {services.map((service, i) => (
          <Reveal key={service.slug}>
            <Link to={`/services/${service.slug}`} className="group grid gap-8 md:grid-cols-12">
              <div className={i % 2 === 1 ? 'md:col-span-6 md:col-start-7' : 'md:col-span-6'}>
                <img
                  src={service.image}
                  alt=""
                  className="aspect-[4/3] w-full object-cover transition-transform duration-700 group-hover:scale-[1.02]"
                />
              </div>
              <div
                className={`flex flex-col justify-end ${
                  i % 2 === 1 ? 'md:col-span-5 md:col-start-1 md:row-start-1' : 'md:col-span-5'
                }`}
              >
                <p className="label">{service.index}</p>
                <h2 className="mt-3 font-display text-4xl tracking-wide group-hover:text-tiger">
                  {service.title}
                </h2>
                <p className="mt-4 text-paper/70">{service.summary}</p>
                <span className="mt-6 text-[0.72rem] uppercase tracking-[0.16em] text-tiger">
                  Details →
                </span>
              </div>
            </Link>
          </Reveal>
        ))}
      </ul>
    </div>
  )
}
