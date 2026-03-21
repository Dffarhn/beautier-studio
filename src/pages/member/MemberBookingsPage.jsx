import { useEffect, useMemo, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import Navbar from '../home/Navbar.jsx'
import Footer from '../home/Footer.jsx'
import FloatingWhatsAppButton from '../home/FloatingWhatsAppButton.jsx'

const DUMMY_MEMBER_STORAGE_KEY = 'dummyMemberLoggedIn'
const DUMMY_MEMBER_PROFILE_STORAGE_KEY = 'dummyMemberProfile'
const DUMMY_MEMBER_BOOKINGS_STORAGE_KEY = 'dummyMemberBookings'

function formatIdCard(member) {
  if (!member?.memberId) return ''
  return member.memberId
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

export default function MemberBookingsPage() {
  const navigate = useNavigate()
  const [member, setMember] = useState(null)
  const [bookings, setBookings] = useState([])

  const sortedBookings = useMemo(() => {
    const copy = [...bookings]
    copy.sort((a, b) => {
      const da = new Date(a.date || 0).getTime()
      const db = new Date(b.date || 0).getTime()
      return db - da
    })
    return copy
  }, [bookings])

  useEffect(() => {
    try {
      const loggedIn =
        window.localStorage.getItem(DUMMY_MEMBER_STORAGE_KEY) === 'true'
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

  return (
    <div className="flex min-h-screen flex-col bg-brand-surface-soft">
      <Navbar />

      <main className="mt-16 flex-1 border-b border-brand-border-subtle/60 bg-brand-surface-soft py-10 sm:py-14">
        <div className="mx-auto max-w-6xl space-y-10 px-4 sm:px-6 lg:px-8">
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
                    History Booking
                  </h1>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <div className="rounded-2xl border border-brand-border-subtle bg-white px-4 py-2">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-slate-500">
                    Member ID
                  </p>
                  <p className="mt-1 text-sm font-semibold text-slate-900">
                    {formatIdCard(safeMember)}
                  </p>
                </div>
                <Link
                  to="/memberarea"
                  className="inline-flex items-center justify-center rounded-full border border-brand-border bg-white px-4 py-2 text-sm font-semibold text-slate-700 shadow-sm transition hover:border-brand-primary/60 hover:bg-brand-surface-soft focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-ring"
                >
                  Kembali
                </Link>
              </div>
            </div>
          </section>

          <section>
            <div className="flex flex-wrap items-end justify-between gap-3">
              <div>
                <h2 className="text-xl font-semibold tracking-tight text-slate-900 sm:text-2xl">
                  Semua booking kamu (dummy)
                </h2>
                <p className="mt-2 text-sm text-slate-600 sm:text-base">
                  Menampilkan semua riwayat dari data dummy MVP.
                </p>
              </div>
              <div className="flex flex-wrap gap-2">
                {sortedBookings.length > 0 ? (
                  <span className="inline-flex items-center rounded-full border border-brand-border-subtle bg-white px-4 py-2 text-sm font-semibold text-slate-700">
                    {sortedBookings.length} booking
                  </span>
                ) : null}
              </div>
            </div>

            <div className="mt-6 space-y-3">
              {sortedBookings.length === 0 ? (
                <div className="rounded-2xl border border-brand-border-subtle bg-white p-5 text-sm text-slate-600">
                  Belum ada history booking.
                </div>
              ) : (
                sortedBookings.map((b) => (
                  <article
                    key={b.id}
                    className="flex flex-col gap-3 rounded-2xl border border-brand-border-subtle bg-white p-5 sm:flex-row sm:items-center sm:justify-between"
                  >
                    <div className="space-y-1">
                      <p className="text-xs font-semibold uppercase tracking-[0.16em] text-slate-500">
                        {b.date}
                      </p>
                      <h3 className="text-sm font-semibold text-slate-900 sm:text-base">
                        {b.itemType}: {b.itemName}
                      </h3>
                      <p className="text-xs text-slate-600">{b.branch}</p>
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

      <Footer />
      <FloatingWhatsAppButton />
    </div>
  )
}

