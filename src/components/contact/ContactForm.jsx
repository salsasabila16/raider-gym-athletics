import {
  CheckCircle2,
  ChevronDown,
  Info,
  Loader2,
  MessageCircle,
  Send,
} from 'lucide-react'
import { useState } from 'react'

import { site } from '../../data/site'

const emptyValues = {
  fullName: '',
  email: '',
  whatsapp: '',
  subject: '',
  message: '',
}

const subjects = [
  'Pendaftaran membership',
  'Informasi fasilitas',
  'Jadwal & kunjungan',
  'Kerja sama',
  'Lainnya',
]

function validate(values) {
  const errors = {}

  if (values.fullName.trim().length < 3) {
    errors.fullName = 'Nama minimal 3 karakter.'
  }

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())) {
    errors.email = 'Masukkan alamat email yang valid.'
  }

  const digits = values.whatsapp.replace(/[^0-9]/g, '')
  if (!digits) {
    errors.whatsapp = 'Nomor WhatsApp wajib diisi.'
  } else if (digits.length < 9 || digits.length > 15) {
    errors.whatsapp = 'Nomor WhatsApp tidak valid (9–15 digit).'
  }

  if (!values.subject) {
    errors.subject = 'Pilih subjek pesan.'
  }

  if (values.message.trim().length < 10) {
    errors.message = 'Pesan minimal 10 karakter.'
  }

  return errors
}

const labelClass =
  'mb-2 block text-[11px] font-bold uppercase tracking-[0.14em] text-ink/70'

const inputClass = (hasError) =>
  `w-full rounded-xl border bg-cream/60 px-4 py-3 text-sm text-ink placeholder:text-ink/45 transition-colors duration-200 focus:bg-white focus:outline-none focus:ring-2 ${
    hasError
      ? 'border-red-400 focus:border-red-500 focus:ring-red-500/15'
      : 'border-ink/10 focus:border-flame focus:ring-flame/20'
  }`

