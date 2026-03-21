import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { formatStatusPillClass } from '../utils/adminUtils.js'

function formatRp(n) {
  if (typeof n !== 'number' || Number.isNaN(n)) return String(n || '')
  return `Rp ${n.toLocaleString('id-ID')}`
}

export default function ServicesDetailPage({ service, packages, sortedBookings }) {
  const [statusFilter, setStatusFilter] = useState('all') // all | completed | scheduled

  const relatedPackages = useMemo(() => {
    if (!service) return []
    return (packages || []).filter((p) => {
      const items = Array.isArray(p?.items) ? p.items : []
      return items.some((it) => it === service.name)
    })
  }, [packages, service])

  const bookingStats = useMemo(() => {
    if (!service) return { total: 0, completed: 0, upcoming: 0 }
    const list = (sortedBookings || []).filter(
      (b) => b.itemType === 'Service' && b.itemName === service.name,
    )

    const completed = list.filter((b) =>
      String(b.status || '').toLowerCase().includes('completed'),
    ).length
    const upcoming = list.filter((b) => {
      const s = String(b.status || '').toLowerCase()
      return s.includes('scheduled') || s.includes('upcoming')
    }).length

    return { total: list.length, completed, upcoming }
  }, [service, sortedBookings])

  const bookingRevenue = useMemo(() => {
    if (!service) return 0
    const list = (sortedBookings || []).filter(
      (b) => b.itemType === 'Service' && b.itemName === service.name,
    )
    return list.reduce((sum) => sum + service.price, 0)
  }, [service, sortedBookings])

  const bookingList = useMemo(() => {
    if (!service) return []
    return (sortedBookings || []).filter(
      (b) => b.itemType === 'Service' && b.itemName === service.name,
    )
  }, [service, sortedBookings])

  const bookingListFiltered = useMemo(() => {
    if (statusFilter === 'all') return bookingList

    return bookingList.filter((b) => {
      const s = String(b.status || '').toLowerCase()
      if (statusFilter === 'completed') return s.includes('completed')
      if (statusFilter === 'scheduled')
        return s.includes('scheduled') || s.includes('upcoming')
      return true
    })
  }, [bookingList, statusFilter])

  if (!service) {
    return (
      <div className="rounded-3xl border border-brand-border-subtle/70 bg-white/70 p-6 backdrop-blur">
        <h1 className="text-2xl font-semibold text-slate-900">
          Service tidak ditemukan
        </h1>
        <p className="mt-2 text-sm text-slate-600">
          Coba kembali ke halaman Services.
        </p>
        <Link
          to="/admin/services"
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
                src={service.image}
                alt={service.name}
                className="h-full w-full object-cover"
              />
            </div>
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-slate-500">
                Service Detail
              </p>
              <h1 className="mt-1 text-2xl font-semibold text-slate-900">
                {service.name}
              </h1>
              <p className="mt-1 text-sm text-slate-600">
                {service.durationMinutes} min • {formatRp(service.price)}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <Link
              to="/admin/services"
              className="inline-flex items-center justify-center rounded-full border border-brand-border bg-white px-4 py-2 text-sm font-semibold text-slate-700 hover:bg-brand-surface-soft"
            >
              ← Back
            </Link>
            <button
              type="button"
              onClick={() => window.alert(`MVP read-only: Edit ${service.name}`)}
              className="inline-flex items-center justify-center rounded-full border border-brand-border bg-white px-4 py-2 text-sm font-semibold text-brand-primary hover:bg-brand-surface-soft"
            >
              Edit
            </button>
            <button
              type="button"
              onClick={() => window.alert(`MVP read-only: Delete ${service.name}`)}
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
            {formatRp(bookingRevenue)}
          </p>
        </div>
      </div>

      {/* BOOKINGS LIST */}
      <div className="rounded-3xl border border-brand-border-subtle bg-white p-5">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h2 className="text-lg font-semibold text-slate-900">Bookings</h2>
            <p className="mt-1 text-sm text-slate-600">
              Dummy list from `dummyMemberBookings`.
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            {[
              { id: 'all', label: 'All' },
              { id: 'completed', label: 'Completed' },
              { id: 'scheduled', label: 'Scheduled' },
            ].map((x) => {
              const active = x.id === statusFilter
              return (
                <button
                  key={x.id}
                  type="button"
                  onClick={() => setStatusFilter(x.id)}
                  className={`rounded-full px-4 py-2 text-sm font-semibold transition ${
                    active
                      ? 'bg-linear-to-r from-brand-primary to-brand-primary-deep text-white shadow-[var(--brand-shadow-md)]'
                      : 'border border-brand-border bg-white/70 text-slate-700 hover:bg-white'
                  }`}
                  aria-pressed={active}
                >
                  {x.label}
                </button>
              )
            })}
          </div>
        </div>

        <div className="mt-4 space-y-3">
          {bookingListFiltered.length === 0 ? (
            <div className="rounded-2xl border border-brand-border-subtle bg-brand-surface-soft p-4 text-sm text-slate-600">
              Belum ada booking untuk filter ini.
            </div>
          ) : (
            bookingListFiltered.map((b) => (
              <article
                key={b.id}
                className="flex flex-col gap-3 rounded-2xl border border-brand-border-subtle bg-white p-4 sm:flex-row sm:items-center sm:justify-between"
              >
                <div className="min-w-0">
                  <p className="text-xs font-semibold uppercase tracking-[0.16em] text-slate-500">
                    {b.date} • {b.time}
                  </p>
                  <p className="mt-1 text-sm font-semibold text-slate-900">
                    {b.itemType}: {b.itemName}
                  </p>
                  <p className="mt-1 text-xs text-slate-600">
                    {b.therapist} • {b.branch}
                  </p>
                </div>

                <div className="flex items-center gap-3">
                  <span
                    className={`inline-flex items-center rounded-full border px-3 py-1 text-xs font-semibold ${formatStatusPillClass(
                      b.status,
                    )}`}
                  >
                    {b.status}
                  </span>
                  <button
                    type="button"
                    onClick={() => window.alert('MVP read-only: Booking detail')}
                    className="rounded-full border border-brand-border bg-brand-surface-soft px-3 py-1 text-xs font-semibold text-slate-700 hover:bg-white"
                  >
                    View
                  </button>
                </div>
              </article>
            ))
          )}
        </div>
      </div>

      <div className="grid gap-4 lg:grid-cols-2">
        <div className="rounded-3xl border border-brand-border-subtle bg-white p-5">
          <h2 className="text-lg font-semibold text-slate-900">Ringkasan</h2>
          <p className="mt-2 text-sm text-slate-600">{service.description}</p>

          <div className="mt-4 flex flex-wrap gap-3">
            <div className="rounded-2xl border border-brand-border-subtle bg-brand-surface-soft px-4 py-2">
              <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-slate-500">
                Duration
              </p>
              <p className="mt-1 text-sm font-semibold text-brand-primary">
                {service.durationMinutes} min
              </p>
            </div>

            <div className="rounded-2xl border border-brand-border-subtle bg-brand-surface-soft px-4 py-2">
              <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-slate-500">
                Price
              </p>
              <p className="mt-1 text-sm font-semibold text-brand-primary">
                {formatRp(service.price)}
              </p>
            </div>
          </div>
        </div>

        <div className="rounded-3xl border border-brand-border-subtle bg-white p-5">
          <h2 className="text-lg font-semibold text-slate-900">Detail</h2>
          <p className="mt-2 text-sm text-slate-600">{service.longDescription}</p>
        </div>
      </div>

      <div className="rounded-3xl border border-brand-border-subtle bg-white p-5">
        <h2 className="text-lg font-semibold text-slate-900">Used in Packages</h2>
        <p className="mt-1 text-sm text-slate-600">
          Paket yang itemnya termasuk service ini.
        </p>

        {relatedPackages.length === 0 ? (
          <div className="mt-4 rounded-2xl border border-brand-border-subtle bg-brand-surface-soft p-4 text-sm text-slate-600">
            Tidak ada package yang menggunakan service ini.
          </div>
        ) : (
          <div className="mt-4 flex flex-wrap gap-2">
            {relatedPackages.map((p) => (
              <span
                key={p.id}
                className="inline-flex items-center rounded-full border border-brand-border bg-white px-3 py-1 text-xs font-semibold text-brand-primary"
              >
                {p.name}
              </span>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}

