import Navbar from '../home/Navbar.jsx'
import Footer from '../home/Footer.jsx'
import FloatingWhatsAppButton from '../home/FloatingWhatsAppButton.jsx'
import TherapistsSection from '../home/TherapistsSection.jsx'

export default function TherapistsPage() {
  return (
    <div className="flex min-h-screen flex-col bg-brand-surface-soft">
      <Navbar />
      <main className="mt-16 flex-1">
        <TherapistsSection />
      </main>
      <Footer />
      <FloatingWhatsAppButton />
    </div>
  )
}

