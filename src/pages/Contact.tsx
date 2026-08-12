import { FormEvent, useState } from 'react'
import { company, services } from '../data/company'

export function Contact() {
  const [sent, setSent] = useState(false)

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (!event.currentTarget.reportValidity()) return
    setSent(true)
    event.currentTarget.reset()
  }

  return (
    <div className="grid min-h-screen gap-16 px-5 pb-28 pt-32 md:grid-cols-12 md:px-10">
      <div className="md:col-span-5">
        <p className="label">Contact</p>
        <h1 className="mt-3 font-display text-5xl tracking-wide md:text-7xl">
          Tell us the site.
        </h1>
        <p className="mt-5 text-lg text-paper/75">
          New accounts, extra posts, or a question about an invoice. Office hours for planning.
          The emergency line when it cannot wait.
        </p>
        <dl className="mt-12 space-y-6 text-sm">
          <div>
            <dt className="label">Office</dt>
            <dd className="mt-2">
              <a href={`tel:${company.officeTel}`} className="hover:text-tiger">
                {company.office}
              </a>
            </dd>
          </div>
          <div>
            <dt className="label">Emergency</dt>
            <dd className="mt-2">
              <a href={`tel:${company.emergencyTel}`} className="text-tiger">
                {company.emergency}
              </a>
            </dd>
          </div>
          <div>
            <dt className="label">Email</dt>
            <dd className="mt-2">
              <a href={`mailto:${company.email}`} className="hover:text-tiger">
                {company.email}
              </a>
            </dd>
          </div>
          <div>
            <dt className="label">Office</dt>
            <dd className="mt-2 text-paper/75">
              {company.street}
              <br />
              {company.city}
            </dd>
          </div>
          <div>
            <dt className="label">Mail</dt>
            <dd className="mt-2 text-paper/75">{company.mailing}</dd>
          </div>
        </dl>
      </div>

      <div className="md:col-span-6 md:col-start-7">
        {sent ? (
          <div className="border border-tiger/50 bg-tiger/10 p-8">
            <p className="font-display text-4xl tracking-wide text-tiger">Received.</p>
            <p className="mt-3 text-paper/75">
              We will read this and come back with a next step — or an honest no if we are not
              the right fit.
            </p>
            <button
              type="button"
              onClick={() => setSent(false)}
              className="mt-6 text-[0.72rem] uppercase tracking-[0.16em] text-tiger"
            >
              Send another
            </button>
          </div>
        ) : (
          <form onSubmit={onSubmit} className="space-y-1" noValidate>
            <label className="block">
              <span className="label">Name</span>
              <input name="name" required autoComplete="name" placeholder="Your name" />
            </label>
            <label className="block">
              <span className="label">Email</span>
              <input name="email" type="email" required autoComplete="email" placeholder="you@company.com" />
            </label>
            <label className="block">
              <span className="label">Phone</span>
              <input name="phone" type="tel" autoComplete="tel" placeholder="Mobile" />
            </label>
            <label className="block">
              <span className="label">Need</span>
              <select name="need" required defaultValue="">
                <option value="" disabled>
                  What kind of coverage?
                </option>
                {services.map((service) => (
                  <option key={service.slug} value={service.slug}>
                    {service.title}
                  </option>
                ))}
                <option value="other">Something else</option>
              </select>
            </label>
            <label className="block">
              <span className="label">Message</span>
              <textarea name="message" required minLength={15} placeholder="Site, hours, and what you need." />
            </label>
            <button
              type="submit"
              className="mt-6 bg-tiger px-6 py-3.5 text-[0.72rem] uppercase tracking-[0.16em] text-ink"
            >
              Send
            </button>
          </form>
        )}
      </div>
    </div>
  )
}
