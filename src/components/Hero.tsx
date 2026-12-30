import { marquee, profile } from '../data/content'
import { GetInTouchButton } from './GetInTouchButton'

export function Hero() {
  const loop = [...marquee, ...marquee]

  return (
    <section className="relative overflow-hidden px-5 pt-12 pb-6 md:px-8 md:pt-20">
      <div className="mx-auto grid max-w-[1180px] items-center gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:gap-14">
        <div>
          <img
            src={profile.portrait}
            alt={profile.name}
            className="mb-6 h-[88px] w-[88px] rounded-full object-cover object-[center_12%] shadow-[0_0_0_6px_rgba(255,255,255,0.12)]"
          />
          <p className="mb-4 inline-flex items-center gap-2 rounded-full border border-line bg-white/5 px-3 py-1 text-[11px] tracking-[0.16em] text-muted uppercase">
            <span className="h-1.5 w-1.5 rounded-full bg-lime" />
            {profile.role} · {profile.years} · {profile.location}
          </p>
          <h1 className="font-display text-[34px] leading-[1.08] font-semibold tracking-[-0.04em] text-ink md:text-[56px]">
            {profile.headline}
          </h1>
          <p className="mt-6 max-w-xl text-[16px] leading-relaxed text-muted md:text-[17px]">
            {profile.subhead}
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <GetInTouchButton />
            <a
              href={profile.resume}
              className="inline-flex rounded-full border border-line px-6 py-3 text-sm font-semibold text-ink no-underline"
            >
              Download resume
            </a>
          </div>
          <p className="mt-6 text-sm text-soft">
            {profile.email} · {profile.phone}
          </p>
        </div>
        <div className="relative">
          <div className="absolute -inset-8 rounded-[40px] bg-lime/10 blur-3xl" />
          <img
            src="/images/hero-phones.png"
            alt="React Native app mockups — royalty trading and food ordering"
            className="phone-glow relative w-full rounded-[28px] object-cover"
          />
        </div>
      </div>
      <div className="relative mx-auto mt-12 max-w-[1180px] overflow-hidden">
        <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 bg-gradient-to-r from-paper to-transparent md:w-28" />
        <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 bg-gradient-to-l from-paper to-transparent md:w-28" />
        <div className="marquee-track items-center py-5 text-[13px] font-medium tracking-[0.04em] text-muted">
          {loop.map((item, i) => (
            <span key={`${item}-${i}`} className="flex items-center gap-3">
              <span className="h-1 w-1 rounded-full bg-lime/70" />
              {item}
            </span>
          ))}
        </div>
      </div>
    </section>
  )
}
