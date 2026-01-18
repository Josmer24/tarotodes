'use client'

import { useState } from 'react'

type Props = {
  variant?: 'section' | 'modal'
  onSuccess?: () => void
}

export default function Newsletter({ variant = 'section', onSuccess }: Props) {
  const [email, setEmail] = useState('')
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle')
  const [message, setMessage] = useState('')

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setStatus('loading')
    setMessage('')

    try {
      const res = await fetch('/api/subscribe', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email }),
      })

      const data = await res.json()

      if (!res.ok) {
        setStatus('error')
        setMessage(data?.error ?? 'No pudimos suscribirte. Intenta de nuevo.')
        return
      }

      setStatus('success')
      setMessage('Listo. Revisa tu correo en unos minutos.')
      setEmail('')
      onSuccess?.()
    } catch {
      setStatus('error')
      setMessage('Ocurrió un error. Intenta de nuevo.')
    }
  }

  const container =
  variant === 'section'
    ? 'max-w-3xl mx-auto px-6 py-20'
    : 'w-full'

  return (
    <section id={variant === 'section' ? 'newsletter' : undefined} className={variant === 'section' ? 'relative' : ''}>
      {variant === 'section' && (
        <div className="pointer-events-none absolute inset-0">
          <div className="absolute left-10 top-10 h-64 w-64 rounded-full bg-primary/10 blur-3xl" />
          <div className="absolute right-10 bottom-10 h-56 w-56 rounded-full bg-secondary/10 blur-3xl" />
        </div>
      )}

      <div className={container}>
        <p className="text-sm tracking-widest text-muted uppercase">
          Newsletter
        </p>

        <h3 className="mt-2 text-2xl md:text-3xl font-bold text-primary">
          Recibe lecturas generales por correo
        </h3>

        <p className="mt-3 text-muted">
          Mensajes energéticos (semanales o mensuales), recomendaciones prácticas y recordatorios suaves
          para agendar tu lectura cuando lo necesites.
        </p>

        <form onSubmit={handleSubmit} className="mt-6 flex flex-col sm:flex-row gap-3">
          <input
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Tu correo"
            className="w-full rounded-xl bg-black/30 border border-white/10 px-4 py-3 outline-none focus:border-primary/50"
          />
          <button
            type="submit"
            disabled={status === 'loading'}
            className="rounded-xl bg-primary px-6 py-3 font-medium text-background hover:opacity-90 transition disabled:opacity-50"
          >
            {status === 'loading' ? 'Suscribiendo...' : 'Suscribirme'}
          </button>
        </form>

        {message && (
          <p className={`mt-4 text-sm ${status === 'success' ? 'text-secondary' : 'text-red-400'}`}>
            {message}
          </p>
        )}

        <p className="mt-4 text-xs text-muted">
          No spam. Puedes darte de baja cuando quieras.
        </p>
      </div>
    </section>
  )
} 