import Section from './Section.jsx'
import { outlets } from './mockData.js'
import { motion, useReducedMotion } from 'framer-motion'

export default function OutletsSection() {
  const reducedMotion = useReducedMotion()
  const MotionArticle = motion.article
  const getMapsSearchUrl = (address) => {
    const q = String(address || '')
    return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(q)}`
  }

  const getMapsEmbedUrl = (address) => {
    const q = String(address || '')
    return `https://www.google.com/maps?q=${encodeURIComponent(q)}&output=embed`
  }

  return (
    <Section
      id="outlets"
      eyebrow="Outlet"
      title="Lokasi salon di Agast, Kabupaten Asmat."
      description="Tempat perawatan kecantikan terdekat di Agast, Papua Selatan — suasana nyaman, bersih, dan mudah dijangkau. Cek jam operasional sebelum berkunjung."
      tone="muted"
    >
      {outlets.map((o, index) => (
        <MotionArticle
          key={o.id}
          initial={reducedMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{
            duration: 0.55,
            delay: reducedMotion ? 0 : index * 0.06,
            ease: [0.22, 1, 0.36, 1],
          }}
          whileHover={reducedMotion ? undefined : { y: -4, scale: 1.003 }}
          className="grid gap-6 rounded-2xl bg-white/95 p-5 shadow-sm shadow-pink-100/70 ring-1 ring-pink-100 md:grid-cols-2 md:items-stretch md:p-6"
        >
          <div className="flex flex-col gap-3 md:justify-between">
            <div>
              <h3 className="text-sm font-semibold text-slate-900 sm:text-base">
                {o.name}
              </h3>
              <p className="mt-1 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#BE123C]">
                Our Location
              </p>
            </div>

            <div className="space-y-2">
              <p className="text-xs leading-relaxed text-slate-600 sm:text-sm">
                {o.address}
              </p>
              <p className="text-xs font-medium text-slate-500">
                {o.openingHours}
              </p>
            </div>
          </div>

          <div className="flex flex-col gap-3">
            <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-slate-700">
              Get Directions
            </p>

            <div className="relative overflow-hidden rounded-xl bg-white/60 ring-1 ring-pink-100 shadow-sm shadow-pink-100/70">
              <iframe
                title={`Map - ${o.name}`}
                src={getMapsEmbedUrl(o.address)}
                className="h-[220px] w-full sm:h-[260px]"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
              <div className="absolute inset-0 bg-linear-to-t from-slate-950/20 via-transparent to-transparent" />

              <button
                type="button"
                className="absolute left-4 top-4 rounded-full bg-white/90 px-3 py-1.5 text-[11px] font-semibold text-slate-800 shadow-md shadow-slate-900/20 backdrop-blur transition hover:bg-[#BE123C] hover:text-white"
                onClick={() => {
                  window.open(
                    getMapsSearchUrl(o.address),
                    '_blank',
                    'noopener,noreferrer',
                  )
                }}
              >
                Get Directions ↗
              </button>
            </div>
          </div>
        </MotionArticle>
      ))}
    </Section>
  )
}

