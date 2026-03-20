import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'

const HERO_IMAGES = [
  'https://images.pexels.com/photos/3738341/pexels-photo-3738341.jpeg?auto=compress&cs=tinysrgb&w=1600',
  'https://images.pexels.com/photos/3738340/pexels-photo-3738340.jpeg?auto=compress&cs=tinysrgb&w=1600',
  'https://images.pexels.com/photos/3993449/pexels-photo-3993449.jpeg?auto=compress&cs=tinysrgb&w=1600',
]

const MAKEOVER_IMAGES = [HERO_IMAGES[0], HERO_IMAGES[1], HERO_IMAGES[2]]

export default function Hero() {
  const [currentIndex, setCurrentIndex] = useState(0)
  const [makeoverIndex, setMakeoverIndex] = useState(0)
  const reducedMotion = useReducedMotion()
  const MotionP = motion.p
  const MotionH1 = motion.h1
  const MotionDiv = motion.div
  const MotionImg = motion.img

  useEffect(() => {
    if (reducedMotion) return
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % HERO_IMAGES.length)
    }, 7000)

    return () => clearInterval(interval)
  }, [reducedMotion])

  useEffect(() => {
    if (reducedMotion) return
    const interval = setInterval(() => {
      setMakeoverIndex((prev) => (prev + 1) % MAKEOVER_IMAGES.length)
    }, 4500)

    return () => clearInterval(interval)
  }, [reducedMotion])

  const entranceInitial = reducedMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }
  const entranceAnimate = { opacity: 1, y: 0 }

  const handleExploreClick = () => {
    const el = document.getElementById('services')
    if (el) el.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section
      id="hero"
      className="relative flex min-h-[90vh] scroll-mt-20 items-center bg-slate-900 text-white"
    >
      {HERO_IMAGES.map((url, index) => (
        <div
          key={url}
          className={`absolute inset-0 bg-cover bg-center transition-opacity duration-1200 ease-out ${
            index === currentIndex ? 'opacity-100' : 'opacity-0'
          }`}
          style={{ backgroundImage: `url('${url}')` }}
        />
      ))}
      <div className="absolute inset-0 bg-linear-to-r from-slate-950/85 via-slate-950/60 to-slate-900/20" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(249,168,212,0.35),transparent_50%),radial-gradient(circle_at_80%_30%,rgba(190,18,60,0.25),transparent_45%)]" />

      <div className="relative mx-auto flex w-full max-w-6xl flex-col gap-12 px-4 py-28 sm:px-6 lg:flex-row lg:items-center lg:px-8 lg:py-32">
        <div className="max-w-xl space-y-7">
          <MotionP
            initial={entranceInitial}
            animate={entranceAnimate}
            transition={{ duration: 0.6, delay: 0.05, ease: [0.22, 1, 0.36, 1] }}
            className="inline-flex rounded-full bg-white/10 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.2em] text-pink-100 backdrop-blur"
          >
            Start your beauty era
          </MotionP>
          <MotionH1
            initial={entranceInitial}
            animate={entranceAnimate}
            transition={{ duration: 0.7, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
            className="text-balance text-4xl font-semibold tracking-tight sm:text-5xl lg:text-6xl"
          >
            Salon kecantikan profesional di Agast
            <span className="block text-[#F9A8D4]">
              Beautier Studio · Kab. Asmat, Papua Selatan
            </span>
          </MotionH1>
          <MotionP
            initial={entranceInitial}
            animate={entranceAnimate}
            transition={{ duration: 0.7, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="max-w-md text-sm leading-relaxed text-slate-100/90 sm:max-w-lg sm:text-base"
          >
            Beauty studio terpercaya untuk perawatan wajah &amp; rambut, facial,
            hair treatment, hingga spa relaksasi — siap bantu kamu tampil lebih
            percaya diri. Booking online mudah.
          </MotionP>

          <MotionDiv
            initial={entranceInitial}
            animate={entranceAnimate}
            transition={{ duration: 0.7, delay: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-wrap items-center gap-3 sm:gap-4"
          >
            <Link
              to="/booking"
              className="inline-flex items-center justify-center rounded-full bg-linear-to-r from-[#BE123C] to-[#9D174D] px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-pink-500/40 transition hover:translate-y-px hover:brightness-110 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F9A8D4] focus-visible:ring-offset-2 focus-visible:ring-offset-slate-950"
            >
              Book sekarang
            </Link>
            <button
              type="button"
              onClick={handleExploreClick}
              className="inline-flex items-center justify-center rounded-full border border-white/40 bg-white/5 px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-white/15 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F9A8D4] focus-visible:ring-offset-2 focus-visible:ring-offset-slate-950"
            >
              Lihat layanan
            </button>
          </MotionDiv>

          <MotionDiv
            initial={entranceInitial}
            animate={entranceAnimate}
            transition={{ duration: 0.7, delay: 0.36, ease: [0.22, 1, 0.36, 1] }}
            className="mt-4 flex flex-wrap gap-4 text-xs text-slate-100/80 sm:text-sm"
          >
            <div className="flex items-center gap-2">
              <span className="inline-block h-2 w-2 rounded-full bg-emerald-400" />
              <span>Therapist terlatih</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="inline-block h-2 w-2 rounded-full bg-pink-300" />
              <span>Premium Products</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="inline-block h-2 w-2 rounded-full bg-sky-300" />
              <span>Easy Online Booking</span>
            </div>
          </MotionDiv>
        </div>

        <div className="relative mt-10 flex-1 lg:mt-0">
          <div className="absolute left-0 top-0 -translate-x-2 -translate-y-2 space-y-2">
            <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-2 text-xs font-semibold text-white/90 shadow-sm backdrop-blur">
              <svg
                className="h-4 w-4 text-[#F9A8D4]"
                viewBox="0 0 24 24"
                fill="currentColor"
                aria-hidden="true"
              >
                <path d="M7 2v2H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6a2 2 0 0 0-2-2h-2V2h-2v2H9V2H7zm12 6H5v12h14V8z" />
              </svg>
              Easy Online Booking
            </div>
      
            <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-2 text-xs font-semibold text-white/90 shadow-sm backdrop-blur">
              <svg
                className="h-4 w-4 text-[#F9A8D4]"
                viewBox="0 0 24 24"
                fill="currentColor"
                aria-hidden="true"
              >
                <path d="M12 2l7 4v6c0 5-3 9-7 10-4-1-7-5-7-10V6l7-4zm0 5a1 1 0 0 0-1 1v3.2l-1.6 1.6a1 1 0 0 0 1.4 1.4l2-2a1 1 0 0 0 .3-.7V8a1 1 0 0 0-1-1z" />
              </svg>
              Makeover Results
            </div>
          </div>

          <div className="mt-10 sm:mt-10">
            <div className="relative h-72 overflow-hidden rounded-3xl ring-1 ring-white/15 sm:h-80 lg:h-[28rem]">
              <AnimatePresence mode="wait">
                <MotionImg
                  key={makeoverIndex}
                  src={MAKEOVER_IMAGES[makeoverIndex]}
                  alt="Makeover result"
                  className="h-full w-full object-cover"
                  loading="lazy"
                  initial={
                    reducedMotion ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.98 }
                  }
                  animate={{ opacity: 1, scale: 1 }}
                  exit={reducedMotion ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 1.02 }}
                  transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                />
              </AnimatePresence>
              <div className="absolute inset-0 bg-linear-to-t from-slate-950/75 via-slate-950/10 to-transparent" />
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(249,168,212,0.35),transparent_55%)]" />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

