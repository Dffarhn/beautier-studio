import { useRef, useLayoutEffect, useState, useMemo, useCallback } from 'react'
import Section from './Section.jsx'
import { therapists } from './mockData.js'
import TherapistCard from '../../components/TherapistCard.jsx'
import { useReducedMotion } from 'framer-motion'

const GAP_PX = 24
/** Sama dengan TestimonialSection — kecepatan strip linear */
const MARQUEE_SPEED_PX = 42

/**
 * Lebar kartu responsif — align dengan TestimonialSection (mobile / sm / lg).
 */
function getCardWidthPx(containerWidth) {
  const w = Math.max(0, containerWidth)
  if (w <= 0) return 280
  if (w >= 1024) return 288
  if (w >= 640) return Math.round(Math.min(352, w * 0.42))
  return Math.round(Math.min(320, w * 0.88))
}

/**
 * Ulangi therapist sampai lebar strip >= 2× viewport (setengah loop seamless).
 */
function buildSegmentItems(source, viewportWidthPx, cardWidthPx, gapPx) {
  const vw = Math.max(1, viewportWidthPx)
  const minStripWidth = 2 * vw
  const unit = cardWidthPx + gapPx
  const count = Math.max(source.length, Math.ceil(minStripWidth / unit))
  const items = []
  for (let i = 0; i < count; i++) {
    const t = source[i % source.length]
    items.push({ ...t, _marqueeKey: `${t.id}__${i}` })
  }
  return items
}

function TherapistStrip({ items, cardWidthPx, gapPx, stripKey }) {
  return (
    <div
      className="flex shrink-0 flex-nowrap"
      style={{ gap: gapPx, paddingRight: gapPx }}
      data-therapist-strip={stripKey}
    >
      {items.map((item) => {
        const { _marqueeKey, ...t } = item
        return (
          <div
            key={`${stripKey}-${_marqueeKey}`}
            className="shrink-0"
            style={{
              width: cardWidthPx,
              flex: `0 0 ${cardWidthPx}px`,
            }}
          >
            <TherapistCard
              id={t.id}
              name={t.name}
              avatar={t.avatar}
              specialization={t.specialization}
              skills={t.skills}
              experience={t.experience}
              rating={4.9}
              reviews={120}
            />
          </div>
        )
      })}
    </div>
  )
}

export default function TherapistsSection() {
  const reducedMotion = useReducedMotion()
  const viewportRef = useRef(null)
  const [containerWidth, setContainerWidth] = useState(0)
  const [paused, setPaused] = useState(false)

  const measure = useCallback(() => {
    const el = viewportRef.current
    if (!el) return
    const w = Math.round(el.getBoundingClientRect().width)
    setContainerWidth((prev) => (prev !== w ? w : prev))
  }, [])

  useLayoutEffect(() => {
    measure()
    const el = viewportRef.current
    if (!el || typeof ResizeObserver === 'undefined') return undefined
    const ro = new ResizeObserver(() => {
      measure()
    })
    ro.observe(el)
    return () => ro.disconnect()
  }, [measure])

  const effectiveWidth = containerWidth > 0 ? containerWidth : 360
  const cardWidthPx = getCardWidthPx(effectiveWidth)

  const segmentItems = useMemo(
    () => buildSegmentItems(therapists, effectiveWidth, cardWidthPx, GAP_PX),
    [effectiveWidth, cardWidthPx],
  )

  const stripWidthPx = useMemo(() => {
    const n = segmentItems.length
    return Math.round(n * cardWidthPx + n * GAP_PX)
  }, [segmentItems.length, cardWidthPx])

  const durationSec = useMemo(() => {
    if (stripWidthPx <= 0) return 30
    const d = stripWidthPx / MARQUEE_SPEED_PX
    return Math.min(120, Math.max(12, d))
  }, [stripWidthPx])

  const runMarquee =
    !reducedMotion && segmentItems.length > 0 && containerWidth > 0

  return (
    <Section
      id="therapists"
      eyebrow="THERAPISTS"
      title="Therapists yang siap membuatmu merasa lebih percaya diri."
      description="Setiap therapist kami dipilih secara selektif, terlatih, dan berpengalaman, sehingga kamu bisa bersantai dengan rasa aman dan nyaman."
    >
      <p className="mb-4 text-[11px] text-slate-500 sm:text-xs">
        {reducedMotion
          ? 'Geser horizontal untuk melihat therapist lainnya.'
          : 'Therapist bergulir otomatis — arahkan kursor atau sentuh untuk menjeda.'}
      </p>

      <div className="relative">
        <div className="pointer-events-none absolute inset-y-0 left-0 z-1 w-10 bg-linear-to-r from-brand-surface-soft to-transparent" />
        <div className="pointer-events-none absolute inset-y-0 right-0 z-1 w-10 bg-linear-to-l from-brand-surface-soft to-transparent" />

        <div
          ref={viewportRef}
          role="region"
          aria-roledescription="carousel"
          aria-label="Daftar therapist"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
          onTouchStart={() => setPaused(true)}
          onTouchEnd={() => {
            window.setTimeout(() => setPaused(false), 3200)
          }}
          className="w-full overflow-x-hidden"
        >
          {runMarquee ? (
            <div
              className="testimonial-marquee-track"
              style={{
                animation: `testimonial-marquee ${durationSec}s linear infinite`,
                animationPlayState: paused ? 'paused' : 'running',
              }}
            >
              <TherapistStrip
                items={segmentItems}
                cardWidthPx={cardWidthPx}
                gapPx={GAP_PX}
                stripKey="a"
              />
              <div className="shrink-0" aria-hidden="true">
                <TherapistStrip
                  items={segmentItems}
                  cardWidthPx={cardWidthPx}
                  gapPx={GAP_PX}
                  stripKey="b"
                />
              </div>
            </div>
          ) : (
            <div
              className="flex max-w-full gap-6 overflow-x-auto pb-2 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
              tabIndex={0}
            >
              {segmentItems.map((item) => (
                <div
                  key={item._marqueeKey}
                  className="shrink-0"
                  style={{
                    width: cardWidthPx,
                    flex: `0 0 ${cardWidthPx}px`,
                  }}
                >
                  <TherapistCard
                    id={item.id}
                    name={item.name}
                    avatar={item.avatar}
                    specialization={item.specialization}
                    skills={item.skills}
                    experience={item.experience}
                    rating={4.9}
                    reviews={120}
                  />
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </Section>
  )
}
