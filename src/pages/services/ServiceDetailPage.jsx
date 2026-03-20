import { Link, useParams } from 'react-router-dom'
import Navbar from '../home/Navbar.jsx'
import Footer from '../home/Footer.jsx'
import FloatingWhatsAppButton from '../home/FloatingWhatsAppButton.jsx'
import { services } from '../home/mockData.js'
import { usePageSeo } from '../../seo/usePageSeo.js'
import { SEO_LOCATION, truncateMetaDescription } from '../../seo/seoConfig.js'

export default function ServiceDetailPage() {
  const { id } = useParams()
  const service = services.find((s) => s.id === id)

  const seoTitle = service
    ? `${service.name} di ${SEO_LOCATION.locality}`
    : 'Layanan tidak ditemukan'
  const seoDescription = service
    ? truncateMetaDescription(
        `${service.longDescription || service.description} Booking ${service.name} di ${SEO_LOCATION.areaLabel}.`,
      )
    : 'Layanan tidak ditemukan. Kembali ke daftar services Beautier Studio.'

  usePageSeo({ title: seoTitle, description: seoDescription })

  if (!service) {
    return (
      <div className="flex min-h-screen flex-col bg-[#FFF7F9]">
        <Navbar />
        <main className="mt-16 flex-1 flex items-center justify-center px-4">
          <div className="max-w-md text-center text-slate-700">
            <p className="text-sm font-semibold text-[#BE123C]">
              Service not found
            </p>
            <p className="mt-2 text-sm">
              Layanan yang kamu cari tidak ditemukan. Silakan kembali ke daftar
              services.
            </p>
            <Link
              to="/services"
              className="mt-4 inline-flex items-center justify-center rounded-full bg-linear-to-r from-[#BE123C] to-[#9D174D] px-4 py-2 text-sm font-semibold text-white shadow-sm shadow-pink-300/60"
            >
              Kembali ke Services
            </Link>
          </div>
        </main>
        <Footer />
        <FloatingWhatsAppButton />
      </div>
    )
  }

  return (
    <div className="flex min-h-screen flex-col bg-[#FFF7F9]">
      <Navbar />
      <main className="mt-16 flex-1 border-b border-pink-100/40 bg-[#FFF7F9] py-10 sm:py-14">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-8 lg:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)]">
            <div className="overflow-hidden rounded-3xl bg-pink-50 shadow-sm shadow-pink-100">
              <img
                src={service.image}
                alt={service.name}
                className="h-full w-full object-cover"
              />
            </div>
            <div className="space-y-4 text-sm text-slate-700">
              <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#BE123C]">
                Service Detail
              </p>
              <h1 className="text-2xl font-semibold tracking-tight text-slate-900 sm:text-3xl">
                {service.name}{' '}
                <span className="block text-lg font-medium text-slate-600 sm:text-xl">
                  di {SEO_LOCATION.areaLabel}
                </span>
              </h1>
              <p>{service.longDescription}</p>
              <p className="text-xs text-slate-500 sm:text-sm">
                Tersedia di salon Beautier Studio {SEO_LOCATION.locality} — booking
                online untuk jadwal yang kamu inginkan.
              </p>
              <div className="grid gap-3 text-xs sm:text-sm">
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-slate-500">
                    Durasi
                  </p>
                  <p className="text-slate-800">
                    {service.durationMinutes} menit
                  </p>
                </div>
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-slate-500">
                    Harga
                  </p>
                  <p className="text-lg font-semibold text-[#BE123C]">
                    Rp {service.price.toLocaleString('id-ID')}
                  </p>
                </div>
              </div>
              <div className="flex flex-wrap gap-3 pt-2">
                <Link
                  to="/booking"
                  className="inline-flex items-center justify-center rounded-full bg-linear-to-r from-[#BE123C] to-[#9D174D] px-5 py-2.5 text-sm font-semibold text-white shadow-sm shadow-pink-300/60 transition hover:brightness-110"
                >
                  Book Now
                </Link>
                <Link
                  to="/services"
                  className="inline-flex items-center justify-center rounded-full border border-pink-200 bg-white px-4 py-2 text-sm font-semibold text-slate-700 hover:border-[#BE123C] hover:bg-[#FFF7F9]"
                >
                  Kembali ke Services
                </Link>
              </div>
            </div>
          </div>
        </div>
      </main>
      <Footer />
      <FloatingWhatsAppButton />
    </div>
  )
}

