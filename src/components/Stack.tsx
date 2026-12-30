import { skillGroups } from '../data/content'

export function Stack() {
  return (
    <section id="stack" className="scroll-mt-24 px-5 py-16 md:px-8">
      <div className="mx-auto max-w-[1180px]">
        <p className="text-[11px] tracking-[0.18em] text-lime uppercase">
          Stack
        </p>
        <h2 className="mt-2 font-display text-[32px] font-semibold tracking-tight md:text-[40px]">
          What I actually use.
        </h2>
        <div className="mt-10 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {skillGroups.map((group) => (
            <div
              key={group.title}
              className="rounded-[24px] border border-line bg-card p-6"
            >
              <h3 className="font-display text-lg font-semibold tracking-tight">{group.title}</h3>
              <ul className="mt-4 flex flex-wrap gap-2">
                {group.items.map((item) => (
                  <li
                    key={item}
                    className="rounded-full bg-white/5 px-3 py-1.5 text-sm text-muted"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
