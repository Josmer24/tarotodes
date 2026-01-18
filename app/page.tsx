import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Services from './components/Services'
import Newsletter from './components/Newsletter'
import NewsletterModal from './components/NewsletterModal'
import Footer from './components/Footer'

export default function Home() {
  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-bg text-text">
        <NewsletterModal />
        <Hero />
        <Services />
        <Newsletter />
      </main>
      <Footer />
    </>
  )
}