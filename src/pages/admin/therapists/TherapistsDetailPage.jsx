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

export default function TherapistsDetailPage({
  therapist,
  services,
  packages,
  sortedBookings,
}) {
  const bookingList = useMemo(() => {
    if (!therapist) return []
    return (sortedBookings || []).filter((b) => b.therapist === therapist.name)
  }, [therapist, sortedBookings])

  const bookingStats = useMemo(() => {
    const total = bookingList.length
    const completed = bookingList.filter((b) => isCompleted(b.status)).length
    const upcoming = bookingList.filter((b) => isUpcoming(b.status)).length
    return { total, completed, upcoming }
  }, [bookingList])

  const revenue = useMemo(() => {
    if (!therapist) return 0
    return bookingList.reduce((sum, b) => {
      if (b.itemType === 'Service') {
        const svc = (services || []).find(
          (s) => s.name.toLowerCase() === String(b.itemName).toLowerCase(),
        )
        return sum + (svc?.price ? svc.price : 0)
      }
      if (b.itemType === 'Package') {
        const pkg = (packages || []).find(
          (p) => p.name.toLowerCase() === String(b.itemName).toLowerCase(),
        )
        return sum + (pkg?.price ? pkg.price : 0)
      }
      return sum
    }, 0)
  }, [bookingList, packages, services, therapist])

  const recentBookings = useMemo(() => {
    return [...bookingList].slice(0, 6)
  }, [bookingList])

  if (!therapist) {
    return (
      <div className="rounded-3xl border border-brand-border-subtle/70 bg-white/70 p-6 backdrop-blur">
        <h1 className="text-2xl font-semibold text-slate-900">
          Therapist tidak ditemukan
        </h1>
        <p className="mt-2 text-sm text-slate-600">Coba kembali.</p>
        <Link
          to="/admin/therapists"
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
                src={therapist.avatar}
                alt={therapist.name}
                className="h-full w-full object-cover"
              />
            </div>
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-slate-500">
                Therapist Detail
              </p>
              <h1 className="mt-1 text-2xl font-semibold text-slate-900">
                {therapist.name}
              </h1>
              <p className="mt-1 text-sm text-slate-600">
                {therapist.specialization}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <Link
              to="/admin/therapists"
              className="inline-flex items-center justify-center rounded-full border border-brand-border bg-white px-4 py-2 text-sm font-semibold text-slate-700 hover:bg-brand-surface-soft"
            >
              ← Back
            </Link>
            <button
              type="button"
              onClick={() => window.alert(`MVP read-only: Edit ${therapist.name}`)}
              className="inline-flex items-center justify-center rounded-full border border-brand-border bg-white px-4 py-2 text-sm font-semibold text-brand-primary hover:bg-brand-surface-soft"
            >
              Edit
            </button>
            <button
              type="button"
              onClick={() => window.alert(`MVP read-only: Delete ${therapist.name}`)}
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
          <h2 className="text-lg font-semibold text-slate-900">Experience</h2>
          <p className="mt-2 text-sm text-slate-600">{therapist.experience}</p>

          <div className="mt-4">
            <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-slate-500">
              Skills
            </p>
            <div className="mt-2 flex flex-wrap gap-2">
              {(therapist.skills || []).length === 0 ? (
                <span className="rounded-full border border-brand-border-subtle bg-brand-surface-soft px-3 py-1 text-xs text-slate-600">
                  -
                </span>
              ) : (
                therapist.skills.map((s) => (
                  <span
                    key={s}
                    className="inline-flex items-center rounded-full border border-brand-border bg-white px-3 py-1 text-xs font-semibold text-brand-primary"
                  >
                    {s}
                  </span>
                ))
              )}
            </div>
          </div>
        </div>

        <div className="rounded-3xl border border-brand-border-subtle bg-white p-5">
          <h2 className="text-lg font-semibold text-slate-900">Recent bookings</h2>
          <p className="mt-1 text-sm text-slate-600">
            Dummy from `dummyMemberBookings`.
          </p>

          {recentBookings.length === 0 ? (
            <div className="mt-4 rounded-2xl border border-brand-border-subtle bg-brand-surface-soft p-4 text-sm text-slate-600">
              Belum ada booking.
            </div>
          ) : (
            <div className="mt-4 space-y-3">
              {recentBookings.map((b) => (
                <div
                  key={b.id}
                  className="flex flex-col gap-1 rounded-2xl border border-brand-border-subtle bg-brand-surface-soft p-4 sm:flex-row sm:items-start sm:justify-between"
                >
                  <div className="min-w-0">
                    <p className="text-xs font-semibold uppercase tracking-[0.16em] text-slate-500">
                      {b.date} • {b.time}
                    </p>
                    <p className="mt-1 text-sm font-semibold text-slate-900">
                      {b.itemType}: {b.itemName}
                    </p>
                    <p className="mt-1 text-xs text-slate-600">{b.branch}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-xs font-semibold text-brand-primary">
                      {b.status}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

