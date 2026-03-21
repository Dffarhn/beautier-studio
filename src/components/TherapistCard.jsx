import { Link } from 'react-router-dom'

export default function TherapistCard({
  id,
  name,
  avatar,
  specialization,
  skills = [],
  experience,
  rating = 4.9,
  reviews = 120,
}) {
  const yearsText =
    typeof experience === 'string'
      ? experience.split('pengalaman')[0]?.trim()
      : experience

  const skillsText =
    skills.length > 0 ? skills.join(', ') : specialization

  return (
    <article className="group flex h-full flex-col rounded-2xl border border-slate-100 bg-white p-5 shadow-[var(--brand-shadow-sm)] transition-all duration-300 ease-out hover:border-brand-border hover:shadow-lg hover:shadow-[var(--brand-shadow-lg)]">
      <div className="flex items-center gap-4">
        <div className="relative h-16 w-16 shrink-0 overflow-hidden rounded-full bg-brand-surface-soft ring-2 ring-brand-border-subtle transition-transform duration-300 ease-out group-hover:scale-105 group-hover:ring-brand-border">
          <img
            src={avatar}
            alt={name}
            className="h-full w-full object-cover"
            loading="lazy"
          />
        </div>
        <div className="space-y-1">
          <h3 className="text-sm font-semibold tracking-tight text-slate-900 sm:text-base">
            {name}
          </h3>
          <p className="text-xs font-medium text-brand-primary sm:text-sm">
            {specialization}
          </p>
          <div className="flex flex-wrap items-center gap-2 text-[11px] text-slate-500">
            <span className="flex items-center gap-1">
              <span className="text-amber-400">★</span>
              <span className="font-semibold text-slate-700">{rating}</span>
            </span>
            <span className="h-1 w-1 rounded-full bg-slate-300" />
            <span>{reviews}+ ulasan</span>
          </div>
        </div>
      </div>

      <div className="mt-3 space-y-1.5 text-xs leading-relaxed text-slate-600 sm:text-sm">
        <p>
          <span className="font-semibold text-slate-800">Keahlian:</span>{' '}
          {skillsText}
        </p>
        {yearsText && (
          <p>
            <span className="font-semibold text-slate-800">Pengalaman:</span>{' '}
            {yearsText}
          </p>
        )}
      </div>

      <div className="mt-4 flex items-center justify-between gap-3">
        <span className="inline-flex items-center rounded-full bg-emerald-50 px-3 py-1 text-[11px] font-semibold text-emerald-600">
          <span className="mr-1.5 h-1.5 w-1.5 rounded-full bg-emerald-500" />
          Verified Therapist
        </span>
        {id ? (
          <Link
            to={`/therapists/${id}`}
            className="inline-flex items-center gap-1 text-[11px] font-semibold text-brand-primary underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-ring focus-visible:ring-offset-2 focus-visible:ring-offset-white"
          >
            <span>Lihat profil</span>
            <span>→</span>
          </Link>
        ) : (
          <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-slate-400">
            Lihat profil
            <span>→</span>
          </span>
        )}
      </div>
    </article>
  )
}

