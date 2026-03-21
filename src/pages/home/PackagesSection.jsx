import { Link } from 'react-router-dom'
import Section from './Section.jsx'
import { packages } from './mockData.js'
import { motion, useReducedMotion } from 'framer-motion'

export default function PackagesSection() {
  const reducedMotion = useReducedMotion()
  const MotionDiv = motion.div
  return (
    <Section
      id="packages"
      eyebrow="Packages"
      title="Paket lengkap tanpa perlu bingung pilih."
      description="Kami meracik paket populer agar kamu bisa langsung booking tanpa overthinking. Hemat waktu, hemat biaya."
      tone="rose"
    >
      <div className="flex items-center justify-between gap-2 pb-4 text-xs sm:text-sm">
        <p className="text-slate-500">Lagi cari paket apa?</p>
        <Link
          to="/packages"
          className="text-[11px] font-semibold text-brand-primary hover:text-brand-primary-deep"
        >
          Lihat semua paket
        </Link>
      </div>

      <div className="relative">
        <div className="pointer-events-none absolute inset-y-0 left-0 w-10 bg-linear-to-r from-brand-surface-soft to-transparent" />
        <div className="pointer-events-none absolute inset-y-0 right-0 w-10 bg-linear-to-l from-brand-surface-soft to-transparent" />

        <div className="flex max-w-full gap-4 overflow-x-auto pb-2 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden snap-x snap-mandatory sm:gap-5">
          {packages.map((pkg) => (
            <Link key={pkg.id} to={`/packages/${pkg.id}`}>
              <MotionDiv
                initial={
                  reducedMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 18 }
                }
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{
                  duration: 0.55,
                  ease: [0.22, 1, 0.36, 1],
                }}
                whileHover={reducedMotion ? undefined : { y: -6, scale: 1.01 }}
                className="group snap-start relative min-w-[230px] max-w-[280px] flex-none overflow-hidden rounded-3xl bg-slate-200 shadow-[var(--brand-shadow-sm)] ring-1 ring-brand-border-subtle transition-all duration-300 ease-out hover:shadow-xl hover:shadow-[var(--brand-shadow-lg)] hover:ring-brand-ring sm:min-w-[270px] md:min-w-[300px]"
              >
                <div
                  className="h-64 w-full bg-cover bg-center grayscale-15 sm:h-72"
                  style={{ backgroundImage: `url(${pkg.image})` }}
                />
                <div className="pointer-events-none absolute inset-0 bg-linear-to-t from-slate-950/65 via-slate-950/15 to-transparent" />

                <div className="pointer-events-none absolute inset-0 flex items-end p-4">
                  <div className="space-y-1">
                    <p className="inline-flex rounded-full bg-white/90 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.16em] text-slate-700 shadow-sm shadow-[var(--brand-shadow-sm)]">
                      Paket favorit
                    </p>
                    <p className="text-sm font-semibold text-white sm:text-base">
                      {pkg.name}
                    </p>
                    <p className="text-[11px] text-slate-100/85">
                      {pkg.items.length} services • {pkg.duration}
                    </p>
                  </div>
                  <div className="ml-auto flex h-8 w-8 items-center justify-center rounded-full bg-white/90 text-xs font-semibold text-slate-800 shadow-sm shadow-slate-900/20 group-hover:bg-brand-primary group-hover:text-white">
                    →
                  </div>
                </div>
              </MotionDiv>
            </Link>
          ))}
        </div>
      </div>
    </Section>
  )
}

