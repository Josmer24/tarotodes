import { Service } from '../lib/services'

type Props = {
  service: Service
}

export default function ServiceCard({ service }: Props) {
  return (
    <div className="rounded-2xl border border-primary/20 p-6 bg-surface backdrop-blur flex flex-col gap-4 text-center
                hover:border-primary/40 hover:bg-surface/70 transition">
      <h3 className="text-xl font-semibold text-primary">
        {service.name}
      </h3>

      <p className="mt-2 text-sm text-muted">
        {service.description}
      </p>

      <div className="mt-4 space-y-1 text-sm">
        <p><strong>Duración:</strong> {service.duration}</p>
        <p><strong>Modalidad:</strong> {service.modality}</p>
        <p className="text-secondary font-semibold">
          {typeof service.priceRD === 'number'
            ? `RD$${service.priceRD}`
            : service.priceRD}
        </p>
      </div>

      <a
        href="https://instagram.com/tarotodes"
        target="_blank"
        className="mt-auto pt-4 w-full text-center rounded-xl bg-primary text-bg py-2 font-medium hover:opacity-90 transition"
      >
        Reservar
      </a>
    </div>
  )
}