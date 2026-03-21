import { useRef, useLayoutEffect, useState, useMemo, useCallback } from 'react'
import Section from './Section.jsx'
import { testimonials } from './mockData.js'
import { useReducedMotion } from 'framer-motion'

const GAP_PX = 24
/** Pixels per second for marquee speed (linear) */
const MARQUEE_SPEED_PX = 42

function Stars({ rating = 5 }) {
  const full = Math.max(0, Math.min(5, Math.round(rating)))
  return (
    <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-amber-400">
      {Array.from({ length: 5 }).map((_, idx) => (
        <span key={idx} aria-hidden="true">
          {idx < full ? '★' : '☆'}
        </span>
      ))}
    </span>
  )
}

/**
 * Card width in px aligned with previous breakpoints: mobile / sm / lg.
 */
function getCardWidthPx(containerWidth) {
  const w = Math.max(0, containerWidth)
  if (w <= 0) return 280
  if (w >= 1024) return 288
  if (w >= 640) return Math.round(Math.min(352, w * 0.42))
  return Math.round(Math.min(320, w * 0.88))
}

/**
 * Repeat testimonials until strip width >= 2 * viewport (one half of the loop).
 */
function buildSegmentItems(source, viewportWidthPx, cardWidthPx, gapPx) {
  const vw = Math.max(1, viewportWidthPx)
  const minStripWidth = 2 * vw
  /** One “slot” = card + trailing gap (matches strip layout: n cards + n gaps via padding-right) */
  const unit = cardWidthPx + gapPx
  const count = Math.max(source.length, Math.ceil(minStripWidth / unit))
  const items = []
  for (let i = 0; i < count; i++) {
    const t = source[i % source.length]
    items.push({ ...t, _marqueeKey: `${t.id}__${i}` })
  }
  return items
}

function TestimonialCard({ item, widthPx }) {
  const { _marqueeKey: _k, ...t } = item
  return (
    <article
      className="relative shrink-0 overflow-hidden rounded-2xl border border-brand-border-subtle/70 bg-white/95 p-5 shadow-[var(--brand-shadow-sm)]"
      style={{
        width: widthPx,
        flex: `0 0 ${widthPx}px`,
      }}
    >
      <div className="pointer-events-none absolute -left-8 -top-10 h-24 w-24 rounded-full bg-brand-primary/10 blur-2xl" />
      <div className="relative">
        <div className="flex items-center justify-between gap-3">
          <Stars rating={t.rating} />
          <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-brand-primary">
            Verified
          </span>
        </div>

        <p className="mt-4 text-sm leading-relaxed text-slate-700">“{t.quote}”</p>

        <div className="mt-4 flex items-center gap-3">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-brand-surface-soft ring-1 ring-brand-border-subtle">
            <span className="text-xs font-semibold text-brand-primary">
              {t.name.trim().slice(0, 1).toUpperCase()}
            </span>
          </div>
          <div className="min-w-0">
            <p className="truncate text-sm font-semibold text-slate-900">{t.name}</p>
            <p className="truncate text-[11px] font-medium text-slate-500">{t.title}</p>
          </div>
        </div>
      </div>
    </article>
  )
}

function TestimonialStrip({ items, cardWidthPx, gapPx, stripKey }) {
  return (
    <div
      className="flex shrink-0 flex-nowrap"
      style={{ gap: gapPx, paddingRight: gapPx }}
      data-testimonial-strip={stripKey}
    >
      {items.map((item) => (
        <TestimonialCard key={`${stripKey}-${item._marqueeKey}`} item={item} widthPx={cardWidthPx} />
      ))}
    </div>
  )
}

export default function TestimonialSection() {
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
    () => buildSegmentItems(testimonials, effectiveWidth, cardWidthPx, GAP_PX),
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

  const runMarquee = !reducedMotion && segmentItems.length > 0 && containerWidth > 0

  return (
    <Section
      id="testimonials"
      eyebrow="Testimonials"
      title="Yang bikin kamu makin percaya."
      description="Cerita pelanggan kami tentang proses, kenyamanan, dan hasil akhir treatment."
      tone="surface"
    >
      <p className="mb-4 text-[11px] text-slate-500 sm:text-xs">
        {reducedMotion
          ? 'Geser horizontal untuk melihat testimoni lainnya.'
          : 'Testimoni bergulir otomatis — arahkan kursor atau sentuh untuk menjeda.'}
      </p>

      <div className="relative">
        <div className="pointer-events-none absolute inset-y-0 left-0 z-1 w-10 bg-linear-to-r from-white/95 to-transparent" />
        <div className="pointer-events-none absolute inset-y-0 right-0 z-1 w-10 bg-linear-to-l from-white/95 to-transparent" />

        <div
          ref={viewportRef}
          role="region"
          aria-roledescription="carousel"
          aria-label="Testimoni pelanggan"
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
              <TestimonialStrip items={segmentItems} cardWidthPx={cardWidthPx} gapPx={GAP_PX} stripKey="a" />
              <div className="shrink-0" aria-hidden="true">
                <TestimonialStrip items={segmentItems} cardWidthPx={cardWidthPx} gapPx={GAP_PX} stripKey="b" />
              </div>
            </div>
          ) : (
            <div
              className="flex max-w-full gap-6 overflow-x-auto pb-2 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
              tabIndex={0}
            >
              {segmentItems.map((item) => (
                <TestimonialCard key={item._marqueeKey} item={item} widthPx={cardWidthPx} />
              ))}
            </div>
          )}
        </div>
      </div>
    </Section>
  )
}
