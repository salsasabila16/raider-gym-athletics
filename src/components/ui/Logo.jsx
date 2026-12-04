import { Link } from 'react-router-dom'

export function Logo({ theme = 'light', className = '', onClick }) {
  const isLight = theme === 'light'

  return (
    <Link
      to="/"
      onClick={onClick}
      aria-label="RAIDER Gym — kembali ke Beranda"
      className={`group inline-flex items-center gap-2.5 ${className}`}
    >
      <span className="relative grid size-9 place-items-center overflow-hidden rounded-[10px] bg-flame text-white shadow-[0_8px_20px_-10px_rgba(20,83,45,0.5)] transition-transform duration-300 group-hover:-rotate-6">
        <svg
          viewBox="0 0 24 24"
          fill="none"
          aria-hidden="true"
          className="size-5"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M4 8v8M8 6v12M16 6v12M20 8v8M8 12h8" />
        </svg>
      </span>
      <span className="flex flex-col leading-none">
        <span
          className={`text-[17px] font-extrabold tracking-[0.18em] ${
            isLight ? 'text-white' : 'text-ink'
          }`}
        >
          RAIDER
        </span>
        <span
          className={`mt-1 text-[8px] font-semibold tracking-[0.34em] ${
            isLight ? 'text-white/70' : 'text-flame'
          }`}
        >
          GYM
        </span>
      </span>
    </Link>
  )
}
