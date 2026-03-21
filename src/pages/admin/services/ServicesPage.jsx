import { Link } from 'react-router-dom'
import { useMemo, useState } from 'react'

function formatRp(n) {
  if (typeof n !== 'number') return String(n || '')
  return `Rp ${n.toLocaleString('id-ID')}`
}

export default function ServicesPage({ services, sortedBookings }) {
  const [query, setQuery] = useState('')
  // priceCap: null => all, otherwise max price
  const [priceCap, setPriceCap] = useState(null)

  const serviceStats = useMemo(() => {
    const list = services || []
    const totalServices = list.length
    const totalPrice = list.reduce((sum, s) => sum + (Number(s.price) || 0), 0)
    const totalDuration = list.reduce(
      (sum, s) => sum + (Number(s.durationMinutes) || 0),
      0,
    )
    const avgPrice = totalServices > 0 ? totalPrice / totalServices : 0
    const avgDuration = totalServices > 0 ? totalDuration / totalServices : 0

    const prices = list.map((s) => Number(s.price) || 0)
    const minPrice = prices.length ? Math.min(...prices) : 0
    const maxPrice = prices.length ? Math.max(...prices) : 0

    return {
      totalServices,
      totalPrice,
      avgPrice,
      avgDuration,
      minPrice,
      maxPrice,
    }
  }, [services])

  const bookingStatsByServiceName = useMemo(() => {
    const totalByName = {}
    const completedByName = {}
    const scheduledByName = {}

    for (const b of sortedBookings || []) {
      if (b.itemType !== 'Service') continue
      const name = String(b.itemName || '')
      if (!name) continue

      totalByName[name] = (totalByName[name] || 0) + 1

      const s = String(b.status || '').toLowerCase()
      if (s.includes('completed')) {
        completedByName[name] = (completedByName[name] || 0) + 1
      }
      if (s.includes('scheduled') || s.includes('upcoming')) {
        scheduledByName[name] = (scheduledByName[name] || 0) + 1
      }
    }

    return { totalByName, completedByName, scheduledByName }
  }, [sortedBookings])

  const priceOptions = useMemo(() => {
    const caps = [280000, 300000, 350000, 450000]
    // Only keep caps that exist in dummy services (keeps dropdown clean)
    const servicePrices = new Set((services || []).map((s) => s.price))
    return caps.filter((c) => {
      // Keep the cap if there is at least one service at/below it
      let ok = false
      for (const p of servicePrices) {
        if (p <= c) {
          ok = true
          break
        }
      }
      return ok
    })
  }, [services])

  const filteredServices = useMemo(() => {
    const q = query.trim().toLowerCase()
    return (services || []).filter((svc) => {
      const matchesQuery = !q
        ? true
        : [
            svc.name,
            svc.description,
            svc.longDescription,
            String(svc.durationMinutes),
            String(svc.price),
          ]
            .filter(Boolean)
            .join(' ')
            .toLowerCase()
            .includes(q)

      const matchesPrice = priceCap == null ? true : svc.price <= priceCap

      return matchesQuery && matchesPrice
    })
  }, [priceCap, query, services])

  return (
    <div className="space-y-6">
      <div className="rounded-3xl border border-brand-border-subtle/70 bg-white/70 p-6 backdrop-blur">
        <h1 className="text-2xl font-semibold text-slate-900">
          Services Management (Dummy, Read-only)
        </h1>
        <p className="mt-2 text-sm text-slate-600">
          Semua aksi Edit/Delete/Add hanya menampilkan alert MVP.
        </p>
      </div>

      {/* STAT CARDS */}
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        <div className="rounded-3xl border border-brand-border-subtle bg-white p-4 shadow-sm">
          <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-slate-500">
            Total services
          </p>
          <p className="mt-2 text-xl font-semibold text-brand-primary">
            {serviceStats.totalServices}
          </p>
        </div>

        <div className="rounded-3xl border border-brand-border-subtle bg-white p-4 shadow-sm">
          <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-slate-500">
            Total price
          </p>
          <p className="mt-2 text-lg font-semibold text-brand-primary">
            {formatRp(serviceStats.totalPrice)}
          </p>
        </div>

        <div className="rounded-3xl border border-brand-border-subtle bg-white p-4 shadow-sm">
          <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-slate-500">
            Avg duration
          </p>
          <p className="mt-2 text-xl font-semibold text-brand-primary">
            {Math.round(serviceStats.avgDuration)} min
          </p>
        </div>

        <div className="rounded-3xl border border-brand-border-subtle bg-white p-4 shadow-sm">
          <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-slate-500">
            Price range
          </p>
          <p className="mt-2 text-sm font-semibold text-slate-900">
            {formatRp(serviceStats.minPrice)} - {formatRp(serviceStats.maxPrice)}
          </p>
        </div>
      </div>

      <div className="rounded-3xl border border-brand-border-subtle bg-white p-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 className="text-lg font-semibold text-slate-900">Services</h2>
          <button
            type="button"
            onClick={() => window.alert('MVP read-only: Add Service')}
            className="inline-flex items-center justify-center rounded-full bg-linear-to-r from-brand-primary to-brand-primary-deep px-4 py-2 text-sm font-semibold text-white shadow-[var(--brand-shadow-md)] transition hover:brightness-110"
          >
            + Add Service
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
                  placeholder="Cari service (name/desc...)"
                  className="w-full rounded-xl border border-brand-border-subtle bg-white px-3 py-2 text-sm text-slate-900 outline-none focus:border-brand-primary/50"
                />

                <select
                  value={priceCap == null ? 'all' : String(priceCap)}
                  onChange={(e) => {
                    const v = e.target.value
                    setPriceCap(v === 'all' ? null : Number(v))
                  }}
                  className="w-full sm:w-44 rounded-xl border border-brand-border-subtle bg-white px-3 py-2 text-sm text-slate-900 outline-none focus:border-brand-primary/50"
                >
                  <option value="all">All price</option>
                  {priceOptions.map((cap) => (
                    <option key={cap} value={cap}>
                      &lt;= {formatRp(cap)}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="sm:min-w-[180px] sm:text-right">
              <p className="text-xs font-semibold text-slate-600">
                Showing {filteredServices.length} item(s)
              </p>
              <button
                type="button"
                onClick={() => {
                  setQuery('')
                  setPriceCap(null)
                }}
                className="mt-2 inline-flex items-center justify-center rounded-xl border border-brand-border bg-white px-4 py-2 text-xs font-semibold text-brand-primary hover:bg-brand-surface-soft"
              >
                Reset
              </button>
            </div>
          </div>
        </div>

        <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {filteredServices.map((svc) => (
            <article
              key={svc.id}
              className="rounded-2xl border border-brand-border-subtle bg-brand-surface-soft p-3"
            >
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center overflow-hidden rounded-xl bg-white shadow-sm ring-1 ring-brand-border-subtle">
                  <img
                    src={svc.image}
                    alt={svc.name}
                    className="h-full w-full object-cover"
                    loading="lazy"
                  />
                </div>
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-semibold text-slate-900">
                    {svc.name}
                  </p>
                  <p className="mt-0.5 truncate text-[11px] text-slate-600">
                    {svc.durationMinutes} min • Rp {svc.price.toLocaleString('id-ID')}
                  </p>
                  <p className="mt-1 truncate text-[11px] font-semibold text-slate-500">
                    {bookingStatsByServiceName.totalByName[svc.name] || 0} booking(s)
                    {bookingStatsByServiceName.completedByName[svc.name] ? (
                      <> • {bookingStatsByServiceName.completedByName[svc.name]} completed</>
                    ) : null}
                  </p>
                </div>
              </div>

              <div className="flex items-center justify-end gap-2">
                <button
                  type="button"
                  onClick={() =>
                    window.alert(`MVP read-only: Edit ${svc.name}`)
                  }
                  className="rounded-full border border-brand-border bg-white px-2 py-1 text-[11px] font-semibold text-brand-primary hover:bg-white"
                >
                  Edit
                </button>
                <button
                  type="button"
                  onClick={() =>
                    window.alert(`MVP read-only: Delete ${svc.name}`)
                  }
                  className="rounded-full border border-brand-border bg-white px-2 py-1 text-[11px] font-semibold text-brand-primary hover:bg-white"
                >
                  Delete
                </button>

                <Link
                  to={`/admin/services/${svc.id}`}
                  className="rounded-full border border-brand-border bg-brand-surface-soft px-2 py-1 text-[11px] font-semibold text-slate-700 hover:bg-white"
                >
                  Detail
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </div>
  )
}

