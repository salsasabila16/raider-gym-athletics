const words = ['Strength', 'Discipline', 'Consistency', 'Community', 'Progress']

export function Marquee() {
  const track = [...words, ...words, ...words, ...words]

  return (
    <div className="pause-on-hover mask-fade-x overflow-hidden border-y border-white/10 bg-ink py-5">
      <div className="flex w-max animate-marquee items-center">
        {[0, 1].map((group) => (
          <div key={group} className="flex items-center" aria-hidden={group === 1}>
            {track.map((word, index) => (
              <span
                key={`${group}-${word}-${index}`}
                className="flex items-center"
              >
                <span className="px-6 text-xs font-semibold uppercase tracking-[0.32em] text-white/45">
                  {word}
                </span>
                <span className="size-1.5 rotate-45 bg-flame" />
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  )
}
