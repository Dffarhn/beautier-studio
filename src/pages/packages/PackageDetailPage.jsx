import { Link, useParams } from 'react-router-dom'
import Navbar from '../home/Navbar.jsx'
import Footer from '../home/Footer.jsx'
import FloatingWhatsAppButton from '../home/FloatingWhatsAppButton.jsx'
import { packages, services } from '../home/mockData.js'
import { usePageSeo } from '../../seo/usePageSeo.js'
import { SEO_LOCATION, truncateMetaDescription } from '../../seo/seoConfig.js'

export default function PackageDetailPage() {
  const { id } = useParams()
  const pkg = packages.find((p) => p.id === id)
  const rating = 4.9
  const bookedThisWeek = 12
  const happyCustomers = 120

  const seoTitle = pkg
    ? `Paket ${pkg.name} di ${SEO_LOCATION.locality}`
    : 'Paket tidak ditemukan'
  const seoDescription = pkg
    ? truncateMetaDescription(
        `${pkg.longDescription} Tersedia di ${SEO_LOCATION.areaLabel}. Booking paket Beautier Studio.`,
      )
    : 'Paket tidak ditemukan. Kembali ke daftar paket Beautier Studio.'

  usePageSeo({ title: seoTitle, description: seoDescription })

  const findServiceForItem = (itemLabel) => {
    const nameMap = {
      'Hair Treatment': 'Hair Treatment',
      Facial: 'Facial',
      'Spa & Massage': 'Spa',
    }
    const mappedName = nameMap[itemLabel] || itemLabel
    return services.find(
      (s) =>
        s.id === mappedName ||
        s.name.toLowerCase() === mappedName.toLowerCase(),
    )
  }

  if (!pkg) {
    return (
      <div className="flex min-h-screen flex-col bg-[#FFF7F9]">
        <Navbar />
        <main className="mt-16 flex-1 flex items-center justify-center px-4">
          <div className="max-w-md text-center text-slate-700">
            <p className="text-sm font-semibold text-[#BE123C]">
              Package not found
            </p>
            <p className="mt-2 text-sm">
              Paket yang kamu cari tidak ditemukan. Silakan kembali ke daftar
              packages.
            </p>
            <Link
              to="/packages"
              className="mt-4 inline-flex items-center justify-center rounded-full bg-linear-to-r from-[#BE123C] to-[#9D174D] px-4 py-2 text-sm font-semibold text-white shadow-sm shadow-pink-300/60"
            >
              Kembali ke Packages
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
      <main className="mt-16 flex-1 border-b border-pink-100/40 bg-[#FFF7F9] py-14 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-[minmax(0,1.6fr)_minmax(0,1fr)] lg:items-center">
            {/* Image side */}
            <div className="relative overflow-hidden rounded-3xl bg-pink-50 shadow-md shadow-pink-100/90 ring-1 ring-pink-100/70 transition-all duration-300 ease-out hover:shadow-xl hover:shadow-pink-200/90">
              <img
                src={pkg.image}
                alt={pkg.name}
                className="aspect-4/3 w-full object-cover transition-transform duration-500 ease-out hover:scale-105 lg:aspect-6/4"
              />
              <div className="pointer-events-none absolute inset-0 bg-linear-to-t from-slate-950/20 via-slate-950/5 to-transparent" />
              <div className="absolute left-4 top-4 flex flex-wrap gap-2">
                {pkg.recommended && (
                  <span className="inline-flex items-center rounded-full bg-white/95 px-3 py-1 text-xs font-semibold text-[#BE123C] shadow-sm shadow-pink-200/80">
                    Best Choice
                  </span>
                )}
                <span className="inline-flex items-center rounded-full bg-slate-900/60 px-3 py-1 text-xs font-medium text-slate-50 backdrop-blur">
                  {pkg.duration}
                </span>
              </div>
            </div>

            {/* Content side */}
            <div className="space-y-6 text-sm text-slate-700">
              <div className="space-y-3">
                <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-pink-500">
                  Package Detail
                </p>
                <h1 className="text-3xl font-semibold tracking-tight text-slate-900 sm:text-4xl">
                  {pkg.name}
                  <span className="mt-1 block text-lg font-medium text-slate-600 sm:text-xl">
                    Paket salon di {SEO_LOCATION.areaLabel}
                  </span>
                </h1>
                <p className="text-sm leading-relaxed text-slate-600 sm:text-base">
                  {pkg.longDescription}
                </p>

                {/* Trust row */}
                <div className="flex flex-wrap items-center gap-3 pt-1 text-xs text-slate-500">
                  <span className="flex items-center gap-1">
                    <span className="text-amber-400">★★★★★</span>
                    <span className="font-semibold text-slate-700">
                      {rating}
                    </span>
                  </span>
                  <span className="h-1 w-1 rounded-full bg-slate-300" />
                  <span>{happyCustomers}+ pelanggan puas</span>
                  <span className="h-1 w-1 rounded-full bg-slate-300" />
                  <span>{bookedThisWeek}x booked minggu ini</span>
                </div>
              </div>

              <div className="space-y-6 border-t border-pink-100/60 pt-4">
                <div className="grid gap-4 text-xs sm:grid-cols-2 sm:text-sm">
                  <div>
                    <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-slate-400">
                      Durasi
                    </p>
                    <p className="mt-1 text-slate-800">{pkg.duration}</p>
                  </div>
                  <div>
                    <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-slate-400">
                      Harga
                    </p>
                    <div className="mt-2 rounded-xl bg-pink-50 px-4 py-3 text-slate-900 shadow-sm shadow-pink-100">
                      <p className="text-[11px] font-medium uppercase tracking-[0.16em] text-slate-500">
                        Mulai dari
                      </p>
                      <p className="text-2xl font-semibold text-[#BE123C] sm:text-3xl">
                        Rp {pkg.price.toLocaleString('id-ID')}
                      </p>
                    </div>
                  </div>
                </div>

                {/* CTA */}
                <div className="space-y-2 pt-2">
                  <div className="flex flex-wrap gap-3">
                    <Link
                      to="/booking"
                      className="inline-flex items-center justify-center rounded-full bg-linear-to-r from-[#BE123C] to-[#9D174D] px-6 py-3 text-sm font-semibold text-white shadow-md shadow-pink-300/70 transition-all duration-200 ease-out hover:brightness-110 hover:shadow-lg hover:shadow-pink-300/80 active:scale-95"
                    >
                      Book Now
                    </Link>
                    <Link
                      to="/packages"
                      className="inline-flex items-center justify-center rounded-full border border-pink-200 bg-white px-5 py-2.5 text-sm font-semibold text-slate-700 transition-all duration-200 ease-out hover:border-[#BE123C] hover:bg-[#FFF7F9] active:scale-95"
                    >
                      Kembali ke Packages
                    </Link>
                  </div>
                  <p className="text-[11px] text-slate-500">
                    Slot terbatas hari ini — segera amankan jadwalmu.
                  </p>
                </div>
              </div>
            </div>
          </div>
          {/* Itinerary section */}
          <div className="mt-14 space-y-6 border-t border-pink-100/60 pt-8">
            <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-slate-400">
              Termasuk dalam paket ini
            </p>
            <div className="space-y-8">
              {pkg.items.map((item, index) => {
                const service = findServiceForItem(item)
                const isEven = index % 2 === 0

                return (
                  <div
                    key={item}
                    className={`grid items-center gap-6 md:grid-cols-2 ${
                      !isEven
                        ? 'md:[&>div:first-child]:order-2 md:[&>div:last-child]:order-1'
                        : ''
                    }`}
                  >
                    <div className="space-y-2">
                      <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-slate-400">
                        Included for
                      </p>
                      <h2 className="text-base font-semibold text-slate-900 sm:text-lg">
                        {item}
                      </h2>
                      <p className="text-xs leading-relaxed text-slate-600 sm:text-sm">
                        {service?.longDescription ||
                          service?.description ||
                          'Experience yang dirancang untuk melengkapi hasil makeover-mu.'}
                      </p>
                    </div>
                    <div className="overflow-hidden rounded-2xl bg-pink-50 shadow-sm shadow-pink-100/80">
                      <img
                        src={service?.image || pkg.image}
                        alt={item}
                        className="aspect-video w-full object-cover transition-transform duration-500 ease-out hover:scale-105"
                      />
                    </div>
                  </div>
                )
              })}
            </div>
            <div className="pt-4">
              <Link
                to="/booking"
                className="inline-flex items-center justify-center rounded-full bg-linear-to-r from-[#BE123C] to-[#9D174D] px-6 py-3 text-sm font-semibold text-white shadow-md shadow-pink-300/70 transition-all duration-200 ease-out hover:brightness-110 hover:shadow-lg hover:shadow-pink-300/80 active:scale-95"
              >
                Book Paket Ini
              </Link>
            </div>
          </div>
        </div>
      </main>
      <Footer />
      <FloatingWhatsAppButton />
    </div>
  )
}

