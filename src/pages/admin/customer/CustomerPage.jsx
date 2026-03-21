import { useEffect, useMemo, useState } from 'react'
import { dummyMemberBookings, dummyUsers, packages, services } from '../../home/mockData.js'

const DUMMY_CUSTOMERS_STORAGE_KEY = 'dummyCustomers'
const DUMMY_CUSTOMER_BOOKINGS_STORAGE_KEY = 'dummyCustomerBookings'
const CUSTOMER_TIME_FILTER_OPTIONS = ['today', '7days', 'all']

function safeParseJSON(value, fallback) {
  try {
    const parsed = JSON.parse(value)
    return parsed ?? fallback
  } catch {
    return fallback
  }
}

function dateKeyFromDate(d) {
  const dd = new Date(d)
  const yyyy = dd.getFullYear()
  const mm = String(dd.getMonth() + 1).padStart(2, '0')
  const day = String(dd.getDate()).padStart(2, '0')
  return `${yyyy}-${mm}-${day}`
}

function dateKeyToTime(dateKey) {
  const s = String(dateKey || '')
  const parts = s.split('-').map((p) => Number(p))
  if (parts.length === 3 && parts.every((n) => Number.isFinite(n))) {
    const [y, m, d] = parts
    return new Date(y, m - 1, d).getTime()
  }
  return new Date(s).getTime()
}

function timeToMinutes(t) {
  const str = String(t || '')
  const parts = str.split(':')
  if (parts.length < 2) return 0
  const hh = Number(parts[0]) || 0
  const mm = Number(parts[1]) || 0
  return hh * 60 + mm
}

function formatRp(n) {
  const num = typeof n === 'number' ? n : Number(n || 0)
  return `Rp ${num.toLocaleString('id-ID')}`
}

function normalizeText(value) {
  return String(value || '').toLowerCase().trim()
}

function hashString(str) {
  const s = String(str || '')
  let h = 0
  for (let i = 0; i < s.length; i += 1) {
    h = (h << 5) - h + s.charCodeAt(i)
    h |= 0
  }
  return Math.abs(h)
}

function getPriceForBooking(b) {
  if (!b) return 0
  if (b.itemType === 'Service') {
    const svc = (services || []).find(
      (s) => s.name.toLowerCase() === String(b.itemName || '').toLowerCase(),
    )
    return svc?.price ? Number(svc.price) : 0
  }
  if (b.itemType === 'Package') {
    const pkg = (packages || []).find(
      (p) => p.name.toLowerCase() === String(b.itemName || '').toLowerCase(),
    )
    return pkg?.price ? Number(pkg.price) : 0
  }
  return 0
}

function generateBookingsForCustomer(customer, templateBookings) {
  const out = []
  const base = templateBookings || []

  for (const b of base) {
    const key = `${customer.id}-${b.id}`
    const h = hashString(key)

    // Deterministically include subset so counts differ per customer.
    if (h % 4 === 0) continue

    const templateTime = dateKeyToTime(b.date)
    const dayOffset = (h % 7) - 3 // -3..+3 days
    const shifted = Number.isFinite(templateTime)
      ? new Date(templateTime + dayOffset * 24 * 60 * 60 * 1000)
      : new Date()

    out.push({
      ...b,
      id: `${customer.id}-${b.id}`,
      customerId: customer.id,
      customerName: customer.name,
      memberId: customer.memberId,
      customerTier: customer.tier,
      date: dateKeyFromDate(shifted),
    })
  }

  // Keep consistent ordering: date desc, then time asc.
  out.sort((a, b) => {
    const da = dateKeyToTime(a?.date)
    const db = dateKeyToTime(b?.date)
    if (da !== db) return db - da
    return timeToMinutes(a?.time) - timeToMinutes(b?.time)
  })

  return out
}

