import { useEffect, useMemo, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import Navbar from '../home/Navbar.jsx'
import Footer from '../home/Footer.jsx'
import FloatingWhatsAppButton from '../home/FloatingWhatsAppButton.jsx'
import { packages, services } from '../home/mockData.js'

const DUMMY_MEMBER_STORAGE_KEY = 'dummyMemberLoggedIn'
const DUMMY_MEMBER_PROFILE_STORAGE_KEY = 'dummyMemberProfile'
const DUMMY_MEMBER_BOOKINGS_STORAGE_KEY = 'dummyMemberBookings'
const DUMMY_DISCOUNTS_STORAGE_KEY = 'dummyDiscounts'
const DUMMY_SELECTED_DISCOUNT_KEY = 'dummySelectedDiscount'

const TIER_PROGRESS_CONFIG = {
  gold: {
    nextTierName: 'Premium',
    requiredCompletedBookings: 10,
  },
  premium: {
    nextTierName: null,
    requiredCompletedBookings: null,
  },
}

function formatIdCard(member) {
  if (!member?.memberId) return ''
  return member.memberId
}

function formatRp(n) {
  const num = typeof n === 'number' ? n : Number(n || 0)
  return `Rp ${num.toLocaleString('id-ID')}`
}

function formatDatePretty(dateKey) {
  if (!dateKey) return ''
  const t = dateKeyToTime(dateKey)
  if (!Number.isFinite(t)) return String(dateKey)
  return new Date(t).toLocaleDateString('id-ID', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  })
}

function dateKeyToTime(dateKey) {
  const s = String(dateKey || '')
  if (!s) return NaN
  const parts = s.split('-').map((p) => Number(p))
  if (parts.length === 3 && parts.every((x) => Number.isFinite(x))) {
    const [y, m, d] = parts
    return new Date(y, m - 1, d).getTime()
  }
  return new Date(s).getTime()
}

function getDiscountStatus({ validFrom, validTo }) {
  const now = Date.now()
  const fromT = dateKeyToTime(validFrom)
  const toT = dateKeyToTime(validTo)

  if (Number.isFinite(fromT) && now < fromT) return 'Upcoming'
  if (Number.isFinite(toT) && now > toT) return 'Expired'
  return 'Active'
}

function getDaysDiff(from, to) {
  if (!Number.isFinite(from) || !Number.isFinite(to)) return null
  const ms = to - from
  const days = Math.ceil(ms / (1000 * 60 * 60 * 24))
  return days > 0 ? days : 0
}

function buildPointHistoryFromBookings(bookings) {
  const sorted = [...bookings].sort((a, b) => {
    const da = dateKeyToTime(a.date)
    const db = dateKeyToTime(b.date)
    return db - da
  })

  return sorted.map((b) => ({
    id: `ph-${b.id}`,
    date: b.date,
    source: `${b.itemType}: ${b.itemName}`,
    type: 'earn',
    points: 25,
  }))
}

function getTierProgress(tierName, bookings) {
  const tierId = String(tierName || '').toLowerCase()
  const cfg = TIER_PROGRESS_CONFIG[tierId]
  if (!cfg || !cfg.requiredCompletedBookings) {
    return null
  }

  const completedCount = bookings.filter((b) =>
    String(b.status || '').toLowerCase().includes('completed'),
  ).length

  const remaining =
    cfg.requiredCompletedBookings - Math.min(completedCount, cfg.requiredCompletedBookings)

  const ratio =
    cfg.requiredCompletedBookings > 0
      ? Math.min(completedCount / cfg.requiredCompletedBookings, 1)
      : 0

  return {
    nextTierName: cfg.nextTierName,
    completedCount,
    requiredCompletedBookings: cfg.requiredCompletedBookings,
    remainingBookings: remaining > 0 ? remaining : 0,
    progressRatio: ratio,
  }
}

