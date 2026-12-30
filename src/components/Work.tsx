import { Link } from 'react-router-dom'
import { projects } from '../data/content'

export function Work() {
  return (
    <section id="work" className="scroll-mt-20 px-5 pb-8 md:px-8">
      <div className="mx-auto mb-8 max-w-[1120px] pt-10 md:pt-16">
        <p className="text-[11px] tracking-[0.18em] text-lime uppercase">
          Selected work
        </p>
        <h2 className="mt-2 font-display text-[32px] font-semibold tracking-tight md:text-[40px]">
          Apps that shipped.
        </h2>
      </div>
      <div className="work-stack mx-auto max-w-[1120px]">
        {projects.map((project, index) => (
          <div
            key={project.slug}
            className="work-slide"
            style={{
              ['--stack-i' as string]: String(index),
              zIndex: index + 1,
            }}
          >
            <article className="work-slide-card grid items-center gap-6 p-4 md:grid-cols-[1.15fr_0.85fr] md:gap-10 md:p-7">
              <Link
                to={`/work/${project.slug}`}
                className="block overflow-hidden rounded-[22px] bg-[#0a0b0f]"
              >
                <img
                  src={project.image}
                  alt={project.cardTitle}
                  decoding="async"
                  className="aspect-[16/9] w-full object-cover object-center"
                />
              </Link>
              <div className="px-1 pb-2 md:px-2">
                <p className="text-[11px] tracking-[0.16em] text-lime uppercase">
                  0{index + 1} · {project.eyebrow}
                </p>
                <h3 className="mt-3 font-display text-[26px] leading-tight font-semibold tracking-tight text-ink md:text-[32px]">
                  {project.cardTitle}
                </h3>
                <p className="mt-4 text-[15px] leading-relaxed text-muted">
                  {project.description}
                </p>
                <Link
                  to={`/work/${project.slug}`}
                  className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-ink"
                >
                  View project
                  <span aria-hidden>→</span>
                </Link>
                <div className="mt-8 grid grid-cols-2 gap-6 border-t border-line pt-5">
                  <div>
                    <p className="text-[11px] tracking-[0.14em] text-soft uppercase">
                      Year
                    </p>
                    <p className="mt-1 font-display text-lg font-semibold">
                      {project.year}
                    </p>
                  </div>
                  <div>
                    <p className="text-[11px] tracking-[0.14em] text-soft uppercase">
                      Role
                    </p>
                    <p className="mt-1 font-display text-lg font-semibold">
                      {project.role.split(' · ')[0]}
                    </p>
                  </div>
                </div>
              </div>
            </article>
          </div>
        ))}
      </div>
    </section>
  )
}
