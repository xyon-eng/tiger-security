import { Link } from 'react-router-dom'
import { Reveal } from '../components/Reveal'
import { company, services } from '../data/company'

export function Home() {
  return (
    <>
      <section className="relative min-h-[100svh]">
        <img
          src="/images/hero.jpg"
          alt="Night patrol vehicle in an empty commercial lot"
          className="absolute inset-0 h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/70 to-ink/30" />
        <div className="relative flex min-h-[100svh] flex-col justify-end px-5 pb-16 pt-32 md:px-10 md:pb-20">
          <p className="label text-paper/80">Sacramento · Private patrol operator</p>
          <h1 className="mt-4 max-w-[14ch] font-display text-[18vw] leading-[0.84] tracking-wide sm:text-[12vw] md:text-[8.4vw]">
            Presence
            <span className="text-tiger"> that holds.</span>
          </h1>
          <p className="mt-6 max-w-xl text-lg text-paper/80">
            Licensed officers and hybrid mobile patrol for homes and businesses. Integrity,
            protection, and professionalism — on the post, not just on the website.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              to="/contact"
              className="bg-tiger px-6 py-3.5 text-[0.72rem] uppercase tracking-[0.16em] text-ink hover:bg-paper"
            >
              Request coverage
            </Link>
            <Link
              to="/services"
              className="border border-paper/25 px-6 py-3.5 text-[0.72rem] uppercase tracking-[0.16em] hover:border-tiger hover:text-tiger"
            >
              See services
            </Link>
          </div>
        </div>
      </section>

      <section className="grid border-y border-paper/10 md:grid-cols-3">
        {[
          { k: 'PPO', v: company.license, d: 'California licensed' },
          { k: 'Fleet', v: 'Hybrid', d: 'Patrol cars we chose on purpose' },
          { k: 'Insured', v: 'Yes', d: 'Coverage for everyone’s peace of mind' },
        ].map((item) => (
          <div key={item.k} className="border-paper/10 px-5 py-10 md:border-r md:px-10 last:border-r-0">
            <p className="label">{item.k}</p>
            <p className="mt-3 font-display text-4xl tracking-wide text-tiger">{item.v}</p>
            <p className="mt-2 text-sm text-steel">{item.d}</p>
          </div>
        ))}
      </section>

      <section className="px-5 py-24 md:px-10 md:py-32">
        <Reveal>
          <p className="label">The work</p>
          <h2 className="mt-3 max-w-xl font-display text-5xl tracking-wide md:text-6xl">
            No post is too small to do right.
          </h2>
          <p className="mt-5 max-w-2xl text-paper/70">
            Quality is never an accident. It is effort and skill on the same shift. We take
            residential streets, commercial lots, and standing posts with the same standard.
          </p>
        </Reveal>

        <div className="mt-14 grid gap-8 md:grid-cols-2">
          {services.map((service, i) => (
            <Reveal key={service.slug} delay={i * 0.05}>
              <Link to={`/services/${service.slug}`} className="group block">
                <div className="overflow-hidden bg-ash">
                  <img
                    src={service.image}
                    alt=""
                    className="aspect-[16/10] w-full object-cover transition-transform duration-700 group-hover:scale-[1.04]"
                  />
                </div>
                <div className="mt-4 flex items-baseline justify-between gap-4">
                  <h3 className="font-display text-3xl tracking-wide group-hover:text-tiger">
                    {service.title}
                  </h3>
                  <span className="font-mono text-xs text-steel">{service.index}</span>
                </div>
                <p className="mt-2 text-sm text-paper/65">{service.summary}</p>
              </Link>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="grid md:grid-cols-2">
        <img src="/images/officers.jpg" alt="" className="h-full min-h-[360px] w-full object-cover" />
        <div className="flex flex-col justify-center bg-ash px-5 py-16 md:px-14">
          <p className="label">Officers</p>
          <h2 className="mt-3 font-display text-4xl tracking-wide md:text-5xl">
            Only the people we would stand next to.
          </h2>
          <p className="mt-5 max-w-md text-paper/70">
            The patch is not decoration. If someone is on your property in our name, they were
            chosen for it — licensed, briefed, and expected to treat the site as if it were theirs.
          </p>
          <Link
            to="/about"
            className="mt-8 inline-flex text-[0.72rem] uppercase tracking-[0.16em] text-tiger"
          >
            Meet the command staff →
          </Link>
        </div>
      </section>

      <section className="px-5 py-24 md:px-10">
        <div className="grid gap-8 bg-tiger px-6 py-12 text-ink md:grid-cols-12 md:px-12">
          <div className="md:col-span-8">
            <p className="font-mono text-[0.68rem] uppercase tracking-[0.2em] text-ink/70">
              Need coverage
            </p>
            <h2 className="mt-3 font-display text-4xl tracking-wide md:text-6xl">
              Call the office. If it cannot wait, call emergency.
            </h2>
          </div>
          <div className="flex flex-col justify-end gap-3 md:col-span-4">
            <a
              href={`tel:${company.officeTel}`}
              className="bg-ink px-5 py-3 text-center text-[0.72rem] uppercase tracking-[0.16em] text-paper"
            >
              Office {company.office}
            </a>
            <a
              href={`tel:${company.emergencyTel}`}
              className="border border-ink px-5 py-3 text-center text-[0.72rem] uppercase tracking-[0.16em]"
            >
              Emergency {company.emergency}
            </a>
          </div>
        </div>
      </section>
    </>
  )
}
