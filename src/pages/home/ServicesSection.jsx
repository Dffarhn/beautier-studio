import Section from './Section.jsx'
import { services } from './mockData.js'
import { Link } from 'react-router-dom'
import { motion, useReducedMotion } from 'framer-motion'
import { SEO_LOCATION } from '../../seo/seoConfig.js'

export default function ServicesSection() {
  const reducedMotion = useReducedMotion()
  const MotionArticle = motion.article
  const formatRupiah = (value) =>
    new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      maximumFractionDigits: 0,
    }).format(Number(value || 0))

  return (
    <Section
      id="services"
      eyebrow="Our Service"
      title="Layanan utama untuk tampilan terbaikmu."
      description={`Facial, hair treatment, nail care & spa di ${SEO_LOCATION.areaLabel}. Pilih layanan dan booking online di Beautier Studio.`}
      tone="surface"
    >
      <div className="grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-3 lg:grid-cols-4">
        {services.map((service, index) => (
          <Link key={service.id} to={`/services/${service.id}`} className="block">
            <MotionArticle
              initial={reducedMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{
                duration: 0.55,
                delay: reducedMotion ? 0 : index * 0.05,
                ease: [0.22, 1, 0.36, 1],
              }}
              whileHover={reducedMotion ? undefined : { y: -6, scale: 1.01 }}
              className="group relative aspect-4/5 overflow-hidden rounded-xl bg-pink-50 shadow-sm shadow-pink-100/70 ring-1 ring-pink-100 transition hover:shadow-md hover:shadow-pink-200/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F9A8D4] focus-visible:ring-offset-2 focus-visible:ring-offset-[#FFF7F9] sm:rounded-2xl"
            >
              <img
                src={service.image}
                alt={service.name}
                className="h-full w-full object-cover transition duration-500 group-hover:scale-[1.03]"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-linear-to-t from-slate-950/75 via-slate-950/15 to-transparent" />
              <div className="absolute inset-x-2 bottom-3 space-y-0.5 sm:inset-x-4 sm:bottom-4 sm:space-y-1">
                <h3 className="text-[11px] font-semibold leading-tight text-white sm:text-sm md:text-base">
                  {service.name}
                </h3>
                <p className="line-clamp-2 text-[10px] leading-snug text-slate-100/85 sm:text-xs">
                  {service.description}
                </p>
                <div className="mt-1 flex flex-wrap items-center gap-1 text-[9px] text-white/90 sm:mt-2 sm:gap-2 sm:text-[11px]">
                  <span className="inline-flex items-center rounded-full bg-white/10 px-2 py-1 ring-1 ring-white/15">
                    {service.durationMinutes} min
                  </span>
                  <span className="inline-flex items-center rounded-full bg-white/10 px-2 py-1 ring-1 ring-white/15">
                    Mulai {formatRupiah(service.price)}
                  </span>
                </div>
              </div>
            </MotionArticle>
          </Link>
        ))}
      </div>
    </Section>
  )
}

