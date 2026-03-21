import { useMemo, useState } from 'react'
import { formatStatusPillClass } from '../utils/adminUtils.js'

export default function BookingsPage({ sortedBookings, safeMember }) {
  const todayKey = useMemo(() => {
    const now = new Date()
    const yyyy = now.getFullYear()
    const mm = String(now.getMonth() + 1).padStart(2, '0')
    const dd = String(now.getDate()).padStart(2, '0')
    return `${yyyy}-${mm}-${dd}`
  }, [])

  const timeToMinutes = (t) => {
    const str = String(t || '')
    const parts = str.split(':')
    if (parts.length < 2) return 0
    const hh = Number(parts[0]) || 0
    const mm = Number(parts[1]) || 0
    return hh * 60 + mm
  }

  const dateKeyToTime = (dateKey) => {
    const s = String(dateKey || '')
    const parts = s.split('-').map((p) => Number(p))
    if (parts.length === 3 && parts.every((n) => Number.isFinite(n))) {
      const [y, m, d] = parts
      return new Date(y, m - 1, d).getTime()
    }
    return new Date(s).getTime()
  }

  const [query, setQuery] = useState('')
  const [status, setStatus] = useState('all') // all | completed | scheduled
  const [type, setType] = useState('all') // all | Service | Package
  const [dayFilter, setDayFilter] = useState('today') // today | all

  const dayBookings = useMemo(() => {
    const base =
      dayFilter === 'today'
        ? sortedBookings.filter((b) => String(b.date) === String(todayKey))
        : sortedBookings

    // Sort by date desc, then time asc (so "today" reads from earliest).
    return [...base].sort((a, b) => {
      const da = dateKeyToTime(a?.date)
      const db = dateKeyToTime(b?.date)
      if (da !== db) return db - da
      return timeToMinutes(a?.time) - timeToMinutes(b?.time)
    })
  }, [dayFilter, sortedBookings, todayKey])

  const dayTimeRange = useMemo(() => {
    if (!dayBookings.length) return null
    const times = dayBookings
      .map((b) => timeToMinutes(b?.time))
      .filter((n) => Number.isFinite(n))
    if (!times.length) return null

    const min = Math.min(...times)
    const max = Math.max(...times)
    const toHHMM = (minutes) => {
      const hh = Math.floor(minutes / 60)
      const mm = minutes % 60
      return `${String(hh).padStart(2, '0')}:${String(mm).padStart(2, '0')}`
    }

    return { min: toHHMM(min), max: toHHMM(max) }
  }, [dayBookings])

  const dayStats = useMemo(() => {
    const total = dayBookings.length
    const completed = dayBookings.filter((b) => {
      const s = String(b.status || '').toLowerCase()
      return s.includes('completed')
    }).length
    const scheduled = dayBookings.filter((b) => {
      const s = String(b.status || '').toLowerCase()
      return s.includes('scheduled') || s.includes('upcoming')
    }).length

    return { total, completed, scheduled }
  }, [dayBookings])

  const filteredBookings = useMemo(() => {
    const q = query.trim().toLowerCase()
    const matchesQuery = (b) => {
      if (!q) return true
      const haystack = [
        b.date,
        b.time,
        b.itemType,
        b.itemName,
        b.therapist,
        b.branch,
        b.status,
        safeMember?.name,
      ]
        .filter(Boolean)
        .join(' ')
        .toLowerCase()
      return haystack.includes(q)
    }

    const matchesStatus = (b) => {
      if (status === 'all') return true
      const s = String(b.status || '').toLowerCase()
      if (status === 'completed') return s.includes('completed')
      if (status === 'scheduled') return s.includes('scheduled') || s.includes('upcoming')
      return true
    }

    const matchesType = (b) => {
      if (type === 'all') return true
      return String(b.itemType || '').toLowerCase() === String(type).toLowerCase()
    }

    return dayBookings.filter(
      (b) => matchesQuery(b) && matchesStatus(b) && matchesType(b),
    )
  }, [dayBookings, query, safeMember?.name, status, type])

  return (
    <div className="space-y-6">
      <div className="rounded-3xl border border-brand-border-subtle/70 bg-white/70 p-6 backdrop-blur">
        <h1 className="text-2xl font-semibold text-slate-900">
          Bookings Inbox (Dummy)
        </h1>
        <p className="mt-2 text-sm text-slate-600">
          Lihat booking masuk dari `dummyMemberBookings` (read-only).
        </p>
      </div>

      <div className="rounded-3xl border border-brand-border-subtle bg-white p-5">
        <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-slate-500">
              Booking period
            </p>
            <p className="mt-1 text-sm font-semibold text-slate-900">
              {dayFilter === 'today' ? `Today (${todayKey})` : 'All days'}
            </p>
            {dayFilter === 'today' && dayTimeRange && (
              <p className="mt-1 text-xs font-semibold text-slate-600">
                Jam: {dayTimeRange.min} - {dayTimeRange.max}
              </p>
            )}
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => setDayFilter('today')}
              className={`rounded-full border px-4 py-2 text-sm font-semibold transition ${
                dayFilter === 'today'
                  ? 'border-transparent bg-linear-to-r from-brand-primary to-brand-primary-deep text-white shadow-[var(--brand-shadow-md)]'
                  : 'border-brand-border bg-white/70 text-slate-700 hover:bg-brand-surface-soft'
              }`}
              aria-pressed={dayFilter === 'today'}
            >
              Hari ini
            </button>

            <button
              type="button"
              onClick={() => setDayFilter('all')}
              className={`rounded-full border px-4 py-2 text-sm font-semibold transition ${
                dayFilter === 'all'
                  ? 'border-transparent bg-linear-to-r from-brand-primary to-brand-primary-deep text-white shadow-[var(--brand-shadow-md)]'
                  : 'border-brand-border bg-white/70 text-slate-700 hover:bg-brand-surface-soft'
              }`}
              aria-pressed={dayFilter === 'all'}
            >
              Semua
            </button>
          </div>
        </div>

        <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3">
          <div className="rounded-2xl border border-brand-border-subtle bg-brand-surface-soft p-4">
            <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-slate-500">
              Total
            </p>
            <p className="mt-2 text-xl font-semibold text-brand-primary">{dayStats.total}</p>
          </div>
          <div className="rounded-2xl border border-emerald-100 bg-emerald-50 p-4">
            <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-emerald-700">
              Completed
            </p>
            <p className="mt-2 text-xl font-semibold text-emerald-700">
              {dayStats.completed}
            </p>
          </div>
          <div className="rounded-2xl border border-brand-border bg-brand-surface-soft p-4">
            <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-brand-primary">
              Scheduled
            </p>
            <p className="mt-2 text-xl font-semibold text-brand-primary">
              {dayStats.scheduled}
            </p>
          </div>
        </div>
      </div>

      <div className="rounded-3xl border border-brand-border-subtle bg-white p-4 shadow-sm">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex-1">
            <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-slate-500">
              Filter
            </p>
            <div className="mt-2 flex flex-col gap-2 sm:flex-row sm:items-center">
              <input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Cari: nama service/therapist/branch/status..."
                className="w-full rounded-xl border border-brand-border-subtle bg-brand-surface-soft px-3 py-2 text-sm text-slate-900 outline-none focus:border-brand-primary/50"
              />

              <select
                value={status}
                onChange={(e) => setStatus(e.target.value)}
                className="w-full sm:w-44 rounded-xl border border-brand-border-subtle bg-brand-surface-soft px-3 py-2 text-sm text-slate-900 outline-none focus:border-brand-primary/50"
              >
                <option value="all">All status</option>
                <option value="completed">Completed</option>
                <option value="scheduled">Scheduled</option>
              </select>

              <select
                value={type}
                onChange={(e) => setType(e.target.value)}
                className="w-full sm:w-44 rounded-xl border border-brand-border-subtle bg-brand-surface-soft px-3 py-2 text-sm text-slate-900 outline-none focus:border-brand-primary/50"
              >
                <option value="all">All type</option>
                <option value="Service">Service</option>
                <option value="Package">Package</option>
              </select>
            </div>
          </div>

          <div className="sm:min-w-[180px] sm:text-right">
            <p className="text-xs font-semibold text-slate-600">
              Showing {filteredBookings.length} booking(s) ({dayFilter === 'today' ? 'today' : 'all'})
            </p>
            <button
              type="button"
              onClick={() => {
                setQuery('')
                setStatus('all')
                setType('all')
              }}
              className="mt-2 inline-flex items-center justify-center rounded-xl border border-brand-border bg-white px-4 py-2 text-xs font-semibold text-brand-primary hover:bg-brand-surface-soft"
            >
              Reset
            </button>
          </div>
        </div>
      </div>

      <div className="space-y-4">
        {filteredBookings.length === 0 ? (
          <div className="rounded-3xl border border-brand-border-subtle bg-white p-6 text-sm text-slate-600">
            Belum ada booking masuk dummy. Login member dulu lewat
            `Masuk Member (Dummy)`.
          </div>
        ) : (
          <div className="space-y-3">
            {filteredBookings.map((b) => (
              <article
                key={b.id}
                className="rounded-3xl border border-brand-border-subtle bg-white p-6"
              >
                <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                  <div className="min-w-0 space-y-1">
                    <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-slate-500">
                      {b.date}
                    </p>
                    <p className="break-words text-sm font-semibold text-slate-900">
                      {b.itemType}: {b.itemName}
                    </p>
                    <p className="text-xs text-slate-600">
                      Member: {safeMember.name} • {b.branch}
                    </p>
                  </div>

                  <div className="flex min-w-0 flex-wrap items-center gap-2 sm:justify-end">
                    <span
                      className={`inline-flex items-center rounded-full border px-3 py-1 text-xs font-semibold ${formatStatusPillClass(
                        b.status,
                      )}`}
                    >
                      {b.status}
                    </span>

                    <button
                      type="button"
                      onClick={() => window.alert('MVP read-only: mark completed')}
                      className="rounded-full border border-brand-border bg-white px-3 py-1 text-xs font-semibold text-brand-primary hover:bg-brand-surface-soft"
                    >
                      Mark Completed
                    </button>

                    <button
                      type="button"
                      onClick={() => window.alert('MVP read-only: cancel booking')}
                      className="rounded-full border border-brand-border bg-white px-3 py-1 text-xs font-semibold text-brand-primary hover:bg-brand-surface-soft"
                    >
                      Cancel
                    </button>

                    <button
                      type="button"
                      onClick={() => window.alert('MVP read-only: booking detail modal')}
                      className="rounded-full border border-brand-border bg-brand-surface-soft px-3 py-1 text-xs font-semibold text-slate-700 hover:bg-white"
                    >
                      View detail
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}

