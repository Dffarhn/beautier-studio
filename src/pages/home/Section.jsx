export default function Section({
  id,
  title,
  eyebrow,
  description,
  tone = 'soft',
  children,
}) {
  const toneClass =
    tone === 'surface'
      ? 'bg-white/70'
      : tone === 'rose'
        ? 'bg-[#FDF2F8]'
        : tone === 'muted'
          ? 'bg-slate-50'
          : 'bg-[#FFF7F9]'

  return (
    <section
      id={id}
      className={`scroll-mt-20 border-b border-pink-100/40 ${toneClass} py-16 sm:py-20 lg:py-24`}
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl space-y-3">
          {eyebrow && (
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#BE123C]">
              {eyebrow}
            </p>
          )}
          <h2 className="text-balance text-2xl font-semibold tracking-tight text-slate-900 sm:text-3xl">
            {title}
          </h2>
          {description && (
            <p className="text-sm leading-relaxed text-slate-600 sm:text-base">
              {description}
            </p>
          )}
        </div>
        <div className="mt-8 sm:mt-10">{children}</div>
      </div>
    </section>
  )
}

