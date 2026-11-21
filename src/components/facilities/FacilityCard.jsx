import { ArrowUpRight } from 'lucide-react'

export function FacilityCard({ facility }) {
  const Icon = facility.icon

  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-[1.4rem] border border-ink/8 bg-white">
      <div className="relative overflow-hidden">
        <img
          src={facility.image}
          alt={facility.title}
          loading="lazy"
          className="aspect-[4/3] w-full object-cover transition-transform duration-700 group-hover:scale-[1.05]"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-ink/50 via-transparent to-transparent opacity-70"
        />
        <span className="absolute left-4 top-4 rounded-full bg-ink/75 px-3 py-1.5 text-[9px] font-bold uppercase tracking-[0.18em] text-white backdrop-blur-md">
          {facility.category}
        </span>
      </div>

      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <div className="flex items-center gap-3">
          <span className="grid size-9 place-items-center rounded-lg bg-flame/10 text-flame">
            <Icon className="size-4.5" strokeWidth={1.8} />
          </span>
          <h3 className="text-[17px] font-bold tracking-tight text-ink">
            {facility.title}
          </h3>
        </div>
        <p className="mt-3 flex-1 text-[13.5px] leading-relaxed text-muted">
          {facility.description}
        </p>
        <div className="mt-5 flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-flame">
          Tersedia di RAIDER
          <ArrowUpRight className="size-3.5" />
        </div>
      </div>
    </article>
  )
}
