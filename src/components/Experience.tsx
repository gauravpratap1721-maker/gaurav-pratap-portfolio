import { education, experience } from '../data/content'

export function Experience() {
  return (
    <section id="experience" className="scroll-mt-24 px-5 py-16 md:px-8">
      <div className="mx-auto max-w-[1180px]">
        <p className="text-[11px] tracking-[0.18em] text-lime uppercase">
          Experience
        </p>
        <h2 className="mt-2 font-display text-[32px] font-semibold tracking-tight md:text-[40px]">
          Five years in production.
        </h2>
        <div className="relative mt-12 space-y-8 pl-6 md:pl-8">
          <span className="timeline-rail absolute top-2 bottom-2 left-0 w-px md:left-1" />
          {experience.map((job) => (
            <article key={job.company} className="relative">
              <span className="absolute top-2 -left-[27px] h-3 w-3 rounded-full bg-lime shadow-[0_0_12px_#d6ff4a] md:-left-[31px]" />
              <div className="rounded-[24px] border border-line bg-card p-6 md:p-8">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="font-display text-xl font-semibold tracking-tight md:text-2xl">
                    {job.role}
                  </h3>
                  <p className="text-sm text-lime">{job.dates}</p>
                </div>
                <p className="mt-1 text-sm text-muted">
                  {job.company} · {job.location}
                </p>
                <ul className="mt-5 space-y-2.5 text-[15px] leading-relaxed text-muted">
                  {job.points.map((point) => (
                    <li key={point} className="flex gap-2">
                      <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-lime" />
                      {point}
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
          <article className="relative">
            <span className="absolute top-2 -left-[27px] h-3 w-3 rounded-full bg-violet md:-left-[31px]" />
            <div className="rounded-[24px] border border-line bg-card/60 p-6">
              <p className="text-[11px] tracking-[0.16em] text-soft uppercase">
                Education
              </p>
              <h3 className="mt-2 font-display text-xl font-semibold tracking-tight">
                {education.degree}
              </h3>
              <p className="mt-1 text-sm text-muted">
                {education.school} · {education.dates}
              </p>
            </div>
          </article>
        </div>
      </div>
    </section>
  )
}
