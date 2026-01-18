import type { Metadata } from "next"
import { Cinzel, Inter } from "next/font/google"
import "./globals.css"

const cinzel = Cinzel({
  variable: "--font-cinzel",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800", "900"],
})

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
})

export const metadata: Metadata = {
  title: 'Tarótodes | Lecturas de Tarot Virtuales',
  description:
    'Lecturas de tarot virtuales con imagen y audio. Claridad emocional, guía práctica y lecturas personalizadas.',
  metadataBase: new URL('https://tarotodes.com'), // luego lo cambias
  openGraph: {
    title: 'Tarótodes',
    description:
      'Lecturas de tarot virtuales con imagen y audio.',
    url: 'https://tarotodes.com',
    siteName: 'Tarótodes',
    images: [
      {
        url: '/og-image.png', // placeholder
        width: 1200,
        height: 630,
        alt: 'Tarótodes',
      },
    ],
    locale: 'es_DO',
    type: 'website',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="es">
      <body
        className={`pt-16 bg-bg text-text ${cinzel.variable} ${inter.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  )
}