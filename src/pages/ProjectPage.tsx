import { Link, Navigate, useParams } from 'react-router-dom'
import { Footer } from '../components/Contact'
import { projects } from '../data/content'

export function ProjectPage() {
  const { slug } = useParams()
  const project = projects.find((item) => item.slug === slug)

  if (!project) {
    return <Navigate to="/" replace />
  }

  return (
    <>
      <article className="px-5 pt-10 pb-8 md:px-8 md:pt-16">
        <div className="mx-auto max-w-[920px]">
          <Link to="/#work" className="text-sm font-medium text-muted">
            ← Work
          </Link>
          <p className="mt-8 text-[11px] tracking-[0.16em] text-lime uppercase">
            {project.eyebrow} · {project.year}
          </p>
          <h1 className="mt-3 font-display text-[34px] leading-[1.1] font-semibold tracking-tight md:text-[52px]">
            {project.title}
          </h1>
          <p className="mt-4 text-sm text-muted">{project.role}</p>
          <p className="mt-5 text-[16px] leading-relaxed text-muted">
            {project.overview}
          </p>
          {project.live?.length ? (
            <div className="mt-6 flex flex-wrap gap-3">
              {project.live.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  target="_blank"
                  rel="noreferrer"
                  className="rounded-full bg-lime px-4 py-2 text-sm font-semibold text-[#111]"
                >
                  {link.label}
                </a>
              ))}
            </div>
          ) : null}
        </div>
        <div className="mx-auto mt-10 max-w-[1120px]">
          <img
            src={project.image}
            alt={project.title}
            className="w-full rounded-[28px] object-cover shadow-[0_24px_80px_rgba(0,0,0,0.45)]"
          />
        </div>
        <div className="mx-auto mt-14 grid max-w-[920px] gap-12 md:grid-cols-[1.2fr_0.8fr]">
          <section>
            <h2 className="font-display text-2xl font-semibold">What shipped</h2>
            <ul className="mt-4 space-y-3 text-[15px] leading-relaxed text-muted">
              {project.shipped.map((item) => (
                <li key={item} className="flex gap-2">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-lime" />
                  {item}
                </li>
              ))}
            </ul>
          </section>
          <section>
            <h2 className="font-display text-2xl font-semibold">Stack</h2>
            <ul className="mt-4 flex flex-wrap gap-2">
              {project.stack.map((item) => (
                <li
                  key={item}
                  className="rounded-full border border-line px-3 py-1.5 text-sm text-muted"
                >
                  {item}
                </li>
              ))}
            </ul>
          </section>
        </div>
      </article>
      <Footer />
    </>
  )
}
