import { ArrowUpRight } from 'lucide-react'

import { Button } from '../components/ui/Button'
import { useDocumentTitle } from '../hooks/useDocumentTitle'

export function NotFound() {
  useDocumentTitle('Halaman Tidak Ditemukan')

  return (
    <section className="bg-cream pb-24 pt-40 sm:pb-28 sm:pt-48">
      <div className="container-x flex flex-col items-center text-center">
        <p className="eyebrow text-flame">Error 404</p>
        <p className="mt-6 text-[clamp(5rem,18vw,11rem)] font-extrabold leading-[0.85] tracking-[-0.05em] text-ink">
          4<span className="text-flame">0</span>4
        </p>
        <h1 className="mt-6 text-2xl font-extrabold tracking-tight text-ink sm:text-3xl">
          Halaman ini tidak tersedia.
        </h1>
        <p className="mt-4 max-w-md text-[15px] leading-relaxed text-muted">
          Tautan yang Anda buka mungkin sudah dipindahkan atau salah ketik.
          Kembali ke beranda untuk melanjutkan.
        </p>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <Button to="/" size="lg">
            Kembali ke Beranda
            <ArrowUpRight className="size-4" />
          </Button>
          <Button to="/facilities" variant="outlineDark" size="lg">
            Lihat Fasilitas
          </Button>
        </div>
      </div>
    </section>
  )
}
