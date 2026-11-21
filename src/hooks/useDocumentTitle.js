import { useEffect } from 'react'

export function useDocumentTitle(title) {
  useEffect(() => {
    document.title = title
      ? `${title} — RAIDER Gym`
      : 'RAIDER Gym — Latihan Serius, Suasana Bersahabat'
  }, [title])
}
