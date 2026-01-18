export default function Navbar() {
  return (
    <header className="fixed top-0 inset-x-0 z-40 backdrop-blur-md bg-bg/80 border-b border-primary/10">
      <nav className="mx-auto max-w-7xl px-6 h-16 flex items-center justify-between">
        <a href="/" className="font-bold text-xl text-primary hover:opacity-80 transition">
          tarótodes
        </a>

        <div className="flex items-center gap-8 text-sm font-medium">
          <a
            href="#services"
            className="text-muted hover:text-primary transition duration-300"
          >
            Lecturas
          </a>

          <a
            href="#newsletter"
            className="rounded-full border border-primary/50 px-6 py-2.5
                       text-primary hover:bg-primary/15 hover:border-primary transition duration-300"
          >
            Suscribirme
          </a>
        </div>
      </nav>
    </header>
  )
}