export default function Hero() {
  return (
    <section className="relative overflow-hidden">
      {/* glow background */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -top-32 left-1/2 h-[420px] w-[420px] -translate-x-1/2 rounded-full bg-primary/20 blur-3xl" />
        <div className="absolute top-24 right-10 h-[260px] w-[260px] rounded-full bg-secondary/15 blur-3xl" />
      </div>

      <div className="relative mx-auto max-w-7xl px-6 pt-20 pb-14 md:pt-28 md:pb-20 text-center">
        <p className="text-sm tracking-widest text-muted uppercase">
          Lecturas virtuales • Imagen + audio
        </p>

        <h1 className="mt-4 text-4xl md:text-6xl font-bold">
          <span className="text-primary">Tarótodes</span>
        </h1>

        <p className="mt-5 mx-auto max-w-2xl text-base md:text-lg text-muted">
          Claridad emocional y guía práctica a través del tarot.
          Recibe lecturas generales por correo y reserva tu lectura desde Instagram.
        </p>

        <div className="mt-8 flex flex-col sm:flex-row gap-4 justify-center">
        <a
            href="#services"
            className="rounded-xl border border-primary/40 px-6 py-3
                    font-medium text-primary
                    hover:bg-primary/10 hover:border-primary
                    transition cursor-pointer"
        >
            Ver lecturas
        </a>

        <a
            href="#newsletter"
            className="rounded-xl border border-primary/40 px-6 py-3
                    font-medium text-primary
                    hover:bg-primary/10 hover:border-primary
                    transition cursor-pointer"
        >
            Suscribirme
        </a>
        </div>

        <div className="mt-8 text-xs text-muted">
          Nota: Las lecturas son interpretativas y orientativas. No sustituyen ayuda profesional.
        </div>
      </div>
    </section>
  )
}