export function ContactForm() {
  const [values, setValues] = useState(emptyValues)
  const [errors, setErrors] = useState({})
  const [status, setStatus] = useState('idle')

  const handleChange = (event) => {
    const { name, value } = event.target
    setValues((previous) => ({ ...previous, [name]: value }))
    if (errors[name]) {
      setErrors((previous) => ({ ...previous, [name]: undefined }))
    }
  }

  const handleBlur = (event) => {
    const { name } = event.target
    const nextErrors = validate(values)
    setErrors((previous) => ({ ...previous, [name]: nextErrors[name] }))
  }

  const handleSubmit = (event) => {
    event.preventDefault()
    const nextErrors = validate(values)
    setErrors(nextErrors)

    if (Object.keys(nextErrors).length > 0) return

    setStatus('submitting')
    window.setTimeout(() => {
      setStatus('success')
    }, 1000)
  }

  const resetForm = () => {
    setValues(emptyValues)
    setErrors({})
    setStatus('idle')
  }

  if (status === 'success') {
    return (
      <div className="flex h-full min-h-[28rem] flex-col items-center justify-center rounded-[1.6rem] border border-ink/8 bg-white p-8 text-center shadow-[0_24px_60px_-45px_rgba(0,0,0,0.5)]">
        <span className="grid size-14 place-items-center rounded-full bg-flame/10 text-flame">
          <CheckCircle2 className="size-7" />
        </span>
        <h3 className="mt-5 text-2xl font-extrabold tracking-tight text-ink">
          Formulir terisi dengan benar.
        </h3>
        <p className="mt-3 max-w-sm text-sm leading-relaxed text-muted">
          Ini adalah simulasi frontend. Pesanmu <strong>belum dikirim</strong>{' '}
          ke server dan belum diterima oleh tim RAIDER. Untuk respons nyata,
          silakan hubungi WhatsApp kami.
        </p>
        <div className="mt-6 flex flex-col gap-3 sm:flex-row">
          <a
            href={`https://wa.me/${site.whatsapp}`}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center justify-center gap-2 rounded-full bg-flame px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-ink"
          >
            <MessageCircle className="size-4" />
            Chat via WhatsApp
          </a>
          <button
            type="button"
            onClick={resetForm}
            className="inline-flex items-center justify-center gap-2 rounded-full border border-ink/15 px-6 py-3 text-sm font-semibold text-ink transition-colors hover:bg-ink/5"
          >
            Isi formulir lagi
          </button>
        </div>
      </div>
    )
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="flex h-full flex-col rounded-[1.6rem] border border-ink/8 bg-white p-6 shadow-[0_24px_60px_-45px_rgba(0,0,0,0.5)] sm:p-8"
    >
      <div className="flex items-start gap-3">
        <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-flame/10 text-flame">
          <Send className="size-5" />
        </span>
        <div className="min-w-0">
          <h2 className="text-lg font-extrabold leading-tight text-ink">
            Kirim pesan
          </h2>
          <p className="mt-1 text-[13px] leading-relaxed text-muted">
            Isi formulir ini dan tim RAIDER akan menghubungi kamu melalui
            WhatsApp atau email.
          </p>
        </div>
      </div>

      <div className="my-6 h-px bg-ink/8" />

      <div className="grid gap-5 sm:grid-cols-2">
        <div className="sm:col-span-1">
          <label htmlFor="fullName" className={labelClass}>
            Nama Lengkap
          </label>
          <input
            id="fullName"
            name="fullName"
            type="text"
            autoComplete="name"
            placeholder="Nama kamu"
            value={values.fullName}
            onChange={handleChange}
            onBlur={handleBlur}
            aria-invalid={Boolean(errors.fullName)}
            aria-describedby={errors.fullName ? 'fullName-error' : undefined}
            className={inputClass(errors.fullName)}
          />
          {errors.fullName ? (
            <p id="fullName-error" className="mt-1.5 text-xs text-red-500">
              {errors.fullName}
            </p>
          ) : null}
        </div>

        <div className="sm:col-span-1">
          <label htmlFor="email" className={labelClass}>
            Email
          </label>
          <input
            id="email"
            name="email"
            type="email"
            autoComplete="email"
            placeholder="nama@email.com"
            value={values.email}
            onChange={handleChange}
            onBlur={handleBlur}
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? 'email-error' : undefined}
            className={inputClass(errors.email)}
          />
          {errors.email ? (
            <p id="email-error" className="mt-1.5 text-xs text-red-500">
              {errors.email}
            </p>
          ) : null}
        </div>

        <div>
          <label htmlFor="whatsapp" className={labelClass}>
            Nomor WhatsApp
          </label>
          <input
            id="whatsapp"
            name="whatsapp"
            type="tel"
            inputMode="tel"
            autoComplete="tel"
            placeholder="08xxxxxxxxxx"
            value={values.whatsapp}
            onChange={handleChange}
            onBlur={handleBlur}
            aria-invalid={Boolean(errors.whatsapp)}
            aria-describedby={errors.whatsapp ? 'whatsapp-error' : undefined}
            className={inputClass(errors.whatsapp)}
          />
          {errors.whatsapp ? (
            <p id="whatsapp-error" className="mt-1.5 text-xs text-red-500">
              {errors.whatsapp}
            </p>
          ) : null}
        </div>

        <div>
          <label htmlFor="subject" className={labelClass}>
            Subjek
          </label>
          <div className="relative">
            <select
              id="subject"
              name="subject"
              value={values.subject}
              onChange={handleChange}
              onBlur={handleBlur}
              aria-invalid={Boolean(errors.subject)}
              aria-describedby={errors.subject ? 'subject-error' : undefined}
              className={`${inputClass(errors.subject)} cursor-pointer appearance-none pr-10`}
            >
              <option value="" disabled>
                Pilih subjek
              </option>
              {subjects.map((subject) => (
                <option key={subject} value={subject}>
                  {subject}
                </option>
              ))}
            </select>
            <ChevronDown
              aria-hidden="true"
              className="pointer-events-none absolute right-4 top-1/2 size-4 -translate-y-1/2 text-ink/50"
            />
          </div>
          {errors.subject ? (
            <p id="subject-error" className="mt-1.5 text-xs text-red-500">
              {errors.subject}
            </p>
          ) : null}
        </div>

        <div className="sm:col-span-2">
          <label htmlFor="message" className={labelClass}>
            Pesan
          </label>
          <textarea
            id="message"
            name="message"
            rows="5"
            placeholder="Ceritakan kebutuhan atau pertanyaanmu..."
            value={values.message}
            onChange={handleChange}
            onBlur={handleBlur}
            aria-invalid={Boolean(errors.message)}
            aria-describedby={errors.message ? 'message-error' : undefined}
            className={`${inputClass(errors.message)} resize-none`}
          />
          {errors.message ? (
            <p id="message-error" className="mt-1.5 text-xs text-red-500">
              {errors.message}
            </p>
          ) : null}
        </div>
      </div>

      <div className="mt-auto flex flex-col gap-4 pt-6 sm:flex-row sm:items-center sm:justify-between">
        <button
          type="submit"
          disabled={status === 'submitting'}
          className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-flame px-6 py-3.5 text-sm font-semibold text-white shadow-[0_14px_34px_-16px_rgba(20,83,45,0.5)] transition-all duration-300 hover:bg-ink disabled:cursor-not-allowed disabled:opacity-70 sm:w-auto"
        >
          {status === 'submitting' ? (
            <>
              <Loader2 className="size-4 animate-spin" />
              Memproses...
            </>
          ) : (
            <>
              Kirim Pesan
              <Send className="size-4" />
            </>
          )}
        </button>
        <p className="flex items-start gap-1.5 text-[11px] leading-relaxed text-muted sm:max-w-[15rem] sm:justify-end sm:text-right">
          <Info className="mt-px size-3.5 shrink-0 text-flame" />
          Simulasi frontend — pesan belum terkirim ke server.
        </p>
      </div>
    </form>
  )
}
