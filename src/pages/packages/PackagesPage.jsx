import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import Navbar from '../home/Navbar.jsx'
import Footer from '../home/Footer.jsx'
import FloatingWhatsAppButton from '../home/FloatingWhatsAppButton.jsx'
import { packages } from '../home/mockData.js'

/** Maks item layanan yang ditampilkan di kartu — sisanya lewat teks + halaman detail */
const MAX_ITEMS_PREVIEW = 3
const INITIAL_VISIBLE = 9
const LOAD_MORE_STEP = 6

export default function PackagesPage() {
  const [visibleCount, setVisibleCount] = useState(INITIAL_VISIBLE)

  const visiblePackages = useMemo(
    () => packages.slice(0, visibleCount),
    [visibleCount],
  )
  const hasMore = visibleCount < packages.length

  return (
    <div className="flex min-h-screen flex-col bg-brand-surface-soft">
      <Navbar />
      <main className="mt-16 flex-1 border-b border-brand-border-subtle/60">
        <section className="bg-brand-surface-soft py-10 sm:py-14">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="max-w-2xl space-y-3">
              <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-brand-primary">
                Packages
              </p>
              <h1 className="text-2xl font-semibold tracking-tight text-slate-900 sm:text-3xl">
                Paket siap pakai untuk kamu yang anti ribet.
              </h1>
              <p className="text-sm leading-relaxed text-slate-600 sm:text-base">
                Lihat detail isi paket, durasi, dan harga sebelum lanjut ke
                booking.
              </p>
              {packages.length > 0 ? (
                <p className="text-xs text-slate-500">
                  Menampilkan {visiblePackages.length} dari {packages.length}{' '}
                  paket
                </p>
              ) : null}
            </div>

            <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {visiblePackages.map((pkg, index) => {
                const items = Array.isArray(pkg.items) ? pkg.items : []
                const preview = items.slice(0, MAX_ITEMS_PREVIEW)
                const rest = Math.max(0, items.length - preview.length)

                return (
                  <Link
                    key={`${pkg.id}-${index}`}
                    to={`/packages/${pkg.id}`}
                    className="group flex h-full min-h-0 flex-col overflow-hidden rounded-2xl bg-white/95 shadow-[var(--brand-shadow-sm)] ring-1 ring-brand-border-subtle transition hover:-translate-y-0.5 hover:shadow-[var(--brand-shadow-md)]"
                  >
                    <div className="h-0.5 w-full shrink-0 bg-linear-to-r from-brand-primary via-brand-gradient-mid to-brand-ring" />
                    <div className="relative h-36 shrink-0 overflow-hidden bg-brand-surface-soft sm:h-40">
                      <img
                        src={pkg.image}
                        alt={pkg.name}
                        className="h-full w-full object-cover transition duration-500 group-hover:scale-[1.03]"
                        loading="lazy"
                      />
                      <div className="pointer-events-none absolute inset-0 bg-linear-to-t from-slate-950/45 via-slate-950/10 to-transparent" />
                      <div className="absolute left-3 top-3 flex max-w-[calc(100%-1rem)] flex-wrap items-center gap-1.5">
                        {pkg.recommended ? (
                          <span className="inline-flex items-center rounded-full bg-white/90 px-2.5 py-0.5 text-[10px] font-semibold text-brand-primary shadow-sm shadow-[var(--brand-shadow-sm)] sm:text-[11px]">
                            Best Choice
                          </span>
                        ) : null}
                        <span className="inline-flex items-center rounded-full bg-white/90 px-2.5 py-0.5 text-[10px] font-semibold text-slate-700 shadow-sm shadow-[var(--brand-shadow-sm)] sm:text-[11px]">
                          {pkg.duration}
                        </span>
                      </div>
                    </div>
                    <div className="flex min-h-0 flex-1 flex-col p-4 text-xs sm:p-5 sm:text-sm">
                      <h2 className="line-clamp-2 text-sm font-semibold leading-snug text-slate-900 sm:text-base">
                        {pkg.name}
                      </h2>
                      <p className="mt-1 line-clamp-2 text-slate-600">
                        {pkg.longDescription}
                      </p>
                      <ul className="mt-2 min-h-0 flex-1 space-y-1 text-slate-600">
                        {preview.map((item) => (
                          <li
                            key={item}
                            className="flex items-start gap-2 leading-snug"
                          >
                            <span className="mt-1.5 inline-block h-1.5 w-1.5 shrink-0 rounded-full bg-brand-gradient-mid" />
                            <span className="line-clamp-1">{item}</span>
                          </li>
                        ))}
                        {rest > 0 ? (
                          <li className="pl-3.5 text-[11px] font-medium text-brand-primary">
                            +{rest} layanan lainnya · lihat detail
                          </li>
                        ) : null}
                      </ul>
                      <div className="mt-3 flex shrink-0 items-end justify-between gap-2 border-t border-brand-border-subtle/70 pt-3">
                        <div className="min-w-0">
                          <p className="text-[10px] font-medium uppercase tracking-[0.16em] text-slate-500 sm:text-[11px]">
                            Mulai dari
                          </p>
                          <p className="text-lg font-semibold text-brand-primary sm:text-xl">
                            Rp {pkg.price.toLocaleString('id-ID')}
                          </p>
                        </div>
                        <span className="inline-flex shrink-0 items-center text-[10px] font-semibold text-brand-primary group-hover:text-brand-primary-deep sm:text-[11px]">
                          Detail
                          <span className="ml-0.5 text-[9px]">↗</span>
                        </span>
                      </div>
                    </div>
                  </Link>
                )
              })}
            </div>

            {hasMore ? (
              <div className="mt-8 flex justify-center">
                <button
                  type="button"
                  onClick={() =>
                    setVisibleCount((c) =>
                      Math.min(c + LOAD_MORE_STEP, packages.length),
                    )
                  }
                  className="rounded-full border border-brand-border bg-white px-6 py-2.5 text-sm font-semibold text-slate-700 shadow-sm transition hover:border-brand-primary/50 hover:bg-brand-surface-soft focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-ring"
                >
                  Muat lebih banyak ({packages.length - visibleCount} tersisa)
                </button>
              </div>
            ) : null}
          </div>
        </section>
      </main>
      <Footer />
      <FloatingWhatsAppButton />
    </div>
  )
}

