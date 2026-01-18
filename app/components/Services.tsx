import { services } from '../lib/services'
import ServiceCard from './ServiceCard'

export default function Services() {
  return (
    <section
      id="services"
      className="py-20 px-6 max-w-7xl mx-auto"
    >
      <h2 className="text-3xl md:text-4xl font-bold text-center text-primary">
        Tipos de Lecturas
      </h2>

      <p className="mt-4 text-center text-muted max-w-2xl mx-auto">
        Todas las lecturas son virtuales e incluyen una imagen
        y un audio explicativo. También pueden realizarse por llamada
        con un costo adicional.
      </p>

      <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {services.map((service) => (
          <ServiceCard key={service.id} service={service} />
        ))}
      </div>
    </section>
  )
}