import Navbar from '../home/Navbar.jsx'
import Footer from '../home/Footer.jsx'
import FloatingWhatsAppButton from '../home/FloatingWhatsAppButton.jsx'
import { usePageSeo } from '../../seo/usePageSeo.js'
import { SEO_LOCATION, truncateMetaDescription } from '../../seo/seoConfig.js'

export default function ContactPage() {
  usePageSeo({
    title: `Kontak & lokasi salon di ${SEO_LOCATION.locality}`,
    description: truncateMetaDescription(
      `Hubungi Beautier Studio ${SEO_LOCATION.locality}, ${SEO_LOCATION.areaLabel}. WhatsApp, telepon, dan jam operasional — tempat perawatan kecantikan terdekat.`,
    ),
  })

  return (
    <div className="flex min-h-screen flex-col bg-[#FFF7F9]">
      <Navbar />
      <main className="mt-16 flex-1">
        <section className="border-b border-pink-100/40 bg-[#FFF7F9] py-16 sm:py-20 lg:py-24">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="max-w-2xl space-y-3">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#BE123C]">
                Contact
              </p>
              <h1 className="text-balance text-2xl font-semibold tracking-tight text-slate-900 sm:text-3xl">
                Hubungi Beautier Studio di {SEO_LOCATION.locality}
              </h1>
              <p className="text-sm leading-relaxed text-slate-600 sm:text-base">
                Beauty studio di {SEO_LOCATION.areaLabel}. Booking, pertanyaan
                layanan, atau kolaborasi — hubungi kami lewat WhatsApp atau
                telepon.
              </p>
            </div>
            <div className="mt-8 grid gap-8 md:grid-cols-2">
              <div className="space-y-3 text-sm text-slate-700">
                <p className="font-semibold">Kontak Langsung</p>
                <ul className="space-y-1">
                  <li>Phone: 021-1234-5678</li>
                  <li>WhatsApp: 0812-3456-7890</li>
                  <li>{SEO_LOCATION.addressLine1}</li>
                </ul>
              </div>
              <div className="space-y-3 text-sm text-slate-700">
                <p className="font-semibold">Social</p>
                <ul className="space-y-1">
                  <li>Instagram</li>
                  <li>TikTok</li>
                </ul>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
      <FloatingWhatsAppButton />
    </div>
  )
}

