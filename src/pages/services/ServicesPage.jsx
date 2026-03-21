import { Link } from 'react-router-dom'
import Navbar from '../home/Navbar.jsx'
import Footer from '../home/Footer.jsx'
import FloatingWhatsAppButton from '../home/FloatingWhatsAppButton.jsx'
import { services } from '../home/mockData.js'

export default function ServicesPage() {
  return (
    <div className="flex min-h-screen flex-col bg-brand-surface-soft">
      <Navbar />
      <main className="mt-16 flex-1 border-b border-brand-border-subtle/60">
        <section className="bg-brand-surface-soft py-10 sm:py-14">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="max-w-2xl space-y-3">
              <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-brand-primary">
                Services
              </p>
              <h1 className="text-2xl font-semibold tracking-tight text-slate-900 sm:text-3xl">
                Pilih layanan yang kamu butuhkan.
              </h1>
              <p className="text-sm leading-relaxed text-slate-600 sm:text-base">
                Semua service di bawah bisa kamu klik untuk melihat detail durasi
                dan harga sebelum booking.
              </p>
            </div>

            <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {services.map((service) => (
                <Link
                  key={service.id}
                  to={`/services/${service.id}`}
                  className="group flex h-full flex-col overflow-hidden rounded-2xl bg-white/90 shadow-[var(--brand-shadow-sm)] ring-1 ring-brand-border-subtle transition hover:-translate-y-1 hover:shadow-[var(--brand-shadow-md)]"
                >
                  <div className="relative">
                    <div className="aspect-4/3 w-full bg-brand-surface-soft">
                      <img
                        src={service.image}
                        alt={service.name}
                        className="h-full w-full object-cover transition duration-500 group-hover:scale-[1.03]"
                        loading="lazy"
                      />
                    </div>
                    <div className="absolute inset-0 bg-linear-to-t from-slate-950/35 via-slate-950/5 to-transparent" />
                    <div className="absolute left-3 top-3 inline-flex items-center rounded-full bg-white/85 px-3 py-1 text-[11px] font-semibold text-brand-primary shadow-sm shadow-[var(--brand-shadow-sm)]">
                      {service.name}
                    </div>
                  </div>
                  <div className="flex flex-1 flex-col p-4 text-xs sm:text-sm">
                    <p className="line-clamp-2 text-slate-600">
                      {service.description}
                    </p>
                    <p className="mt-2 text-[11px] text-slate-500">
                      {service.durationMinutes} min
                    </p>
                    <p className="mt-1 text-sm font-semibold text-slate-900">
                      Rp {service.price.toLocaleString('id-ID')}
                    </p>
                    <span className="mt-3 inline-flex w-fit items-center text-[11px] font-semibold text-brand-primary group-hover:text-brand-primary-deep">
                      View Detail
                      <span className="ml-1 text-[9px]">↗</span>
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
      <FloatingWhatsAppButton />
    </div>
  )
}

