import Navbar from './Navbar.jsx'
import Hero from './Hero.jsx'
import ServicesSection from './ServicesSection.jsx'
import PackagesSection from './PackagesSection.jsx'
import TherapistsSection from './TherapistsSection.jsx'
import TestimonialSection from './TestimonialSection.jsx'
import OutletsSection from './OutletsSection.jsx'
import Footer from './Footer.jsx'
import FloatingWhatsAppButton from './FloatingWhatsAppButton.jsx'

export default function HomePage() {
  return (
    <div className="flex min-h-screen flex-col bg-brand-surface-soft">
      <Navbar />
      <main className="mt-16 flex-1">
        <Hero />
        <ServicesSection />
        <PackagesSection />
        <TherapistsSection />
        <TestimonialSection />
        <OutletsSection />
      </main>
      <Footer />
      <FloatingWhatsAppButton />
    </div>
  )
}

