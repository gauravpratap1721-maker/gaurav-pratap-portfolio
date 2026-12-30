import { Link } from 'react-router-dom'
import { profile } from '../data/content'

export function Navbar() {
  return (
    <header className="sticky top-0 z-30 border-b border-line/70 bg-[#07080c]/80 backdrop-blur-xl">
      <div className="mx-auto flex max-w-[1180px] items-center justify-between gap-4 px-5 py-3.5 md:px-8">
        <Link to="/" className="flex items-center gap-3 no-underline">
          <img
            src={profile.portrait}
            alt=""
            className="h-9 w-9 rounded-full object-cover object-[center_12%] shadow-[0_0_0_2px_rgba(255,255,255,0.14)]"
          />
          <span className="hidden font-display text-sm font-semibold tracking-tight sm:block">
            {profile.name}
          </span>
        </Link>
        <nav className="flex items-center gap-1 text-sm text-muted md:gap-2">
          <a href="/#work" className="rounded-full px-3 py-1.5 hover:text-ink">
            Work
          </a>
          <a
            href="/#experience"
            className="hidden rounded-full px-3 py-1.5 hover:text-ink sm:inline"
          >
            Experience
          </a>
          <a href="/#stack" className="rounded-full px-3 py-1.5 hover:text-ink">
            Stack
          </a>
          <a
            href={profile.gmail}
            target="_blank"
            rel="noreferrer"
            className="ml-1 rounded-full border border-line px-3 py-1.5 text-ink hover:border-lime/50"
          >
            Email
          </a>
          <a
            href={profile.resume}
            className="rounded-full bg-white px-3.5 py-1.5 text-sm font-semibold text-[#111] no-underline"
          >
            Resume
          </a>
        </nav>
      </div>
    </header>
  )
}
