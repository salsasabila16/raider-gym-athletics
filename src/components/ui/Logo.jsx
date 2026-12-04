import { Link } from 'react-router-dom'

export function Logo({ theme = 'light', className = '', onClick, subtitle = 'GYM' }) {
  const isLight = theme === 'light'

  return (
    <Link
      to="/"
      onClick={onClick}
      aria-label="RAIDER Gym — kembali ke Beranda"
      className={`group inline-flex items-center gap-2.5 ${className}`}
    >
      <img
        src="/logo-gym.png"
        alt="RAIDER"
        className="size-9 rounded-[10px] object-cover shadow-[0_8px_20px_-10px_rgba(20,83,45,0.5)] transition-transform duration-300 group-hover:-rotate-6"
      />
      <span className="flex flex-col leading-none">
        <span
          className={`text-[17px] font-extrabold tracking-[0.18em] ${
            isLight ? 'text-white' : 'text-ink'
          }`}
        >
          RAIDER
        </span>
        {subtitle ? (
          <span
            className={`mt-1 text-[8px] font-semibold tracking-[0.34em] ${
              isLight ? 'text-white/70' : 'text-flame'
            }`}
          >
            {subtitle}
          </span>
        ) : null}
      </span>
    </Link>
  )
}