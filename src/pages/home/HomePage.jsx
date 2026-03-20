import Navbar from './Navbar.jsx'
import Hero from './Hero.jsx'
import ServicesSection from './ServicesSection.jsx'
import PackagesSection from './PackagesSection.jsx'
import TherapistsSection from './TherapistsSection.jsx'
import TestimonialSection from './TestimonialSection.jsx'
import OutletsSection from './OutletsSection.jsx'
import Footer from './Footer.jsx'
import FloatingWhatsAppButton from './FloatingWhatsAppButton.jsx'
import { usePageSeo } from '../../seo/usePageSeo.js'
import JsonLdLocalBusiness from '../../seo/JsonLdLocalBusiness.jsx'
import { SEO_LOCATION, truncateMetaDescription } from '../../seo/seoConfig.js'

export default function HomePage() {
  usePageSeo({
    title: `Salon kecantikan & beauty studio di ${SEO_LOCATION.locality}`,
    description: truncateMetaDescription(
      `Salon kecantikan profesional di ${SEO_LOCATION.areaLabel}. Facial, hair treatment, spa relaksasi, therapist terlatih, dan booking online di Beautier Studio.`,
    ),
  })

  return (
    <div className="flex min-h-screen flex-col bg-[#FFF7F9]">
      <JsonLdLocalBusiness />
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

