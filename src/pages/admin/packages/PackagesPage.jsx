import { Link } from 'react-router-dom'
import { useMemo, useState } from 'react'

function formatRp(n) {
  if (typeof n !== 'number') return String(n || '')
  return `Rp ${n.toLocaleString('id-ID')}`
}

export default function PackagesPage({ packages, sortedBookings }) {
  const [query, setQuery] = useState('')
  const [recommendedOnly, setRecommendedOnly] = useState(false)
  const [durationFilter, setDurationFilter] = useState('all') // all | 2jam | 3jam

  const packageStats = useMemo(() => {
    const list = packages || []
    const totalPackages = list.length
    const recommendedCount = list.filter((p) => Boolean(p.recommended)).length
    const prices = list.map((p) => Number(p.price) || 0)
    const minPrice = prices.length ? Math.min(...prices) : 0
    const maxPrice = prices.length ? Math.max(...prices) : 0
    const avgDuration = totalPackages
      ? Math.round(
          list.reduce((sum, p) => sum + (Number(p.durationMinutes) || 0), 0) /
            totalPackages,
        )
      : 0

    const bookingList = (sortedBookings || []).filter(
      (b) => b.itemType === 'Package',
    )
    const completed = bookingList.filter((b) =>
      String(b.status || '').toLowerCase().includes('completed'),
    ).length
    const upcoming = bookingList.filter((b) => {
      const s = String(b.status || '').toLowerCase()
      return s.includes('scheduled') || s.includes('upcoming')
    }).length
    const revenue = bookingList.reduce((sum, b) => {
      const match = list.find(
        (p) => p.name.toLowerCase() === String(b.itemName).toLowerCase(),
      )
      return sum + (match?.price ? match.price : 0)
    }, 0)

    return {
      totalPackages,
      recommendedCount,
      minPrice,
      maxPrice,
      avgDuration,
      bookingCompleted: completed,
      bookingUpcoming: upcoming,
      bookingRevenue: revenue,
      bookingTotal: bookingList.length,
    }
  }, [packages, sortedBookings])

  const filteredPackages = useMemo(() => {
    const q = query.trim().toLowerCase()
    return (packages || []).filter((pkg) => {
      const matchesQuery = !q
        ? true
        : [pkg.name, pkg.longDescription, pkg.duration, pkg.items?.length]
            .filter(Boolean)
            .join(' ')
            .toLowerCase()
            .includes(q)

      const matchesRecommended = recommendedOnly
        ? Boolean(pkg.recommended)
        : true

      const matchesDuration =
        durationFilter === 'all'
          ? true
          : String(pkg.duration).includes(
              durationFilter === '2jam' ? '2' : '3',
            )

      return matchesQuery && matchesRecommended && matchesDuration
    })
  }, [durationFilter, packages, query, recommendedOnly])

  const bookingStatsByPackageName = useMemo(() => {
    const totalByName = {}
    const completedByName = {}

    for (const b of sortedBookings || []) {
      if (b.itemType !== 'Package') continue
      const name = String(b.itemName || '')
      if (!name) continue

      totalByName[name] = (totalByName[name] || 0) + 1

      const s = String(b.status || '').toLowerCase()
      if (s.includes('completed')) {
        completedByName[name] = (completedByName[name] || 0) + 1
      }
    }

    return { totalByName, completedByName }
  }, [sortedBookings])

  return (
    <div className="space-y-6">
      <div className="rounded-3xl border border-brand-border-subtle/70 bg-white/70 p-6 backdrop-blur">
        <h1 className="text-2xl font-semibold text-slate-900">
          Packages Management (Dummy, Read-only)
        </h1>
        <p className="mt-2 text-sm text-slate-600">
          Semua aksi Edit/Delete/Add hanya menampilkan alert MVP.
        </p>
      </div>

      {/* STAT CARDS */}
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        <div className="rounded-3xl border border-brand-border-subtle bg-white p-4 shadow-sm">
          <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-slate-500">
            Total packages
          </p>
          <p className="mt-2 text-xl font-semibold text-brand-primary">
            {packageStats.totalPackages}
          </p>
        </div>

        <div className="rounded-3xl border border-brand-border-subtle bg-white p-4 shadow-sm">
          <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-slate-500">
            Best choice
          </p>
          <p className="mt-2 text-xl font-semibold text-brand-primary">
            {packageStats.recommendedCount}
          </p>
        </div>

        <div className="rounded-3xl border border-brand-border-subtle bg-white p-4 shadow-sm">
          <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-slate-500">
            Booking completed
          </p>
          <p className="mt-2 text-xl font-semibold text-brand-primary">
            {packageStats.bookingCompleted}
          </p>
        </div>

        <div className="rounded-3xl border border-brand-border-subtle bg-white p-4 shadow-sm">
          <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-slate-500">
            Revenue (dummy)
          </p>
          <p className="mt-2 text-lg font-semibold text-brand-primary">
            {formatRp(packageStats.bookingRevenue)}
          </p>
        </div>
      </div>

      <div className="rounded-3xl border border-brand-border-subtle bg-white p-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 className="text-lg font-semibold text-slate-900">Packages</h2>
          <button
            type="button"
            onClick={() => window.alert('MVP read-only: Add Package')}
            className="inline-flex items-center justify-center rounded-full bg-linear-to-r from-brand-primary to-brand-primary-deep px-4 py-2 text-sm font-semibold text-white shadow-[var(--brand-shadow-md)] transition hover:brightness-110"
          >
            + Add Package
          </button>
        </div>

        <div className="mt-5 rounded-3xl border border-brand-border-subtle bg-brand-surface-soft p-4">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex-1">
              <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-slate-500">
                Filter
              </p>
              <div className="mt-2 flex flex-col gap-2 sm:flex-row sm:items-center">
                <input
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Cari package (name/desc...)"
                  className="w-full rounded-xl border border-brand-border-subtle bg-white px-3 py-2 text-sm text-slate-900 outline-none focus:border-brand-primary/50"
                />

                <select
                  value={durationFilter}
                  onChange={(e) => setDurationFilter(e.target.value)}
                  className="w-full sm:w-44 rounded-xl border border-brand-border-subtle bg-white px-3 py-2 text-sm text-slate-900 outline-none focus:border-brand-primary/50"
                >
                  <option value="all">All duration</option>
                  <option value="2jam">2 jam</option>
                  <option value="3jam">3 jam</option>
                </select>

                <label className="flex items-center gap-2 rounded-xl border border-brand-border-subtle bg-white px-3 py-2 text-sm text-slate-900">
                  <input
                    type="checkbox"
                    checked={recommendedOnly}
                    onChange={(e) => setRecommendedOnly(e.target.checked)}
                  />
                  Best Choice only
                </label>
              </div>
            </div>

            <div className="sm:min-w-[180px] sm:text-right">
              <p className="text-xs font-semibold text-slate-600">
                Showing {filteredPackages.length} package(s)
              </p>
              <button
                type="button"
                onClick={() => {
                  setQuery('')
                  setRecommendedOnly(false)
                  setDurationFilter('all')
                }}
                className="mt-2 inline-flex items-center justify-center rounded-xl border border-brand-border bg-white px-4 py-2 text-xs font-semibold text-brand-primary hover:bg-brand-surface-soft"
              >
                Reset
              </button>
            </div>
          </div>
        </div>

        <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {filteredPackages.map((pkg) => (
            <article
              key={pkg.id}
              className="flex flex-col overflow-hidden rounded-2xl border border-brand-border-subtle bg-brand-surface-soft"
            >
              <div className="flex h-28 w-full items-center justify-center overflow-hidden bg-white shadow-sm ring-1 ring-brand-border-subtle sm:h-32">
                <img
                  src={pkg.image}
                  alt={pkg.name}
                  className="h-full w-full object-cover"
                  loading="lazy"
                />
              </div>

              <div className="flex flex-1 flex-col gap-2 p-3">
                <div className="flex items-center gap-2">
                  <p className="min-w-0 truncate text-sm font-semibold text-slate-900">
                    {pkg.name}
                  </p>
                  {pkg.recommended ? (
                    <span className="inline-flex items-center rounded-full bg-white/90 px-2 py-0.5 text-[11px] font-semibold text-brand-primary ring-1 ring-brand-border-subtle">
                      Best Choice
                    </span>
                  ) : null}
                </div>

                <p className="truncate text-[11px] text-slate-600">
                  {pkg.duration} • {formatRp(pkg.price)}
                </p>

                <div className="mt-0.5">
                  <p className="text-[11px] font-semibold text-slate-500">
                    Services:
                  </p>
                  <div className="mt-1 flex flex-wrap gap-2">
                    {(pkg.items || []).map((item) => (
                      <span
                        key={`${pkg.id}-${item}`}
                        className="inline-flex items-center rounded-full bg-white/90 px-2 py-0.5 text-[11px] font-semibold text-slate-700 ring-1 ring-brand-border-subtle"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </div>

                <p className="truncate text-[11px] font-semibold text-slate-500">
                  {bookingStatsByPackageName.totalByName[pkg.name] || 0}{' '}
                  booking(s)
                  {bookingStatsByPackageName.completedByName[pkg.name] ? (
                    <>
                      {' '}
                      • {bookingStatsByPackageName.completedByName[pkg.name]} completed
                    </>
                  ) : null}
                </p>

                <div className="mt-auto flex items-center justify-end gap-2 pt-2">
                  <button
                    type="button"
                    onClick={() => window.alert(`MVP read-only: Edit ${pkg.name}`)}
                    className="rounded-full border border-brand-border bg-white px-2 py-1 text-[11px] font-semibold text-brand-primary hover:bg-white"
                  >
                    Edit
                  </button>
                  <button
                    type="button"
                    onClick={() => window.alert(`MVP read-only: Delete ${pkg.name}`)}
                    className="rounded-full border border-brand-border bg-white px-2 py-1 text-[11px] font-semibold text-brand-primary hover:bg-white"
                  >
                    Delete
                  </button>
                  <Link
                    to={`/admin/packages/${pkg.id}`}
                    className="rounded-full border border-brand-border bg-brand-surface-soft px-2 py-1 text-[11px] font-semibold text-slate-700 hover:bg-white"
                  >
                    Detail
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </div>
  )
}