export default function CustomerPage() {
  const [customers, setCustomers] = useState(dummyUsers)
  const [customerBookings, setCustomerBookings] = useState([])

  const [query, setQuery] = useState('')
  const [timeFilter, setTimeFilter] = useState('7days') // today | 7days | all
  const [sortBy, setSortBy] = useState('mostVisited') // mostVisited | revenue | mostRecent | name

  const [addOpen, setAddOpen] = useState(false)
  const [newName, setNewName] = useState('')
  const [newEmail, setNewEmail] = useState('')
  const [newTier, setNewTier] = useState('Gold')

  const tiers = useMemo(() => {
    const base = ['Gold', 'Premium']
    const fromCustomers = Array.from(
      new Set(customers.map((c) => c.tier).filter(Boolean)),
    )
    return fromCustomers.length ? fromCustomers : base
  }, [customers])

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(DUMMY_CUSTOMERS_STORAGE_KEY)
      const loaded = safeParseJSON(raw, null)
      if (Array.isArray(loaded) && loaded.length > 0) {
        setCustomers(loaded)
      } else {
        window.localStorage.setItem(
          DUMMY_CUSTOMERS_STORAGE_KEY,
          JSON.stringify(dummyUsers),
        )
        setCustomers(dummyUsers)
      }
    } catch {
      setCustomers(dummyUsers)
    }
  }, [])

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(
        DUMMY_CUSTOMER_BOOKINGS_STORAGE_KEY,
      )
      const loaded = safeParseJSON(raw, null)
      if (Array.isArray(loaded) && loaded.length > 0) {
        setCustomerBookings(loaded)
        return
      }

      const seed = []
      for (const c of customers) {
        seed.push(...generateBookingsForCustomer(c, dummyMemberBookings))
      }
      const next = seed
      window.localStorage.setItem(
        DUMMY_CUSTOMER_BOOKINGS_STORAGE_KEY,
        JSON.stringify(next),
      )
      setCustomerBookings(next)
    } catch {
      // If seeding fails, keep it empty.
      setCustomerBookings([])
    }
  }, [customers])

  const timeFilteredBookings = useMemo(() => {
    const tf = CUSTOMER_TIME_FILTER_OPTIONS.includes(timeFilter)
      ? timeFilter
      : 'all'
    if (tf === 'all') return customerBookings

    const now = new Date()
    const nowKey = dateKeyFromDate(now)
    const nowTime = dateKeyToTime(nowKey)

    if (tf === 'today') {
      return customerBookings.filter((b) => String(b.date) === String(nowKey))
    }

    // 7 days
    const start = new Date(nowTime - 6 * 24 * 60 * 60 * 1000).getTime()
    const end = nowTime + 24 * 60 * 60 * 1000 - 1

    return customerBookings.filter((b) => {
      const t = dateKeyToTime(b?.date)
      return Number.isFinite(t) && t >= start && t <= end
    })
  }, [customerBookings, timeFilter])

  const customerAgg = useMemo(() => {
    const map = {}
    for (const b of timeFilteredBookings) {
      const id = String(b.customerId || '')
      if (!id) continue

      if (!map[id]) {
        map[id] = {
          totalVisits: 0,
          completedVisits: 0,
          scheduledVisits: 0,
          revenue: 0,
          lastVisitTime: -Infinity,
        }
      }

      map[id].totalVisits += 1
      const status = String(b.status || '').toLowerCase()
      if (status.includes('completed')) {
        map[id].completedVisits += 1
      } else if (status.includes('scheduled') || status.includes('upcoming')) {
        map[id].scheduledVisits += 1
      }

      const price = getPriceForBooking(b)
      map[id].revenue += price

      const dayT = dateKeyToTime(b.date)
      const timeM = timeToMinutes(b.time)
      const visitT = Number.isFinite(dayT) ? dayT + timeM * 60 * 1000 : dayT
      map[id].lastVisitTime = Math.max(map[id].lastVisitTime, visitT)
    }
    return map
  }, [timeFilteredBookings])

  const filteredSortedCustomers = useMemo(() => {
    const q = normalizeText(query)
    const list = customers.filter((c) => {
      if (!q) return true
      const haystack = [c.name, c.email, c.memberId, c.tier]
        .filter(Boolean)
        .join(' ')
      return normalizeText(haystack).includes(q)
    })

    const withAgg = list.map((c) => {
      const agg = customerAgg[c.id] || {
        totalVisits: 0,
        completedVisits: 0,
        scheduledVisits: 0,
        revenue: 0,
        lastVisitTime: -Infinity,
      }
      return { ...c, agg }
    })

    const copy = [...withAgg]
    copy.sort((a, b) => {
      if (sortBy === 'mostVisited') return b.agg.totalVisits - a.agg.totalVisits
      if (sortBy === 'revenue') return b.agg.revenue - a.agg.revenue
      if (sortBy === 'mostRecent') return b.agg.lastVisitTime - a.agg.lastVisitTime
      return String(a.name || '').localeCompare(String(b.name || ''))
    })
    return copy
  }, [customers, customerAgg, query, sortBy])

  const stats = useMemo(() => {
    const totalCustomers = customers.length
    let totalVisits = 0
    let completedVisits = 0
    let revenue = 0
    for (const id of Object.keys(customerAgg)) {
      const a = customerAgg[id]
      totalVisits += a.totalVisits
      completedVisits += a.completedVisits
      revenue += a.revenue
    }
    const completionRate = totalVisits > 0 ? completedVisits / totalVisits : 0
    return { totalCustomers, totalVisits, completedVisits, revenue, completionRate }
  }, [customerAgg, customers])

  const handleAddCustomer = () => {
    const name = String(newName || '').trim()
    const email = String(newEmail || '').trim()
    const tier = String(newTier || '').trim()

    if (!name) return window.alert('Nama customer wajib diisi.')
    if (!email) return window.alert('Email customer wajib diisi.')
    if (!tier) return window.alert('Tier wajib dipilih.')

    const id = `USR-${Date.now()}`
    const memberId = `MB-${Date.now()}`
    const initial = name.slice(0, 1).toUpperCase()

    const tierOptions = tiers.length ? tiers : ['Gold', 'Premium']
    const normalizedTier = tierOptions.some((t) => t === tier) ? tier : tierOptions[0]

    const customer = {
      id,
      name,
      initial,
      email,
      memberId,
      tier: normalizedTier,
      points: 0,
    }

    const nextCustomers = [customer, ...customers]
    setCustomers(nextCustomers)
    window.localStorage.setItem(
      DUMMY_CUSTOMERS_STORAGE_KEY,
      JSON.stringify(nextCustomers),
    )

    const seeded = generateBookingsForCustomer(customer, dummyMemberBookings)
    const nextBookings = [...seeded, ...customerBookings]
    setCustomerBookings(nextBookings)
    window.localStorage.setItem(
      DUMMY_CUSTOMER_BOOKINGS_STORAGE_KEY,
      JSON.stringify(nextBookings),
    )

    setAddOpen(false)
    setNewName('')
    setNewEmail('')
    window.alert('Customer ditambahkan (dummy).')
  }

  return (
    <div className="space-y-6">
      <div className="rounded-3xl border border-brand-border-subtle/70 bg-white/70 p-6 backdrop-blur">
        <h1 className="text-2xl font-semibold text-slate-900">
          Customers Analytics (Dummy)
        </h1>
        <p className="mt-2 text-sm text-slate-600">
          Statistik jumlah customer, jumlah kunjungan, completed/scheduled, dan
          revenue—dengan time filter + sorting.
        </p>
      </div>

      {/* STAT CARDS */}
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        <div className="rounded-3xl border border-brand-border-subtle bg-white p-4 shadow-sm">
          <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-slate-500">
            Total customers
          </p>
          <p className="mt-2 text-xl font-semibold text-brand-primary">
            {stats.totalCustomers}
          </p>
        </div>

        <div className="rounded-3xl border border-brand-border-subtle bg-white p-4 shadow-sm">
          <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-slate-500">
            Total visits
          </p>
          <p className="mt-2 text-xl font-semibold text-brand-primary">
            {stats.totalVisits}
          </p>
        </div>

        <div className="rounded-3xl border border-emerald-100 bg-emerald-50 p-4 shadow-sm">
          <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-emerald-700">
            Completed
          </p>
          <p className="mt-2 text-xl font-semibold text-emerald-700">
            {stats.completedVisits}
          </p>
        </div>

        <div className="rounded-3xl border border-brand-border-subtle bg-white p-4 shadow-sm">
          <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-slate-500">
            Revenue (dummy)
          </p>
          <p className="mt-2 text-lg font-semibold text-brand-primary">
            {formatRp(stats.revenue)}
          </p>
        </div>
      </div>

      <div className="rounded-3xl border border-brand-border-subtle bg-white p-5">
        <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
          <div className="flex-1">
            <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-slate-500">
              Filter & Sort
            </p>
            <div className="mt-2 flex flex-col gap-2 sm:flex-row sm:items-center">
              <input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Cari customer (nama/email/memberId/tier...)"
                className="w-full rounded-xl border border-brand-border-subtle bg-brand-surface-soft px-3 py-2 text-sm text-slate-900 outline-none focus:border-brand-primary/50"
              />

              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="w-full sm:w-56 rounded-xl border border-brand-border-subtle bg-brand-surface-soft px-3 py-2 text-sm text-slate-900 outline-none focus:border-brand-primary/50"
              >
                <option value="mostVisited">Sort: Paling banyak dikunjungi</option>
                <option value="revenue">Sort: Revenue tertinggi</option>
                <option value="mostRecent">Sort: Terakhir berkunjung</option>
                <option value="name">Sort: Nama (A-Z)</option>
              </select>
            </div>
          </div>

          <div className="flex items-center justify-end gap-2">
            <div className="hidden sm:block">
              <p className="text-xs font-semibold text-slate-600">
                Time filter:
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => setTimeFilter('today')}
                className={`rounded-full border px-4 py-2 text-sm font-semibold transition ${
                  timeFilter === 'today'
                    ? 'border-transparent bg-linear-to-r from-brand-primary to-brand-primary-deep text-white shadow-[var(--brand-shadow-md)]'
                    : 'border-brand-border bg-white/70 text-slate-700 hover:bg-brand-surface-soft'
                }`}
                aria-pressed={timeFilter === 'today'}
              >
                Hari ini
              </button>
              <button
                type="button"
                onClick={() => setTimeFilter('7days')}
                className={`rounded-full border px-4 py-2 text-sm font-semibold transition ${
                  timeFilter === '7days'
                    ? 'border-transparent bg-linear-to-r from-brand-primary to-brand-primary-deep text-white shadow-[var(--brand-shadow-md)]'
                    : 'border-brand-border bg-white/70 text-slate-700 hover:bg-brand-surface-soft'
                }`}
                aria-pressed={timeFilter === '7days'}
              >
                7 hari terakhir
              </button>
              <button
                type="button"
                onClick={() => setTimeFilter('all')}
                className={`rounded-full border px-4 py-2 text-sm font-semibold transition ${
                  timeFilter === 'all'
                    ? 'border-transparent bg-linear-to-r from-brand-primary to-brand-primary-deep text-white shadow-[var(--brand-shadow-md)]'
                    : 'border-brand-border bg-white/70 text-slate-700 hover:bg-brand-surface-soft'
                }`}
                aria-pressed={timeFilter === 'all'}
              >
                Semua
              </button>
            </div>

            <button
              type="button"
              onClick={() => setAddOpen((v) => !v)}
              className="rounded-full bg-linear-to-r from-brand-primary to-brand-primary-deep px-4 py-2 text-sm font-semibold text-white shadow-[var(--brand-shadow-md)] transition hover:brightness-110"
            >
              {addOpen ? 'Close' : '+ Add Customer'}
            </button>
          </div>
        </div>

        {addOpen && (
          <div className="mt-4 rounded-2xl border border-brand-border-subtle bg-brand-surface-soft p-4">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
              <div className="flex-1 space-y-2">
                <label className="block">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-slate-500">
                    Nama
                  </p>
                  <input
                    value={newName}
                    onChange={(e) => setNewName(e.target.value)}
                    className="mt-2 w-full rounded-xl border border-brand-border-subtle bg-white px-3 py-2 text-sm text-slate-900 outline-none focus:border-brand-primary/50"
                    placeholder="mis. Dinda"
                  />
                </label>
                <label className="block">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-slate-500">
                    Email
                  </p>
                  <input
                    value={newEmail}
                    onChange={(e) => setNewEmail(e.target.value)}
                    className="mt-2 w-full rounded-xl border border-brand-border-subtle bg-white px-3 py-2 text-sm text-slate-900 outline-none focus:border-brand-primary/50"
                    placeholder="mis. dinda@example.com"
                  />
                </label>
              </div>

              <div className="w-full sm:w-72 space-y-2">
                <label className="block">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-slate-500">
                    Tier
                  </p>
                  <select
                    value={newTier}
                    onChange={(e) => setNewTier(e.target.value)}
                    className="mt-2 w-full rounded-xl border border-brand-border-subtle bg-white px-3 py-2 text-sm text-slate-900 outline-none focus:border-brand-primary/50"
                  >
                    {tiers.map((t) => (
                      <option key={t} value={t}>
                        {t}
                      </option>
                    ))}
                  </select>
                </label>

                <button
                  type="button"
                  onClick={handleAddCustomer}
                  className="w-full rounded-full bg-linear-to-r from-brand-primary to-brand-primary-deep px-4 py-2 text-sm font-semibold text-white shadow-[var(--brand-shadow-md)] transition hover:brightness-110"
                >
                  Save Customer
                </button>
              </div>
            </div>
          </div>
        )}

        <div className="mt-4">
          <p className="text-xs font-semibold text-slate-600">
            Menampilkan {filteredSortedCustomers.length} customer(s)
          </p>

          <div className="mt-3 space-y-3">
            {filteredSortedCustomers.length === 0 ? (
              <div className="rounded-2xl border border-brand-border-subtle bg-brand-surface-soft p-4 text-sm text-slate-600">
                Tidak ada customer yang cocok.
              </div>
            ) : (
              filteredSortedCustomers.map((c) => {
                const a = c.agg
                return (
                  <div
                    key={c.id}
                    className="flex flex-col gap-3 rounded-2xl border border-brand-border-subtle bg-brand-surface-soft p-4 sm:flex-row sm:items-center sm:justify-between"
                  >
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center gap-2">
                        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white ring-1 ring-brand-border-subtle">
                          <span className="text-sm font-semibold text-brand-primary">
                            {c.initial || c.name?.slice(0, 1)}
                          </span>
                        </div>
                        <div className="min-w-0">
                          <p className="truncate text-sm font-semibold text-slate-900">
                            {c.name}
                          </p>
                          <p className="mt-0.5 truncate text-xs text-slate-600">
                            {c.email} • {c.memberId}
                          </p>
                        </div>
                      </div>

                      <div className="mt-2 flex flex-wrap gap-2">
                        <span className="inline-flex items-center rounded-full border border-brand-border bg-white px-2 py-0.5 text-[11px] font-semibold text-slate-700">
                          Tier: {c.tier}
                        </span>
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center gap-3">
                      <div className="rounded-2xl border border-brand-border-subtle bg-white px-3 py-2">
                        <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-slate-500">
                          Visits
                        </p>
                        <p className="mt-2 text-sm font-semibold text-brand-primary">
                          {a.totalVisits}
                        </p>
                      </div>
                      <div className="rounded-2xl border border-emerald-100 bg-emerald-50 px-3 py-2">
                        <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-emerald-700">
                          Completed
                        </p>
                        <p className="mt-2 text-sm font-semibold text-emerald-700">
                          {a.completedVisits}
                        </p>
                      </div>
                      <div className="rounded-2xl border border-brand-border-subtle bg-white px-3 py-2">
                        <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-slate-500">
                          Revenue
                        </p>
                        <p className="mt-2 text-sm font-semibold text-brand-primary">
                          {formatRp(a.revenue)}
                        </p>
                      </div>
                    </div>
                  </div>
                )
              })
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

