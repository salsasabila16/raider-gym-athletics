import { Link } from 'react-router-dom'

export function PageHero({
  eyebrow,
  title,
  description,
  image,
  crumb,
  children,
}) {
  return (
    <section className="relative isolate flex min-h-svh flex-col justify-end overflow-hidden bg-ink">
      <img
        src={image}
        alt=""
        aria-hidden="true"
        className="absolute inset-0 -z-20 h-full w-full object-cover"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-gradient-to-r from-ink via-ink/90 to-ink/50"
      />
      <div
        aria-hidden="true"
        className="absolute inset-x-0 bottom-0 -z-10 h-40 bg-gradient-to-t from-ink to-transparent"
      />
      <div
        aria-hidden="true"
        className="absolute -left-20 top-1/3 -z-10 size-[26rem] rounded-full bg-flame/15 blur-[130px]"
      />

      <div className="container-x w-full pb-16 pt-32 sm:pb-20 lg:pb-24 lg:pt-40">
        <div className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.2em] text-white/65">
          <Link to="/" className="transition-colors hover:text-white">
            Beranda
          </Link>
          <span className="text-white/65">/</span>
          <span className="text-white/70">{crumb}</span>
        </div>

        <p className="eyebrow mt-8 text-white">{eyebrow}</p>

        <h1 className="mt-4 max-w-4xl text-4xl font-extrabold leading-[0.98] text-white sm:text-6xl lg:text-7xl">
          {title}
        </h1>

        {description ? (
          <p className="mt-6 max-w-xl text-[15px] leading-relaxed text-white/60 sm:text-base">
            {description}
          </p>
        ) : null}

        {children ? <div className="mt-8">{children}</div> : null}
      </div>
    </section>
  )
}
