export function SectionHeading({
  eyebrow,
  title,
  description,
  align = 'left',
  theme = 'light',
  className = '',
  action,
}) {
  const isDark = theme === 'dark'
  const isCentered = align === 'center'

  return (
    <div
      className={`flex w-full flex-col gap-6 ${
        isCentered
          ? 'mx-auto max-w-3xl'
          : 'md:flex-row md:items-end md:justify-between'
      } ${className}`}
    >
      <div
        className={`flex max-w-2xl flex-col gap-4 ${
          isCentered ? 'mx-auto items-center text-center' : 'items-start text-left'
        }`}
      >
        {eyebrow ? (
          <span
            className={`eyebrow ${isDark ? 'text-flame-soft' : 'text-flame'}`}
          >
            {eyebrow}
          </span>
        ) : null}
        <h2
          className={`text-balance text-3xl font-extrabold leading-[1.05] sm:text-4xl lg:text-[2.9rem] ${
            isDark ? 'text-white' : 'text-ink'
          }`}
        >
          {title}
        </h2>
        {description ? (
          <p
            className={`max-w-xl text-[15px] leading-relaxed ${
              isDark ? 'text-white/60' : 'text-ink'
            }`}
          >
            {description}
          </p>
        ) : null}
      </div>
      {action ? <div className="shrink-0">{action}</div> : null}
    </div>
  )
}
