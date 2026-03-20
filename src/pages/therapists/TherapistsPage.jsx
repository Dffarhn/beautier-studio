import Navbar from '../home/Navbar.jsx'
import Footer from '../home/Footer.jsx'
import FloatingWhatsAppButton from '../home/FloatingWhatsAppButton.jsx'
import TherapistsSection from '../home/TherapistsSection.jsx'
import { usePageSeo } from '../../seo/usePageSeo.js'
import { SEO_LOCATION, truncateMetaDescription } from '../../seo/seoConfig.js'

export default function TherapistsPage() {
  usePageSeo({
    title: `Therapist salon terlatih di ${SEO_LOCATION.locality}`,
    description: truncateMetaDescription(
      `Kenali tim therapist Beautier Studio di ${SEO_LOCATION.areaLabel}. Perawatan wajah, rambut, dan spa dengan pendekatan profesional — booking online.`,
    ),
  })

  return (
    <div className="flex min-h-screen flex-col bg-[#FFF7F9]">
      <Navbar />
      <main className="mt-16 flex-1">
        <div className="border-b border-pink-100/40 bg-[#FFF7F9] px-4 py-8 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-6xl">
            <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#BE123C]">
              Therapists
            </p>
            <h1 className="mt-2 text-2xl font-semibold tracking-tight text-slate-900 sm:text-3xl">
              Salon dengan therapist terlatih di {SEO_LOCATION.areaLabel}
            </h1>
            <p className="mt-2 max-w-2xl text-sm leading-relaxed text-slate-600 sm:text-base">
              Tim kami mendampingi treatment kamu dengan komunikasi jelas dan
              standar kebersihan yang konsisten — dari facial hingga hair
              styling.
            </p>
          </div>
        </div>
        <TherapistsSection />
      </main>
      <Footer />
      <FloatingWhatsAppButton />
    </div>
  )
}

