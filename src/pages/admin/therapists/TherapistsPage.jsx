import { Link } from 'react-router-dom'
import { useMemo, useState } from 'react'

function normalizeText(value) {
  return String(value || '').toLowerCase().trim()
}

function getTherapistServices(t) {
  const skills = Array.isArray(t?.skills) ? t.skills.filter(Boolean) : []
  if (skills.length) return skills

  if (Array.isArray(t?.specialization)) {
    return t.specialization.filter(Boolean)
  }

  const specialization = t?.specialization
  return specialization ? [specialization] : []
}

export default function TherapistsPage({
  therapists,
  sortedBookings,
  services,
  packages,
}) {
  const [query, setQuery] = useState('')

  const therapistStats = useMemo(() => {
    const listBookings = sortedBookings || []
    const total = listBookings.length
    const completed = listBookings.filter((b) =>
      String(b.status || '').toLowerCase().includes('completed'),
    ).length
    const upcoming = listBookings.filter((b) => {
      const s = String(b.status || '').toLowerCase()
      return s.includes('scheduled') || s.includes('upcoming')
    }).length

    const revenue = listBookings.reduce((sum, b) => {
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

    return {
      totalTherapists: therapists?.length || 0,
      bookingTotal: total,
      bookingCompleted: completed,
      bookingUpcoming: upcoming,
      bookingRevenue: revenue,
    }
  }, [packages, services, sortedBookings, therapists])

  const filteredTherapists = useMemo(() => {
    const q = normalizeText(query)
    if (!q) return therapists || []

    return (therapists || []).filter((t) => {
      const skillsText = Array.isArray(t?.skills) ? t.skills.join(' ') : ''
      const haystack = [t?.name, t?.specialization, t?.experience, skillsText]
        .filter(Boolean)
        .join(' ')
      return normalizeText(haystack).includes(q)
    })
  }, [query, therapists])

  const bookingStatsByTherapistName = useMemo(() => {
    const totalByName = {}
    const completedByName = {}

    for (const b of sortedBookings || []) {
      if (b.itemType !== 'Service' && b.itemType !== 'Package') continue
      const name = String(b.therapist || '')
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
          Therapists Management (Dummy, Read-only)
        </h1>
        <p className="mt-2 text-sm text-slate-600">
          Semua aksi Edit/Delete/Add hanya menampilkan alert MVP.
        </p>
      </div>

      {/* STAT CARDS */}
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        <div className="rounded-3xl border border-brand-border-subtle bg-white p-4 shadow-sm">
          <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-slate-500">
            Total therapists
          </p>
          <p className="mt-2 text-xl font-semibold text-brand-primary">
            {therapistStats.totalTherapists}
          </p>
        </div>

        <div className="rounded-3xl border border-brand-border-subtle bg-white p-4 shadow-sm">
          <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-slate-500">
            Completed bookings
          </p>
          <p className="mt-2 text-xl font-semibold text-brand-primary">
            {therapistStats.bookingCompleted}
          </p>
        </div>

        <div className="rounded-3xl border border-brand-border-subtle bg-white p-4 shadow-sm">
          <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-slate-500">
            Upcoming bookings
          </p>
          <p className="mt-2 text-xl font-semibold text-brand-primary">
            {therapistStats.bookingUpcoming}
          </p>
        </div>

        <div className="rounded-3xl border border-brand-border-subtle bg-white p-4 shadow-sm">
          <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-slate-500">
            Revenue (dummy)
          </p>
          <p className="mt-2 text-lg font-semibold text-brand-primary">
            Rp{' '}
            {therapistStats.bookingRevenue.toLocaleString('id-ID', {
              maximumFractionDigits: 0,
            })}
          </p>
        </div>
      </div>

      <div className="rounded-3xl border border-brand-border-subtle bg-white p-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 className="text-lg font-semibold text-slate-900">Therapists</h2>
          <button
            type="button"
            onClick={() => window.alert('MVP read-only: Add Therapist')}
            className="inline-flex items-center justify-center rounded-full bg-linear-to-r from-brand-primary to-brand-primary-deep px-4 py-2 text-sm font-semibold text-white shadow-[var(--brand-shadow-md)] transition hover:brightness-110"
          >
            + Add Therapist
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
                  placeholder="Cari therapist (nama/specialization/skills/experience...)"
                  className="w-full rounded-xl border border-brand-border-subtle bg-white px-3 py-2 text-sm text-slate-900 outline-none focus:border-brand-primary/50"
                />
              </div>
            </div>

            <div className="sm:min-w-[180px] sm:text-right">
              <p className="text-xs font-semibold text-slate-600">
                Showing {filteredTherapists.length} therapist(s)
              </p>
              <button
                type="button"
                onClick={() => setQuery('')}
                className="mt-2 inline-flex items-center justify-center rounded-xl border border-brand-border bg-white px-4 py-2 text-xs font-semibold text-brand-primary hover:bg-brand-surface-soft"
              >
                Reset
              </button>
            </div>
          </div>
        </div>

        <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {filteredTherapists.length === 0 ? (
            <div className="rounded-3xl border border-brand-border-subtle bg-brand-surface-soft p-6 text-sm text-slate-600">
              Tidak ada therapist yang cocok dengan filter.
            </div>
          ) : (
            filteredTherapists.map((t) => (
              <article
                key={t.id}
                className="flex flex-col overflow-hidden rounded-2xl border border-brand-border-subtle bg-brand-surface-soft"
              >
                <div className="flex h-28 w-full items-center justify-center overflow-hidden bg-white shadow-sm ring-1 ring-brand-border-subtle sm:h-32">
                  <img
                    src={t.avatar}
                    alt={t.name}
                    className="h-full w-full object-cover"
                    loading="lazy"
                  />
                </div>

                <div className="flex flex-1 flex-col gap-2 p-3">
                  <p className="truncate text-sm font-semibold text-slate-900">
                    {t.name}
                  </p>
                  <div>
                    <p className="text-[11px] font-semibold text-slate-500">
                      Services:
                    </p>
                    <div className="mt-1 flex flex-wrap gap-2">
                      {getTherapistServices(t).map((svc) => (
                        <span
                          key={`${t.id}-${svc}`}
                          className="inline-flex items-center rounded-full bg-white/90 px-2 py-0.5 text-[11px] font-semibold text-slate-700 ring-1 ring-brand-border-subtle"
                        >
                          {svc}
                        </span>
                      ))}
                    </div>
                  </div>

                  <p className="mt-0.5 truncate text-[11px] font-semibold text-slate-500">
                    {bookingStatsByTherapistName.totalByName[t.name] || 0}{' '}
                    booking(s)
                    {bookingStatsByTherapistName.completedByName[t.name] ? (
                      <>
                        {' '}
                        • {bookingStatsByTherapistName.completedByName[t.name]} completed
                      </>
                    ) : null}
                  </p>

                  <div className="mt-auto flex items-center justify-end gap-2 pt-2">
                    <button
                      type="button"
                      onClick={() =>
                        window.alert(`MVP read-only: Edit ${t.name}`)
                      }
                      className="rounded-full border border-brand-border bg-white px-2 py-1 text-[11px] font-semibold text-brand-primary hover:bg-white"
                    >
                      Edit
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        window.alert(`MVP read-only: Delete ${t.name}`)
                      }
                      className="rounded-full border border-brand-border bg-white px-2 py-1 text-[11px] font-semibold text-brand-primary hover:bg-white"
                    >
                      Delete
                    </button>
                    <Link
                      to={`/admin/therapists/${t.id}`}
                      className="rounded-full border border-brand-border bg-brand-surface-soft px-2 py-1 text-[11px] font-semibold text-slate-700 hover:bg-white"
                    >
                      Detail
                    </Link>
                  </div>
                </div>
              </article>
            ))
          )}
        </div>
      </div>
    </div>
  )
}