function statusPillClass(status) {
  const s = (status || '').toLowerCase()
  if (s.includes('completed')) {
    return 'border-emerald-200 bg-emerald-50 text-emerald-700'
  }
  if (s.includes('scheduled') || s.includes('upcoming')) {
    return 'border-brand-border bg-brand-surface-soft text-brand-primary'
  }
  return 'border-brand-border-subtle bg-white text-slate-700'
}

export default function MemberAreaPage() {
  const navigate = useNavigate()
  const [member, setMember] = useState(null)
  const [bookings, setBookings] = useState([])
  const [discounts, setDiscounts] = useState([])
  const [showPointsModal, setShowPointsModal] = useState(false)
  const [statusFilter, setStatusFilter] = useState('all')
  const [sortKey, setSortKey] = useState('dateDesc')
  const [selectedBooking, setSelectedBooking] = useState(null)

  const sortedBookings = useMemo(() => {
    let list = [...bookings]

    if (statusFilter !== 'all') {
      const target = statusFilter.toLowerCase()
      list = list.filter((b) => String(b.status || '').toLowerCase().includes(target))
    }

    list.sort((a, b) => {
      const da = dateKeyToTime(a.date)
      const db = dateKeyToTime(b.date)

      if (sortKey === 'dateAsc') {
        return da - db
      }

      return db - da
    })

    return list
  }, [bookings, statusFilter, sortKey])

  const recentBookings = useMemo(() => {
    return sortedBookings.slice(0, 5)
  }, [sortedBookings])

  const pointHistory = useMemo(
    () => buildPointHistoryFromBookings(bookings),
    [bookings],
  )

  useEffect(() => {
    try {
      const loggedIn = window.localStorage.getItem(
        DUMMY_MEMBER_STORAGE_KEY,
      ) === 'true'
      if (!loggedIn) navigate('/')

      const rawProfile = window.localStorage.getItem(
        DUMMY_MEMBER_PROFILE_STORAGE_KEY,
      )
      if (rawProfile) {
        const parsed = JSON.parse(rawProfile)
        setMember(parsed || null)
      } else {
        setMember(null)
      }

      const rawBookings = window.localStorage.getItem(
        DUMMY_MEMBER_BOOKINGS_STORAGE_KEY,
      )
      if (rawBookings) {
        const parsedBookings = JSON.parse(rawBookings)
        setBookings(Array.isArray(parsedBookings) ? parsedBookings : [])
      } else {
        setBookings([])
      }

      const rawDiscounts = window.localStorage.getItem(
        DUMMY_DISCOUNTS_STORAGE_KEY,
      )
      if (rawDiscounts) {
        const parsedDiscounts = JSON.parse(rawDiscounts)
        setDiscounts(Array.isArray(parsedDiscounts) ? parsedDiscounts : [])
      } else {
        setDiscounts([])
      }
    } catch {
      navigate('/')
    }
  }, [navigate])

  const safeMember = member || {
    name: 'Member',
    initial: 'M',
    tier: 'Gold',
    memberId: 'MB-001',
    points: 250,
  }

  const memberTierId = String(safeMember.tier || '').toLowerCase()
  const tierProgress = useMemo(
    () => getTierProgress(safeMember.tier, bookings),
    [safeMember.tier, bookings],
  )

  const visibleDiscounts = useMemo(() => {
    const tierFiltered = (discounts || []).filter((d) => {
      const ids = Array.isArray(d.tierIds) ? d.tierIds : []
      return ids.includes(memberTierId)
    })

    const statusFiltered = tierFiltered.filter((d) => {
      const status = getDiscountStatus(d)
      return status === 'Active' || status === 'Upcoming'
    })

    statusFiltered.sort((a, b) => {
      const ta = dateKeyToTime(a.validFrom)
      const tb = dateKeyToTime(b.validFrom)
      return tb - ta
    })

    return statusFiltered.slice(0, 3)
  }, [discounts, memberTierId])

  const handleRedeemPoints = () => {
    const REQUIRED_POINTS = 100
    if (!safeMember.points || safeMember.points < REQUIRED_POINTS) {
      window.alert('Poin kamu belum cukup untuk redeem (dummy).')
      return
    }

    const now = new Date()
    const sevenDaysLater = new Date(now.getTime() + 7 * 24 * 60 * 60 * 1000)

    const pad = (n) => String(n).padStart(2, '0')
    const toKey = (d) =>
      `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`

    const newDiscount = {
      id: `disc-from-points-${Date.now()}`,
      name: 'Voucher dari Points - Rp 25.000',
      type: 'nominal',
      value: 25000,
      minTransaction: 150000,
      validFrom: toKey(now),
      validTo: toKey(sevenDaysLater),
      tierIds: [memberTierId],
      source: 'points',
      requiredPoints: REQUIRED_POINTS,
    }

    const nextDiscounts = [newDiscount, ...discounts]
    setDiscounts(nextDiscounts)
    window.localStorage.setItem(
      DUMMY_DISCOUNTS_STORAGE_KEY,
      JSON.stringify(nextDiscounts),
    )

    const nextMember = {
      ...safeMember,
      points: safeMember.points - REQUIRED_POINTS,
    }
    setMember(nextMember)
    window.localStorage.setItem(
      DUMMY_MEMBER_PROFILE_STORAGE_KEY,
      JSON.stringify(nextMember),
    )

    window.alert('Voucher berhasil dibuat dari points (dummy).')
  }

  const handleUseDiscount = (discount) => {
    try {
      window.localStorage.setItem(
        DUMMY_SELECTED_DISCOUNT_KEY,
        JSON.stringify(discount),
      )
    } catch {
      // ignore
    }
    navigate('/booking')
  }

  const handleOpenBookingDetail = (booking) => {
    setSelectedBooking(booking)
  }

  const handleCloseBookingDetail = () => {
    setSelectedBooking(null)
  }

  return (
    <div className="flex min-h-screen flex-col bg-brand-surface-soft">
      <Navbar />

      <main className="mt-16 flex-1 border-b border-brand-border-subtle/60 bg-brand-surface-soft py-10 sm:py-14">
        <div className="mx-auto max-w-6xl space-y-12 px-4 sm:px-6 lg:px-8">
          {/* Greeting + membership card */}
          <section className="rounded-3xl bg-white/70 p-6 shadow-sm ring-1 ring-brand-border-subtle/80 backdrop-blur">
            <div className="flex flex-col gap-5 md:flex-row md:items-center md:justify-between">
              <div className="flex items-center gap-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-linear-to-r from-brand-primary to-brand-primary-deep text-sm font-bold text-white shadow-sm shadow-[var(--brand-shadow-md)]">
                  {safeMember.initial}
                </div>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.18em] text-brand-primary">
                    Member Area
                  </p>
                  <h1 className="text-2xl font-semibold tracking-tight text-slate-900 sm:text-3xl">
                    Hai, {safeMember.name}
                  </h1>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <div className="rounded-2xl border border-brand-border-subtle bg-brand-surface-soft px-4 py-2">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-slate-500">
                    Tier
                  </p>
                  <p className="mt-1 text-sm font-semibold text-brand-primary">
                    {safeMember.tier}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setShowPointsModal(true)}
                  className="rounded-2xl border border-brand-border-subtle bg-white px-4 py-2 text-left transition hover:border-brand-primary/50 hover:bg-brand-surface-soft"
                >
                  <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-slate-500">
                    Points
                  </p>
                  <p className="mt-1 text-sm font-semibold text-slate-900">
                    {safeMember.points} pts
                  </p>
                  <p className="mt-1 text-[11px] font-medium text-slate-500">
                    Klik untuk lihat riwayat
                  </p>
                </button>
                <div className="w-full sm:w-auto rounded-2xl border border-brand-border-subtle bg-white px-4 py-2">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-slate-500">
                    Member ID
                  </p>
                  <p className="mt-1 text-sm font-semibold text-slate-900">
                    {formatIdCard(safeMember)}
                  </p>
                </div>
              </div>
            </div>

            {tierProgress && (
              <div className="mt-5 space-y-2 rounded-2xl border border-brand-border-subtle bg-brand-surface-soft p-4">
                <div className="flex items-center justify-between text-xs sm:text-sm">
                  <p className="font-semibold text-slate-700">
                    Menuju tier {tierProgress.nextTierName}
                  </p>
                  <p className="text-slate-600">
                    {tierProgress.completedCount}/{tierProgress.requiredCompletedBookings}{' '}
                    booking completed
                  </p>
                </div>
                <div className="h-2 overflow-hidden rounded-full bg-brand-border-subtle">
                  <div
                    className="h-full rounded-full bg-linear-to-r from-brand-primary to-brand-primary-deep"
                    style={{ width: `${Math.round(tierProgress.progressRatio * 100)}%` }}
                  />
                </div>
                {tierProgress.remainingBookings > 0 ? (
                  <p className="text-xs text-slate-600">
                    {tierProgress.remainingBookings} booking lagi untuk naik ke{' '}
                    {tierProgress.nextTierName} (dummy).
                  </p>
                ) : (
                  <p className="text-xs text-slate-600">
                    Kamu sudah mencapai target booking untuk naik tier berikutnya (dummy).
                  </p>
                )}
              </div>
            )}

            <div className="mt-4 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={handleRedeemPoints}
                className="inline-flex items-center justify-center rounded-full border border-brand-border bg-white px-4 py-2 text-xs font-semibold text-slate-700 shadow-sm transition hover:border-brand-primary/60 hover:bg-brand-surface-soft"
              >
                Tukar 100 pts → Voucher Rp 25.000
              </button>
            </div>
          </section>

          {/* Discounts for you */}
          <section>
            <div className="rounded-3xl bg-white/70 p-6 shadow-sm ring-1 ring-brand-border-subtle/80 backdrop-blur">
              <div className="flex flex-col gap-2 md:flex-row md:items-center md:justify-between">
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-brand-primary">
                    Your Discounts
                  </p>
                  <h2 className="mt-1 text-xl font-semibold tracking-tight text-slate-900 sm:text-2xl">
                    Diskon untuk tier {safeMember.tier}
                  </h2>
                </div>
                <p className="text-sm text-slate-600 sm:text-base">
                  Berlaku sesuai tanggal & minimum transaksi
                </p>
              </div>

              {visibleDiscounts.length === 0 ? (
                <div className="mt-5 rounded-2xl border border-brand-border-subtle bg-brand-surface-soft p-5 text-sm text-slate-600">
                  Belum ada discount yang aktif untuk tier kamu.
                </div>
              ) : (
                <div className="mt-6 grid gap-4 sm:grid-cols-2">
                  {visibleDiscounts.map((d) => {
                    const status = getDiscountStatus(d)
                    const pill =
                      status === 'Active'
                        ? 'border-emerald-200 bg-emerald-50 text-emerald-700'
                        : 'border-brand-border bg-brand-surface-soft text-brand-primary'

                    const discLine =
                      d.type === 'percent'
                        ? `${d.value}% off`
                        : `- ${formatRp(d.value)}`

                    const fromT = dateKeyToTime(d.validFrom)
                    const toT = dateKeyToTime(d.validTo)
                    const now = Date.now()
                    const daysUntilStart = getDaysDiff(now, fromT)
                    const daysUntilEnd = getDaysDiff(now, toT)

                    return (
                      <article
                        key={d.id}
                        className="rounded-2xl border border-brand-border-subtle bg-brand-surface-soft p-4"
                      >
                        <div className="flex items-start justify-between gap-3">
                          <div className="min-w-0">
                            <div className="flex items-center gap-2">
                              <p className="truncate text-sm font-semibold text-slate-900">
                                {d.name}
                              </p>
                              <span
                                className={`inline-flex rounded-full border px-2 py-0.5 text-[11px] font-semibold ${pill}`}
                              >
                                {status}
                              </span>
                            </div>
                            <p className="mt-1 text-xs text-slate-600">
                              {discLine}
                              {Number(d.minTransaction) > 0
                                ? ` • Min: ${formatRp(d.minTransaction)}`
                                : ''}
                            </p>
                            <p className="mt-1 text-xs font-semibold text-slate-700">
                              {formatDatePretty(d.validFrom)} -{' '}
                              {formatDatePretty(d.validTo)}
                            </p>
                            {status === 'Upcoming' && daysUntilStart != null && (
                              <p className="mt-1 text-[11px] text-slate-500">
                                Mulai dalam {daysUntilStart} hari (dummy)
                              </p>
                            )}
                            {status === 'Active' && daysUntilEnd != null && (
                              <p className="mt-1 text-[11px] text-slate-500">
                                Berakhir dalam {daysUntilEnd} hari (dummy)
                              </p>
                            )}
                          </div>
                        </div>
                        <div className="mt-3 flex flex-wrap items-center gap-2">
                          {d.source === 'points' ? (
                            <span className="inline-flex items-center rounded-full bg-white px-3 py-1 text-[11px] font-semibold text-brand-primary">
                              Dari points
                            </span>
                          ) : null}
                          <button
                            type="button"
                            onClick={() => handleUseDiscount(d)}
                            className="inline-flex items-center justify-center rounded-full bg-white px-3 py-1 text-[11px] font-semibold text-slate-700 shadow-sm transition hover:bg-brand-surface-soft"
                          >
                            Pakai saat booking
                          </button>
                        </div>
                      </article>
                    )
                  })}
                </div>
              )}
            </div>
          </section>

          {/* Services for you */}
          <section>
            <div className="flex flex-wrap items-end justify-between gap-3">
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-brand-primary">
                  For You
                </p>
                <h2 className="mt-1 text-xl font-semibold tracking-tight text-slate-900 sm:text-2xl">
                  Layanan yang bisa kamu booking sekarang
                </h2>
              </div>
              <Link
                to="/booking"
                className="inline-flex items-center justify-center rounded-full border border-brand-border bg-white px-4 py-2 text-sm font-semibold text-slate-700 shadow-sm transition hover:border-brand-primary/60 hover:bg-brand-surface-soft focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-ring"
              >
                Book Now
              </Link>
            </div>

            <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {services.slice(0, 3).map((svc) => (
                <article
                  key={svc.id}
                  className="group flex flex-col overflow-hidden rounded-2xl bg-white shadow-sm ring-1 ring-brand-border-subtle/80"
                >
                  <div className="relative h-40 overflow-hidden bg-brand-surface-soft">
                    <img
                      src={svc.image}
                      alt={svc.name}
                      className="h-full w-full object-cover transition duration-500 ease-out group-hover:scale-[1.03]"
                      loading="lazy"
                    />
                    <div className="pointer-events-none absolute inset-0 bg-linear-to-t from-slate-950/45 via-slate-950/10 to-transparent" />
                    <div className="absolute left-3 top-3 rounded-full bg-white/90 px-3 py-1 text-[11px] font-semibold text-brand-primary shadow-sm">
                      Service
                    </div>
                  </div>
                  <div className="flex flex-1 flex-col p-5">
                    <h3 className="text-base font-semibold text-slate-900">
                      {svc.name}
                    </h3>
                    <p className="mt-2 line-clamp-2 text-xs text-slate-600">
                      {svc.description}
                    </p>
                    <div className="mt-3 flex items-end justify-between gap-3">
                      <div>
                        <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-slate-500">
                          Durasi
                        </p>
                        <p className="mt-1 text-sm font-semibold text-slate-900">
                          {svc.durationMinutes} min
                        </p>
                      </div>
                      <div className="text-right">
                        <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-slate-500">
                          Harga
                        </p>
                        <p className="mt-1 text-sm font-semibold text-brand-primary">
                          Rp {svc.price.toLocaleString('id-ID')}
                        </p>
                      </div>
                    </div>

                    <Link
                      to="/booking"
                      className="mt-4 inline-flex w-full items-center justify-center rounded-full bg-linear-to-r from-brand-primary to-brand-primary-deep px-4 py-2 text-sm font-semibold text-white shadow-[var(--brand-shadow-md)] transition hover:brightness-110"
                    >
                      Book Now
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          </section>

          {/* Packages for you */}
          <section>
            <h2 className="text-xl font-semibold tracking-tight text-slate-900 sm:text-2xl">
              Paket khusus member (dummy)
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-slate-600 sm:text-base">
              Rekomendasi berdasarkan tier dummy kamu. Pilih paket dan langsung booking.
            </p>

            <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {packages.map((pkg) => (
                <article
                  key={pkg.id}
                  className="group flex flex-col overflow-hidden rounded-2xl bg-white shadow-sm ring-1 ring-brand-border-subtle/80"
                >
                  <div className="relative h-40 overflow-hidden bg-slate-200">
                    <img
                      src={pkg.image}
                      alt={pkg.name}
                      className="h-full w-full object-cover transition duration-500 ease-out group-hover:scale-[1.03]"
                      loading="lazy"
                    />
                    <div className="pointer-events-none absolute inset-0 bg-linear-to-t from-slate-950/45 via-slate-950/10 to-transparent" />
                    {pkg.recommended && (
                      <div className="absolute left-3 top-3 rounded-full bg-white/90 px-3 py-1 text-[11px] font-semibold text-brand-primary shadow-sm">
                        Best Choice
                      </div>
                    )}
                  </div>
                  <div className="flex flex-1 flex-col p-5">
                    <h3 className="text-base font-semibold text-slate-900">
                      {pkg.name}
                    </h3>
                    <p className="mt-2 line-clamp-2 text-xs text-slate-600">
                      {pkg.longDescription}
                    </p>
                    <div className="mt-3 flex items-end justify-between gap-3">
                      <div>
                        <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-slate-500">
                          Durasi
                        </p>
                        <p className="mt-1 text-sm font-semibold text-slate-900">
                          {pkg.duration}
                        </p>
                      </div>
                      <div className="text-right">
                        <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-slate-500">
                          Harga
                        </p>
                        <p className="mt-1 text-sm font-semibold text-brand-primary">
                          Rp {pkg.price.toLocaleString('id-ID')}
                        </p>
                      </div>
                    </div>

                    <Link
                      to="/booking"
                      className="mt-4 inline-flex w-full items-center justify-center rounded-full bg-linear-to-r from-brand-primary to-brand-primary-deep px-4 py-2 text-sm font-semibold text-white shadow-[var(--brand-shadow-md)] transition hover:brightness-110"
                    >
                      Book Now
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          </section>

          {/* Booking history */}
          <section>
            <div className="flex flex-wrap items-end justify-between gap-3">
              <div>
                <h2 className="text-xl font-semibold tracking-tight text-slate-900 sm:text-2xl">
                  History booking kamu (dummy)
                </h2>
                <p className="mt-2 text-sm text-slate-600 sm:text-base">
                  Ini data dummy untuk MVP. Nanti bisa diganti dengan data real dari backend.
                </p>
              </div>
              <div className="flex flex-wrap gap-2">
                {sortedBookings.length > 5 ? (
                  <Link
                    to="/memberarea/bookings"
                    className="inline-flex items-center justify-center rounded-full border border-brand-border bg-white px-4 py-2 text-sm font-semibold text-slate-700 shadow-sm transition hover:border-brand-primary/60 hover:bg-brand-surface-soft focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-ring"
                  >
                    Lihat semua
                  </Link>
                ) : null}
                <Link
                  to="/booking"
                  className="inline-flex items-center justify-center rounded-full bg-linear-to-r from-brand-primary to-brand-primary-deep px-4 py-2 text-sm font-semibold text-white shadow-[var(--brand-shadow-md)] transition hover:brightness-110 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-ring"
                >
                  Ulangi Booking
                </Link>
              </div>
            </div>

            <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
              <div className="flex flex-wrap gap-2 text-xs sm:text-sm">
                <button
                  type="button"
                  onClick={() => setStatusFilter('all')}
                  className={`rounded-full border px-3 py-1 font-semibold ${
                    statusFilter === 'all'
                      ? 'border-brand-primary bg-brand-surface-soft text-brand-primary'
                      : 'border-brand-border bg-white text-slate-700'
                  }`}
                >
                  Semua
                </button>
                <button
                  type="button"
                  onClick={() => setStatusFilter('scheduled')}
                  className={`rounded-full border px-3 py-1 font-semibold ${
                    statusFilter === 'scheduled'
                      ? 'border-brand-primary bg-brand-surface-soft text-brand-primary'
                      : 'border-brand-border bg-white text-slate-700'
                  }`}
                >
                  Upcoming/Scheduled
                </button>
                <button
                  type="button"
                  onClick={() => setStatusFilter('completed')}
                  className={`rounded-full border px-3 py-1 font-semibold ${
                    statusFilter === 'completed'
                      ? 'border-brand-primary bg-brand-surface-soft text-brand-primary'
                      : 'border-brand-border bg-white text-slate-700'
                  }`}
                >
                  Completed
                </button>
              </div>
              <div className="flex items-center gap-2 text-xs sm:text-sm">
                <span className="text-slate-600">Sort:</span>
                <select
                  value={sortKey}
                  onChange={(e) => setSortKey(e.target.value)}
                  className="rounded-full border border-brand-border bg-white px-3 py-1 text-xs sm:text-sm"
                >
                  <option value="dateDesc">Terbaru</option>
                  <option value="dateAsc">Terlama</option>
                </select>
              </div>
            </div>

            <div className="mt-6 space-y-3">
              {recentBookings.length === 0 ? (
                <div className="rounded-2xl border border-brand-border-subtle bg-white p-5 text-sm text-slate-600">
                  <p className="font-semibold text-slate-800">
                    Kamu belum punya history booking.
                  </p>
                  <p className="mt-1 text-sm text-slate-600">
                    Coba mulai dari layanan populer kami dan rasakan pengalaman pertama di
                    Emica Salon & Beauty.
                  </p>
                  <Link
                    to="/booking"
                    className="mt-4 inline-flex items-center justify-center rounded-full bg-linear-to-r from-brand-primary to-brand-primary-deep px-4 py-2 text-sm font-semibold text-white shadow-[var(--brand-shadow-md)] transition hover:brightness-110"
                  >
                    Mulai Booking Pertama
                  </Link>
                </div>
              ) : (
                recentBookings.map((b) => (
                  <article
                    key={b.id}
                    className="flex flex-col gap-3 rounded-2xl border border-brand-border-subtle bg-white p-5 sm:flex-row sm:items-center sm:justify-between"
                    onClick={() => handleOpenBookingDetail(b)}
                  >
                    <div className="space-y-1">
                      <p className="text-xs font-semibold uppercase tracking-[0.16em] text-slate-500">
                        {formatDatePretty(b.date)}
                      </p>
                      <h3 className="text-sm font-semibold text-slate-900 sm:text-base">
                        {b.itemType}: {b.itemName}
                      </h3>
                      <p className="text-xs text-slate-600">
                        {b.branch}
                      </p>
                    </div>
                    <div className="flex items-center gap-3">
                      <span
                        className={`inline-flex items-center rounded-full border px-3 py-1 text-xs font-semibold ${statusPillClass(
                          b.status,
                        )}`}
                      >
                        {b.status}
                      </span>
                    </div>
                  </article>
                ))
              )}
            </div>
          </section>
        </div>
      </main>

      {showPointsModal && (
        <div className="fixed inset-0 z-30 flex items-center justify-center bg-slate-900/40 px-4">
          <div className="max-h-[80vh] w-full max-w-md overflow-hidden rounded-3xl bg-white shadow-lg ring-1 ring-brand-border-subtle">
            <div className="flex items-center justify-between border-b border-brand-border-subtle px-5 py-3">
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-brand-primary">
                  Points History (Dummy)
                </p>
                <p className="text-sm font-semibold text-slate-900">
                  Total: {safeMember.points} pts
                </p>
              </div>
              <button
                type="button"
                onClick={() => setShowPointsModal(false)}
                className="rounded-full border border-brand-border-subtle bg-white px-3 py-1 text-xs font-semibold text-slate-700 hover:bg-brand-surface-soft"
              >
                Close
              </button>
            </div>
            <div className="max-h-[60vh] space-y-2 overflow-y-auto px-5 py-4">
              {pointHistory.length === 0 ? (
                <p className="text-sm text-slate-600">
                  Belum ada riwayat earn points. Booking layanan terlebih dahulu untuk mengumpulkan
                  points (dummy).
                </p>
              ) : (
                pointHistory.map((item) => (
                  <div
                    key={item.id}
                    className="flex items-center justify-between rounded-2xl border border-brand-border-subtle bg-brand-surface-soft px-3 py-2 text-xs"
                  >
                    <div className="min-w-0">
                      <p className="font-semibold text-slate-800">
                        {formatDatePretty(item.date)}
                      </p>
                      <p className="mt-0.5 truncate text-slate-600">
                        {item.source} ({item.type === 'earn' ? 'Earn' : 'Redeem'})
                      </p>
                    </div>
                    <p
                      className={`ml-3 shrink-0 font-semibold ${
                        item.type === 'earn' ? 'text-emerald-600' : 'text-brand-primary'
                      }`}
                    >
                      {item.type === 'earn' ? '+' : '-'}
                      {item.points} pts
                    </p>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>
      )}

      {selectedBooking && (
        <div className="fixed inset-0 z-30 flex items-center justify-center bg-slate-900/40 px-4">
          <div className="w-full max-w-md rounded-3xl bg-white shadow-lg ring-1 ring-brand-border-subtle">
            <div className="flex items-center justify-between border-b border-brand-border-subtle px-5 py-3">
              <p className="text-sm font-semibold text-slate-900">Detail Booking (Dummy)</p>
              <button
                type="button"
                onClick={handleCloseBookingDetail}
                className="rounded-full border border-brand-border-subtle bg-white px-3 py-1 text-xs font-semibold text-slate-700 hover:bg-brand-surface-soft"
              >
                Close
              </button>
            </div>
            <div className="space-y-2 px-5 py-4 text-sm text-slate-700">
              <p className="font-semibold">
                {selectedBooking.itemType}: {selectedBooking.itemName}
              </p>
              <p>
                Tanggal:{' '}
                <span className="font-medium">
                  {formatDatePretty(selectedBooking.date)} {selectedBooking.time || ''}
                </span>
              </p>
              <p>
                Cabang:{' '}
                <span className="font-medium">{selectedBooking.branch || 'Semarang Outlet'}</span>
              </p>
              <p>
                Therapist:{' '}
                <span className="font-medium">
                  {selectedBooking.therapist || 'Terapis belum ditentukan'}
                </span>
              </p>
              <p>
                Status:{' '}
                <span
                  className={`inline-flex items-center rounded-full border px-3 py-0.5 text-xs font-semibold ${statusPillClass(
                    selectedBooking.status,
                  )}`}
                >
                  {selectedBooking.status}
                </span>
              </p>
              <p className="mt-2 text-xs text-slate-500">
                Data ini masih dummy untuk keperluan desain dan alur UX. Nanti bisa dihubungkan
                dengan backend booking nyata.
              </p>
            </div>
          </div>
        </div>
      )}

      <Footer />
      <FloatingWhatsAppButton />
    </div>
  )
}

