import { useMemo } from 'react'
import { Link } from 'react-router-dom'

function formatRp(n) {
  if (typeof n !== 'number' || Number.isNaN(n)) return String(n || '')
  return `Rp ${n.toLocaleString('id-ID')}`
}

function isCompleted(status) {
  return String(status || '').toLowerCase().includes('completed')
}

function isUpcoming(status) {
  const s = String(status || '').toLowerCase()
  return s.includes('scheduled') || s.includes('upcoming')
}

export default function PackagesDetailPage({ pkg, services, sortedBookings }) {
  const bookingList = useMemo(() => {
    if (!pkg) return []
    return (sortedBookings || []).filter(
      (b) => b.itemType === 'Package' && b.itemName === pkg.name,
    )
  }, [pkg, sortedBookings])

  const bookingStats = useMemo(() => {
    const total = bookingList.length
    const completed = bookingList.filter((b) => isCompleted(b.status)).length
    const upcoming = bookingList.filter((b) => isUpcoming(b.status)).length
    return { total, completed, upcoming }
  }, [bookingList])

  const revenue = useMemo(() => {
    if (!pkg) return 0
    return bookingList.reduce((sum) => sum + Number(pkg.price || 0), 0)
  }, [bookingList, pkg])

  const includedServices = useMemo(() => {
    if (!pkg) return []
    const names = Array.isArray(pkg.items) ? pkg.items : []
    return names.map((name) => {
      const svc = (services || []).find((s) => s.name === name) || null
      return { name, service: svc }
    })
  }, [pkg, services])

  if (!pkg) {
    return (
      <div className="rounded-3xl border border-brand-border-subtle/70 bg-white/70 p-6 backdrop-blur">
        <h1 className="text-2xl font-semibold text-slate-900">
          Paket tidak ditemukan
        </h1>
        <p className="mt-2 text-sm text-slate-600">
          Coba kembali ke halaman Packages.
        </p>
        <Link
          to="/admin/packages"
          className="mt-4 inline-flex items-center justify-center rounded-full border border-brand-border bg-white px-4 py-2 text-sm font-semibold text-brand-primary hover:bg-brand-surface-soft"
        >
          Kembali
        </Link>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      <div className="rounded-3xl border border-brand-border-subtle/70 bg-white/70 p-6 backdrop-blur">
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div className="flex items-center gap-4">
            <div className="relative h-14 w-14 overflow-hidden rounded-2xl bg-white shadow-sm ring-1 ring-brand-border-subtle">
              <img
                src={pkg.image}
                alt={pkg.name}
                className="h-full w-full object-cover"
              />
            </div>
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-slate-500">
                Package Detail
              </p>
              <h1 className="mt-1 text-2xl font-semibold text-slate-900">
                {pkg.name}
              </h1>
              <p className="mt-1 text-sm text-slate-600">
                {pkg.duration} • {formatRp(pkg.price)}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <Link
              to="/admin/packages"
              className="inline-flex items-center justify-center rounded-full border border-brand-border bg-white px-4 py-2 text-sm font-semibold text-slate-700 hover:bg-brand-surface-soft"
            >
              ← Back
            </Link>
            <button
              type="button"
              onClick={() => window.alert(`MVP read-only: Edit ${pkg.name}`)}
              className="inline-flex items-center justify-center rounded-full border border-brand-border bg-white px-4 py-2 text-sm font-semibold text-brand-primary hover:bg-brand-surface-soft"
            >
              Edit
            </button>
            <button
              type="button"
              onClick={() => window.alert(`MVP read-only: Delete ${pkg.name}`)}
              className="inline-flex items-center justify-center rounded-full border border-brand-border bg-white px-4 py-2 text-sm font-semibold text-brand-primary hover:bg-brand-surface-soft"
            >
              Delete
            </button>
          </div>
        </div>
      </div>

      {/* STAT CARDS */}
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        <div className="rounded-3xl border border-brand-border-subtle bg-white p-4 shadow-sm">
          <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-slate-500">
            Bookings total
          </p>
          <p className="mt-2 text-xl font-semibold text-brand-primary">
            {bookingStats.total}
          </p>
        </div>

        <div className="rounded-3xl border border-brand-border-subtle bg-white p-4 shadow-sm">
          <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-slate-500">
            Completed
          </p>
          <p className="mt-2 text-xl font-semibold text-brand-primary">
            {bookingStats.completed}
          </p>
        </div>

        <div className="rounded-3xl border border-brand-border-subtle bg-white p-4 shadow-sm">
          <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-slate-500">
            Upcoming
          </p>
          <p className="mt-2 text-xl font-semibold text-brand-primary">
            {bookingStats.upcoming}
          </p>
        </div>

        <div className="rounded-3xl border border-brand-border-subtle bg-white p-4 shadow-sm">
          <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-slate-500">
            Revenue (dummy)
          </p>
          <p className="mt-2 text-lg font-semibold text-brand-primary">
            {formatRp(revenue)}
          </p>
        </div>
      </div>

      <div className="grid gap-4 lg:grid-cols-2">
        <div className="rounded-3xl border border-brand-border-subtle bg-white p-5">
          <h2 className="text-lg font-semibold text-slate-900">Ringkasan</h2>
          <p className="mt-2 text-sm text-slate-600">{pkg.longDescription}</p>

          <div className="mt-4 flex flex-wrap gap-3">
            <div className="rounded-2xl border border-brand-border-subtle bg-brand-surface-soft px-4 py-2">
              <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-slate-500">
                Included items
              </p>
              <p className="mt-1 text-sm font-semibold text-brand-primary">
                {Array.isArray(pkg.items) ? pkg.items.length : 0}
              </p>
            </div>

            {pkg.recommended && (
              <div className="rounded-2xl border border-brand-border-subtle bg-white px-4 py-2">
                <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-slate-500">
                  Status
                </p>
                <p className="mt-1 text-sm font-semibold text-brand-primary">
                  Best Choice
                </p>
              </div>
            )}
          </div>
        </div>

        <div className="rounded-3xl border border-brand-border-subtle bg-white p-5">
          <h2 className="text-lg font-semibold text-slate-900">Services di dalam paket</h2>
          <p className="mt-1 text-sm text-slate-600">
            Tiap item punya detail service jika tersedia.
          </p>

          <div className="mt-4 space-y-2">
            {(includedServices || []).map((it) => (
              <div
                key={it.name}
                className="flex flex-col gap-1 rounded-2xl border border-brand-border-subtle bg-brand-surface-soft px-4 py-3 sm:flex-row sm:items-center sm:justify-between"
              >
                <div className="min-w-0">
                  <p className="truncate text-sm font-semibold text-slate-900">
                    {it.name}
                  </p>
                  {it.service ? (
                    <p className="text-xs text-slate-600">
                      {it.service.durationMinutes} min • {formatRp(it.service.price)}
                    </p>
                  ) : (
                    <p className="text-xs text-slate-600">No service detail</p>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

