import { profile } from '../data/content'
import { GetInTouchButton } from './GetInTouchButton'

export function Contact() {
  return (
    <section id="contact" className="px-5 py-16 md:px-8 md:py-24">
      <div className="mx-auto max-w-[1180px] overflow-hidden rounded-[32px] border border-line bg-card px-6 py-12 text-center md:px-12 md:py-16">
        <p className="text-[11px] tracking-[0.18em] text-lime uppercase">
          Available for mobile work
        </p>
        <h2 className="mx-auto mt-4 max-w-2xl font-display text-[32px] font-semibold tracking-tight md:text-[48px]">
          Let’s ship the next app.
        </h2>
        <p className="mx-auto mt-4 max-w-lg text-muted">
          React Native, payments, trading, security, and store releases. Based in
          Gurugram — open to remote product teams.
        </p>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <GetInTouchButton />
          <a
            href={profile.linkedin}
            target="_blank"
            rel="noreferrer"
            className="rounded-full border border-line px-6 py-3 text-sm font-semibold"
          >
            LinkedIn
          </a>
        </div>
      </div>
    </section>
  )
}

export function Footer() {
  return (
    <footer className="border-t border-line px-5 py-8 md:px-8">
      <div className="mx-auto flex max-w-[1180px] flex-wrap items-center justify-between gap-3 text-sm text-soft">
        <p>© {new Date().getFullYear()} {profile.name}</p>
        <div className="flex gap-4">
          <a href={profile.gmail} target="_blank" rel="noreferrer">
            Email
          </a>
          <a href={profile.linkedin} target="_blank" rel="noreferrer">
            LinkedIn
          </a>
          <a href={profile.resume}>Resume</a>
        </div>
      </div>
    </footer>
  )
}
