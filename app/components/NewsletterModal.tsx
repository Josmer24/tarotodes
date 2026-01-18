'use client'

import { useEffect, useState } from 'react'
import Newsletter from './Newsletter'

export default function NewsletterModal() {
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const dismissed = localStorage.getItem('tarotodes_newsletter_dismissed')
    if (dismissed) return

    const t = setTimeout(() => setOpen(true), 2500) // 2.5s
    return () => clearTimeout(t)
  }, [])

  function close() {
    localStorage.setItem('tarotodes_newsletter_dismissed', '1')
    setOpen(false)
  }

  if (!open) return null

  return (
  <div className="fixed inset-0 z-50 flex items-center justify-center px-4">
    {/* backdrop */}
    <div
      className="absolute inset-0 bg-black/70"
      onClick={close}
    />

    {/* modal */}
    <div className="relative z-10 w-full max-w-lg rounded-2xl border border-primary/20 bg-background/70 backdrop-blur p-6">
      
      {/* close button */}
      <button
        onClick={close}
        className="absolute top-4 right-4 h-9 w-9 flex items-center justify-center
           rounded-full border border-white/30 text-white
           cursor-pointer
           hover:border-primary hover:text-primary hover:bg-white/5
           transition"
        aria-label="Cerrar"
      >
        ✕
      </button>

      <Newsletter
        variant="modal"
        onSuccess={close}
      />
    </div>
  </div>
)
}