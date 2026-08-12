import { Link } from 'react-router-dom'
import { company, services } from '../data/company'
import { Mark } from './Mark'

export function Footer() {
  return (
    <footer className="border-t border-paper/10 bg-ink">
      <div className="mx-auto grid max-w-[1400px] gap-12 px-5 py-16 md:grid-cols-12 md:px-10">
        <div className="md:col-span-5">
          <div className="flex items-center gap-3">
            <Mark className="h-8 w-8 overflow-visible" />
            <span className="font-display text-xl tracking-[0.18em]">TIGER SECURITY</span>
          </div>
          <p className="mt-5 max-w-sm text-sm leading-relaxed text-paper/70">
            California private patrol operator. Sacramento-based. Hybrid cars, licensed officers,
            and work that is never treated as filler.
          </p>
          <a
            href={company.licenseUrl}
            className="mt-5 inline-block text-[0.68rem] uppercase tracking-[0.16em] text-tiger"
            target="_blank"
            rel="noreferrer"
          >
            PPO {company.license} →
          </a>
        </div>

        <div className="grid gap-10 sm:grid-cols-3 md:col-span-7">
          <div>
            <p className="label mb-4">Navigate</p>
            <ul className="space-y-2 text-sm text-paper/75">
              <li>
                <Link to="/services" className="hover:text-paper">
                  Services
                </Link>
              </li>
              <li>
                <Link to="/about" className="hover:text-paper">
                  About
                </Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-paper">
                  Contact
                </Link>
              </li>
              <li>
                <Link to="/pay" className="hover:text-paper">
                  Pay an invoice
                </Link>
              </li>
            </ul>
          </div>
          <div>
            <p className="label mb-4">Coverage</p>
            <ul className="space-y-2 text-sm text-paper/75">
              {services.map((service) => (
                <li key={service.slug}>
                  <Link to={`/services/${service.slug}`} className="hover:text-paper">
                    {service.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <p className="label mb-4">Contact</p>
            <ul className="space-y-2 text-sm text-paper/75">
              <li>
                <a href={`mailto:${company.email}`} className="hover:text-paper">
                  {company.email}
                </a>
              </li>
              <li>
                Office{' '}
                <a href={`tel:${company.officeTel}`} className="hover:text-paper">
                  {company.office}
                </a>
              </li>
              <li>
                Emergency{' '}
                <a href={`tel:${company.emergencyTel}`} className="text-tiger">
                  {company.emergency}
                </a>
              </li>
              <li>
                {company.street}
                <br />
                {company.city}
              </li>
            </ul>
          </div>
        </div>
      </div>
      <div className="border-t border-paper/10 px-5 py-5 text-[0.65rem] uppercase tracking-[0.16em] text-steel md:flex md:justify-between md:px-10">
        <p>© {new Date().getFullYear()} Tiger Security. All rights reserved.</p>
        <p>Mailing · {company.mailing}</p>
      </div>
    </footer>
  )
}
