export default function Footer() {
  return (
    <footer className="mt-24 border-t border-white/10">
      <div className="mx-auto max-w-7xl px-6 py-10">
        {/* Fila superior */}
        <div className="flex justify-center text-sm text-muted">
          © 2026 Tarótodes. Todos los derechos reservados.
        </div>

        {/* Fila inferior */}
        <div className="mt-6 flex justify-center gap-3">
        {/* Instagram (activo) */}
        <a
            href="https://instagram.com/tarotodes"
            target="_blank"
            rel="noreferrer"
            aria-label="Instagram"
            title="Instagram"
            className="inline-flex h-10 w-10 items-center justify-center
                    rounded-full border border-white/15 text-muted
                    hover:text-primary hover:border-primary/50
                    transition"
        >
            <svg viewBox="0 0 24 24" className="h-5 w-5" fill="currentColor" aria-hidden="true">
            <path d="M7.75 2h8.5A5.75 5.75 0 0 1 22 7.75v8.5A5.75 5.75 0 0 1 16.25 22h-8.5A5.75 5.75 0 0 1 2 16.25v-8.5A5.75 5.75 0 0 1 7.75 2Zm0 1.5A4.25 4.25 0 0 0 3.5 7.75v8.5A4.25 4.25 0 0 0 7.75 20.5h8.5A4.25 4.25 0 0 0 20.5 16.25v-8.5A4.25 4.25 0 0 0 16.25 3.5h-8.5Zm10.2 2.8a.75.75 0 1 1 0 1.5.75.75 0 0 1 0-1.5ZM12 7a5 5 0 1 1 0 10 5 5 0 0 1 0-10Zm0 1.5a3.5 3.5 0 1 0 0 7 3.5 3.5 0 0 0 0-7Z" />
            </svg>
        </a>

        {/* TikTok (próximamente) */}
        <span
            aria-label="TikTok (próximamente)"
            title="TikTok (próximamente)"
            className="inline-flex h-10 w-10 items-center justify-center
                    rounded-full border border-white/10 text-muted/40
                    cursor-not-allowed"
        >
            <svg viewBox="0 0 24 24" className="h-5 w-5" fill="currentColor" aria-hidden="true">
            <path d="M16.7 5.5c-1-.8-1.6-2-1.7-3.2h-2.6v13.1c0 1.4-1.1 2.6-2.6 2.6s-2.6-1.1-2.6-2.6 1.1-2.6 2.6-2.6c.3 0 .6.1.9.2V9.4c-.3 0-.6-.1-.9-.1-3 0-5.4 2.4-5.4 5.4s2.4 5.4 5.4 5.4 5.4-2.4 5.4-5.4V8.2c1.2.9 2.7 1.5 4.3 1.5V7.2c-.8 0-1.6-.3-2.2-.7Z" />
            </svg>
        </span>

        {/* YouTube (próximamente) */}
        <span
            aria-label="YouTube (próximamente)"
            title="YouTube (próximamente)"
            className="inline-flex h-10 w-10 items-center justify-center
                    rounded-full border border-white/10 text-muted/40
                    cursor-not-allowed"
        >
            <svg viewBox="0 0 24 24" className="h-5 w-5" fill="currentColor" aria-hidden="true">
            <path d="M21.6 7.2a3 3 0 0 0-2.1-2.1C17.7 4.6 12 4.6 12 4.6s-5.7 0-7.5.5A3 3 0 0 0 2.4 7.2 31 31 0 0 0 2 12a31 31 0 0 0 .4 4.8 3 3 0 0 0 2.1 2.1c1.8.5 7.5.5 7.5.5s5.7 0 7.5-.5a3 3 0 0 0 2.1-2.1A31 31 0 0 0 22 12a31 31 0 0 0-.4-4.8ZM10.2 15.3V8.7L15.9 12l-5.7 3.3Z" />
            </svg>
        </span>
        </div>
      </div>
    </footer>
  )
}