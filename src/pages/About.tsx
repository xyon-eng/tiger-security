import { Link } from 'react-router-dom'
import { Reveal } from '../components/Reveal'
import { company, team } from '../data/company'

export function About() {
  return (
    <div className="pb-28 pt-32">
      <div className="px-5 md:px-10">
        <Reveal>
          <p className="label">About</p>
          <h1 className="mt-3 max-w-4xl font-display text-5xl tracking-wide md:text-7xl">
            A Sacramento patrol company that still treats quality as the bottom line.
          </h1>
          <p className="mt-6 max-w-2xl text-lg text-paper/75">
            Tiger Security is a California private patrol operator. We put licensed officers on
            posts and hybrid cars on routes. The command staff is small on purpose — so when a
            client calls, they reach the people who run the nights.
          </p>
        </Reveal>
      </div>

      <img
        src="/images/patrol.jpg"
        alt="Night patrol from inside the car"
        className="mt-16 aspect-[16/8] w-full object-cover"
      />

      <section className="grid gap-10 px-5 py-20 md:grid-cols-12 md:px-10">
        <div className="md:col-span-5">
          <p className="label">How we work</p>
          <h2 className="mt-3 font-display text-4xl tracking-wide">What we will not trade away.</h2>
        </div>
        <ul className="grid gap-8 md:col-span-7 sm:grid-cols-2">
          {[
            {
              t: 'Integrity',
              d: 'If we cannot cover a shift honestly, we say so before you find out at 02:00.',
            },
            {
              t: 'Protection',
              d: 'The job is presence, deterrence, and a clean report — not theater.',
            },
            {
              t: 'Professionalism',
              d: 'Uniform, radio, post orders. Officers who know the site they are standing on.',
            },
            {
              t: 'Quality',
              d: 'Never an accident. Effort and skill on the same shift, every account.',
            },
          ].map((item) => (
            <li key={item.t}>
              <h3 className="font-display text-2xl tracking-wide text-tiger">{item.t}</h3>
              <p className="mt-2 text-sm text-paper/70">{item.d}</p>
            </li>
          ))}
        </ul>
      </section>

      <section className="border-y border-paper/10 px-5 py-20 md:px-10">
        <p className="label">Command</p>
        <h2 className="mt-3 font-display text-4xl tracking-wide">The people who get the job done.</h2>
        <ul className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {team.map((person) => (
            <li key={person.name} className="border border-paper/10 bg-ash p-6">
              <div className="flex h-16 w-16 items-center justify-center bg-tiger font-display text-2xl tracking-wide text-ink">
                {person.initials}
              </div>
              <h3 className="mt-6 font-display text-2xl tracking-wide">{person.name}</h3>
              <p className="mt-1 text-[0.68rem] uppercase tracking-[0.16em] text-tiger">{person.role}</p>
              <p className="mt-4 text-sm text-paper/65">{person.note}</p>
            </li>
          ))}
        </ul>
      </section>

      <section className="px-5 py-20 md:px-10">
        <p className="label">License</p>
        <p className="mt-4 max-w-xl text-paper/75">
          Tiger Security operates under California PPO {company.license}. Arthur Battle is the
          qualified manager of record. We carry business insurance so a client is not left holding
          the risk alone.
        </p>
        <a
          href={company.licenseUrl}
          target="_blank"
          rel="noreferrer"
          className="mt-6 inline-block text-[0.72rem] uppercase tracking-[0.16em] text-tiger"
        >
          Verify PPO {company.license} →
        </a>
        <div className="mt-10">
          <Link
            to="/contact"
            className="inline-flex bg-tiger px-6 py-3.5 text-[0.72rem] uppercase tracking-[0.16em] text-ink"
          >
            Talk to command
          </Link>
        </div>
      </section>
    </div>
  )
}
