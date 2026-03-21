import { Link } from 'react-router-dom'

export default function ServicePackageCard({
  name,
  image,
  items = [],
  price,
  duration,
  recommended = false,
  rating,
  bookedThisWeek,
  to = '/booking',
}) {
  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-2xl bg-white/95 shadow-[var(--brand-shadow-sm)] ring-1 ring-brand-border-subtle transition-all duration-300 ease-out hover:-translate-y-1 hover:shadow-lg hover:shadow-[var(--brand-shadow-lg)] hover:ring-brand-ring">
      <div className="relative h-56 w-full overflow-hidden">
        <img
          src={image}
          alt={name}
          className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]"
          loading="lazy"
        />
        <div className="pointer-events-none absolute inset-0 bg-linear-to-t from-slate-950/70 via-slate-950/20 to-transparent" />

        <div className="absolute left-4 top-4 flex flex-wrap gap-2">
          {recommended && (
            <span className="inline-flex items-center rounded-full bg-white/95 px-3 py-1 text-xs font-semibold text-brand-primary shadow-[var(--brand-shadow-sm)]">
              Best Choice
            </span>
          )}
          {duration && (
            <span className="inline-flex items-center rounded-full bg-slate-900/70 px-3 py-1 text-xs font-medium text-slate-50 backdrop-blur">
              {duration}
            </span>
          )}
        </div>
      </div>

      <div className="flex flex-1 flex-col space-y-4 p-5">
        <div className="flex items-start justify-between gap-3">
          <h3 className="text-base font-semibold tracking-tight text-slate-900 sm:text-lg">
            {name}
          </h3>
          {rating && (
            <div className="flex items-center gap-1 text-xs text-amber-500">
              <span>★</span>
              <span className="font-semibold">{rating}</span>
            </div>
          )}
        </div>

        {items.length > 0 && (
          <ul className="space-y-1.5 text-xs text-slate-500 sm:text-sm">
            {items.map((item) => (
              <li key={item} className="flex items-start gap-2">
                <span className="mt-1 inline-block h-1.5 w-1.5 shrink-0 rounded-full bg-brand-gradient-mid" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        )}

        {bookedThisWeek && (
          <p className="text-xs font-medium text-slate-500">
            <span className="text-brand-primary">{bookedThisWeek}</span> orang
            booking minggu ini
          </p>
        )}

        <div className="mt-2 flex items-end justify-between gap-3">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-slate-500">
              Mulai dari
            </p>
            <p className="text-xl font-semibold text-brand-primary sm:text-2xl">
              Rp {price.toLocaleString('id-ID')}
            </p>
          </div>

          <Link
            to={to}
            className="inline-flex items-center justify-center rounded-full bg-linear-to-r from-brand-primary to-brand-primary-deep px-5 py-2 text-xs font-semibold text-white shadow-sm shadow-[var(--brand-shadow-md)] transition-all duration-200 ease-out hover:translate-y-px hover:brightness-110 hover:shadow-md hover:shadow-[var(--brand-shadow-lg)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-ring focus-visible:ring-offset-2 focus-visible:ring-offset-white active:scale-95"
          >
            Book paket
          </Link>
        </div>
      </div>
    </article>
  )
}

