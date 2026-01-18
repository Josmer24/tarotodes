export type Service = {
  id: string
  name: string
  description: string
  duration: string
  priceRD: number | string
  modality: string
}

export const services: Service[] = [
  {
    id: 'year',
    name: 'Lectura del Año',
    description:
      'Una visión completa de la energía que te acompañará durante el año.',
    duration: '60 minutos',
    priceRD: 1500,
    modality: 'Virtual',
  },
  {
    id: 'love',
    name: 'Lectura de Amor',
    description:
      'Explora tu situación emocional y energética en el amor.',
    duration: '30 minutos',
    priceRD: 850,
    modality: 'Virtual',
  },
  {
    id: 'connection',
    name: 'Conexión entre dos personas',
    description:
      'Análisis energético del vínculo entre dos personas.',
    duration: '30 minutos',
    priceRD: 1000,
    modality: 'Virtual',
  },
  {
    id: 'custom',
    name: 'Lectura Personalizada',
    description:
      'Lectura adaptada a tu pregunta o situación específica.',
    duration: 'Desde 10 minutos',
    priceRD: 'Desde RD$350',
    modality: 'Virtual',
  },
]