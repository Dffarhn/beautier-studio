import { useEffect, useMemo, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { packages, services, therapists } from '../home/mockData.js'
import AdminSidebar from './components/AdminSidebar.jsx'
import AdminNavLinks from './components/AdminNavLinks.jsx'
import DashboardPage from './dashboard/DashboardPage.jsx'
import BookingsPage from './bookings/BookingsPage.jsx'
import ServicesPage from './services/ServicesPage.jsx'
import PackagesPage from './packages/PackagesPage.jsx'
import TherapistsPage from './therapists/TherapistsPage.jsx'
import MemberPage from './member/MemberPage.jsx'
import DiscountPage from './discount/DiscountPage.jsx'
import CustomerPage from './customer/CustomerPage.jsx'
import ServicesDetailPage from './services/ServicesDetailPage.jsx'
import PackagesDetailPage from './packages/PackagesDetailPage.jsx'
import TherapistsDetailPage from './therapists/TherapistsDetailPage.jsx'
import { normalizeArray } from './utils/adminUtils.js'
import { dummyMemberBookings } from '../home/mockData.js'
import { usePageSeo } from '../../seo/usePageSeo.js'

const DUMMY_ADMIN_STORAGE_KEY = 'dummyAdminLoggedIn'
const DUMMY_MEMBER_PROFILE_STORAGE_KEY = 'dummyMemberProfile'
const DUMMY_MEMBER_BOOKINGS_STORAGE_KEY = 'dummyMemberBookings'

const ADMIN_PAGE_TITLES = {
  dashboard: 'Dashboard',
  bookings: 'Bookings',
  services: 'Services',
  packages: 'Packages',
  therapists: 'Therapists',
  member: 'Member',
  discount: 'Discount',
  customer: 'Customer',
}

export default function AdminPage() {
  const navigate = useNavigate()
  const [adminNavOpen, setAdminNavOpen] = useState(false)
  const [memberProfile, setMemberProfile] = useState(null)
  const [bookings, setBookings] = useState([])
  const [dashboardTimeFilter, setDashboardTimeFilter] = useState('all') // all | today | month | year

  const { page, tab, id } = useParams()
  const activePage =
    page === 'dashboard' ||
    page === 'bookings' ||
    page === 'services' ||
    page === 'packages' ||
    page === 'therapists' ||
    page === 'member' ||
    page === 'discount' ||
    page === 'customer'
      ? page
      : tab === 'dashboard' ||
          tab === 'bookings' ||
          tab === 'services' ||
          tab === 'packages' ||
          tab === 'therapists' ||
          tab === 'member' ||
          tab === 'discount' ||
          tab === 'customer'
        ? tab
      : 'dashboard'

  usePageSeo({
    title: `Admin — ${ADMIN_PAGE_TITLES[activePage] || 'Panel'}`,
    description:
      'Panel admin internal Beautier Studio — tidak untuk indeks mesin pencari.',
    noindex: true,
  })

  const sortedBookings = useMemo(() => {
    const copy = [...bookings]
    copy.sort((a, b) => {
      const da = new Date(a?.date || 0).getTime()
      const db = new Date(b?.date || 0).getTime()
      return db - da
    })
    return copy
  }, [bookings])

  const dashboardBookings = useMemo(() => {
    if (dashboardTimeFilter === 'all') return sortedBookings

    const now = new Date()

    const startEnd = (() => {
      if (dashboardTimeFilter === 'today') {
        const start = new Date(now.getFullYear(), now.getMonth(), now.getDate())
        const end = new Date(
          now.getFullYear(),
          now.getMonth(),
          now.getDate(),
          23,
          59,
          59,
          999,
        )
        return { start, end }
      }

      if (dashboardTimeFilter === 'month') {
        const start = new Date(now.getFullYear(), now.getMonth(), 1)
        const end = new Date(now.getFullYear(), now.getMonth() + 1, 0, 23, 59, 59, 999)
        return { start, end }
      }

      if (dashboardTimeFilter === 'year') {
        const start = new Date(now.getFullYear(), 0, 1)
        const end = new Date(now.getFullYear(), 11, 31, 23, 59, 59, 999)
        return { start, end }
      }

      return null
    })()

    if (!startEnd) return sortedBookings
    const { start, end } = startEnd

    const parseDateKey = (dateKey) => {
      const s = String(dateKey || '')
      const parts = s.split('-').map((p) => Number(p))
      if (parts.length === 3 && parts.every((n) => Number.isFinite(n))) {
        const [y, m, d] = parts
        return new Date(y, m - 1, d).getTime()
      }
      return new Date(s).getTime()
    }

    return sortedBookings.filter((b) => {
      const t = parseDateKey(b?.date)
      if (!Number.isFinite(t)) return false
      return t >= start.getTime() && t <= end.getTime()
    })
  }, [dashboardTimeFilter, sortedBookings])

  const bookingStats = useMemo(() => {
    // Shadow `sortedBookings` so the existing calculation logic stays unchanged,
    // but uses the filtered booking list for time-range selection.
    const sortedBookings = dashboardBookings
    const totalBookings = sortedBookings.length

    const scheduledCount = sortedBookings.filter((b) => {
      const s = String(b.status || '').toLowerCase()
      return s.includes('scheduled') || s.includes('upcoming')
    }).length

    const completedCount = sortedBookings.filter((b) => {
      const s = String(b.status || '').toLowerCase()
      return s.includes('completed')
    }).length

    const itemCount = sortedBookings.reduce((acc, b) => {
      const key = String(b.itemName || 'Unknown')
      acc[key] = (acc[key] || 0) + 1
      return acc
    }, {})
    const topItemName = Object.entries(itemCount).sort((a, b) => b[1] - a[1])[0]?.[0]

    const dummyRevenue = sortedBookings.reduce((sum, b) => {
      if (b.itemType === 'Service') {
        const match = services.find(
          (svc) =>
            svc.name.toLowerCase() === String(b.itemName).toLowerCase(),
        )
        return match?.price ? sum + match.price : sum
      }
      if (b.itemType === 'Package') {
        const match = packages.find(
          (pkg) =>
            pkg.name.toLowerCase() === String(b.itemName).toLowerCase(),
        )
        return match?.price ? sum + match.price : sum
      }
      return sum
    }, 0)

    const recentBookings = sortedBookings.slice(0, 5)

    const serviceCount = services.length
    const packageCount = packages.length
    const therapistCount = therapists.length

    const bookingFrequencyByDateMap = sortedBookings.reduce((acc, b) => {
      const dateKey = String(b.date || 'Unknown')
      acc[dateKey] = (acc[dateKey] || 0) + 1
      return acc
    }, {})

    const bookingFrequencyEntries = Object.entries(
      bookingFrequencyByDateMap,
    ).sort((a, b) => {
      return new Date(a[0] || 0).getTime() - new Date(b[0] || 0).getTime()
    })

    const bookingFrequencyEntriesLast = bookingFrequencyEntries.slice(
      Math.max(0, bookingFrequencyEntries.length - 7),
    )

    const bookingFrequencyChart = {
      labels: bookingFrequencyEntriesLast.map((e) => e[0]),
      values: bookingFrequencyEntriesLast.map((e) => e[1]),
    }

    const timeToMinutes = (t) => {
      const str = String(t || '')
      const parts = str.split(':')
      if (parts.length < 2) return 0
      const hh = Number(parts[0]) || 0
      const mm = Number(parts[1]) || 0
      return hh * 60 + mm
    }

    const todayKey = sortedBookings[0]?.date || null

    const revenueByDateMap = sortedBookings.reduce((acc, b) => {
      const dateKey = String(b.date || 'Unknown')
      let price = 0
      if (b.itemType === 'Service') {
        const match = services.find(
          (svc) => svc.name.toLowerCase() === String(b.itemName).toLowerCase(),
        )
        price = match?.price || 0
      } else if (b.itemType === 'Package') {
        const match = packages.find(
          (pkg) => pkg.name.toLowerCase() === String(b.itemName).toLowerCase(),
        )
        price = match?.price || 0
      }
      acc[dateKey] = (acc[dateKey] || 0) + price
      return acc
    }, {})

    const revenueToday = todayKey ? revenueByDateMap[String(todayKey)] || 0 : 0
    const bookingsToday = todayKey
      ? bookingFrequencyByDateMap[String(todayKey)] || 0
      : 0

    const completionRate =
      totalBookings > 0 ? completedCount / totalBookings : 0

    const serviceCounts = sortedBookings
      .filter((b) => b.itemType === 'Service')
      .reduce((acc, b) => {
        const key = String(b.itemName || 'Unknown')
        acc[key] = (acc[key] || 0) + 1
        return acc
      }, {})
    const mostPopularService =
      Object.entries(serviceCounts).sort((a, b) => b[1] - a[1])[0]?.[0] ||
      null

    const therapistStats = sortedBookings.reduce((acc, b) => {
      const name = String(b.therapist || 'Unknown')
      if (!acc[name]) {
        acc[name] = { therapist: name, bookingsCount: 0, revenue: 0 }
      }
      acc[name].bookingsCount += 1

      let price = 0
      if (b.itemType === 'Service') {
        const match = services.find(
          (svc) => svc.name.toLowerCase() === String(b.itemName).toLowerCase(),
        )
        price = match?.price || 0
      } else if (b.itemType === 'Package') {
        const match = packages.find(
          (pkg) => pkg.name.toLowerCase() === String(b.itemName).toLowerCase(),
        )
        price = match?.price || 0
      }

      acc[name].revenue += price
      return acc
    }, {})

    const therapistRanking = Object.values(therapistStats).sort(
      (a, b) => b.revenue - a.revenue,
    )
    const topTherapist = therapistRanking[0]?.therapist || null

    // Upcoming bookings: today + nearest schedule
    const scheduledBookings = sortedBookings
      .filter((b) => {
        const s = String(b.status || '').toLowerCase()
        return s.includes('scheduled') || s.includes('upcoming')
      })
      .sort((a, b) => {
        const da = new Date(a?.date || 0).getTime()
        const db = new Date(b?.date || 0).getTime()
        if (da !== db) return da - db
        return timeToMinutes(a?.time) - timeToMinutes(b?.time)
      })

    const upcomingToday = todayKey
      ? scheduledBookings.filter((b) => String(b.date) === String(todayKey))
      : []
    const upcomingLater = scheduledBookings.filter((b) => String(b.date) !== String(todayKey))
    const upcomingBookings = [...upcomingToday, ...upcomingLater].slice(0, 7)

    const pieEntries = Object.entries(serviceCounts).sort((a, b) => b[1] - a[1])
    const pieTop = pieEntries.slice(0, 5)
    const pieRest = pieEntries.slice(5)
    const otherValue = pieRest.reduce((sum, e) => sum + e[1], 0)
    const servicePieData = [
      ...pieTop.map(([name, value]) => ({ name, value })),
    ]
    if (otherValue > 0) {
      servicePieData.push({ name: 'Other', value: otherValue })
    }

    const chartLabels = bookingFrequencyChart.labels

    const chartBookingsValues = bookingFrequencyChart.values

    const chartRevenueValues = chartLabels.map((lbl) => {
      const price = revenueByDateMap[String(lbl)] || 0
      return price
    })

    // Dummy web visits but aligned with booking date labels.
    const baseVisits = 900 + completedCount * 120 + totalBookings * 60
    const webVisitsDaily = chartLabels.map((_, idx) => {
      const variance = [120, 80, 150, 40, 220, 170, 260][idx] ?? 100
      const trend = 30 * idx
      const v = baseVisits + variance + trend + completedCount * 10
      return Math.max(100, Math.round(v))
    })

    const webVisitsTotal = webVisitsDaily.reduce((a, b) => a + b, 0)
    const webVisitsAvg = Math.round(webVisitsTotal / webVisitsDaily.length)

    const chartVisitsValues = webVisitsDaily

    const emptySlotsToday = Math.max(0, 12 - bookingsToday)
    const lowBookingsToday = bookingsToday < 3

    const bookingFrequencyChartForUI = {
      labels: chartLabels,
      values: chartBookingsValues,
    }

    return {
      totalBookings,
      scheduledCount,
      completedCount,
      topItemName,
      dummyRevenue,
      recentBookings,
      serviceCount,
      packageCount,
      therapistCount,
      bookingFrequencyChart: bookingFrequencyChartForUI,
      chartLabels,
      chartBookingsValues,
      chartRevenueValues,
      chartVisitsValues,
      revenueToday,
      bookingsToday,
      completionRate,
      topTherapist,
      mostPopularService,
      upcomingBookings,
      servicePieData,
      therapistRanking,
      webVisitsDaily,
      webVisitsTotal,
      webVisitsAvg,
      lowBookingsToday,
      emptySlotsToday,
    }
  }, [dashboardBookings])

  useEffect(() => {
    try {
      const loggedIn = window.localStorage.getItem(DUMMY_ADMIN_STORAGE_KEY)
      if (loggedIn !== 'true') navigate('/')

      const rawProfile = window.localStorage.getItem(
        DUMMY_MEMBER_PROFILE_STORAGE_KEY,
      )
      if (rawProfile) {
        const parsed = JSON.parse(rawProfile)
        setMemberProfile(parsed || null)
      } else {
        setMemberProfile(null)
      }

      const rawBookings = window.localStorage.getItem(
        DUMMY_MEMBER_BOOKINGS_STORAGE_KEY,
      )
      if (rawBookings) {
        const parsedBookings = JSON.parse(rawBookings)
        const arr = normalizeArray(parsedBookings)
        // If localStorage is missing/empty or dummy format outdated, fallback to dummy data.
        const hasTimeAndTherapist =
          arr.length > 0 &&
          typeof arr[0]?.time === 'string' &&
          typeof arr[0]?.therapist === 'string'
        setBookings(arr.length > 0 && hasTimeAndTherapist ? arr : dummyMemberBookings)
      } else {
        setBookings(dummyMemberBookings)
      }
    } catch {
      navigate('/')
    }
  }, [navigate])

  useEffect(() => {
    if (!adminNavOpen) return

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') setAdminNavOpen(false)
    }

    window.addEventListener('keydown', handleKeyDown)
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    return () => {
      window.removeEventListener('keydown', handleKeyDown)
      document.body.style.overflow = prevOverflow
    }
  }, [adminNavOpen])

  const handleAdminLogout = () => {
    try {
      window.localStorage.setItem(DUMMY_ADMIN_STORAGE_KEY, 'false')
    } catch {
      // ignore
    }
    navigate('/')
  }

  const safeMember = memberProfile || {
    name: 'Member',
    initial: 'M',
    tier: 'Gold',
    memberId: 'MB-001',
    points: 250,
  }

  const mobilePageTitle =
    ADMIN_PAGE_TITLES[activePage] || 'Admin'

  return (
    <div className="flex min-h-screen flex-col bg-[color:var(--brand-base-2)]">
      <header className="sticky top-0 z-40 flex items-center justify-between gap-3 border-b border-pink-100/60 bg-[#FFF7F9]/95 px-3 py-3 backdrop-blur-md lg:hidden">
        <div className="min-w-0">
          <p className="text-xs font-semibold uppercase tracking-wide text-[#BE123C]">
            Admin
          </p>
          <p className="truncate text-sm font-semibold text-slate-900">
            {mobilePageTitle}
          </p>
        </div>
        <button
          type="button"
          aria-expanded={adminNavOpen}
          aria-controls="admin-mobile-drawer-nav"
          onClick={() => setAdminNavOpen((open) => !open)}
          className="inline-flex h-10 shrink-0 items-center justify-center rounded-full border border-pink-200 bg-white/80 px-4 text-sm font-semibold text-slate-800 shadow-sm transition hover:border-[#BE123C]/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F9A8D4] focus-visible:ring-offset-2"
        >
          {adminNavOpen ? 'Close' : 'Menu'}
        </button>
      </header>

      <div className="flex flex-1 flex-col gap-4 px-3 py-4 sm:px-6 lg:flex-row lg:gap-6 lg:px-8 lg:py-6">
        <AdminSidebar onLogout={handleAdminLogout} />

        <section className="min-w-0 flex-1 pb-10">
          {page === 'services' && id && (
            <ServicesDetailPage
              service={services.find((s) => s.id === id) || null}
              packages={packages}
              sortedBookings={sortedBookings}
            />
          )}
          {page === 'packages' && id && (
            <PackagesDetailPage
              pkg={packages.find((p) => p.id === id) || null}
              services={services}
              sortedBookings={sortedBookings}
            />
          )}
          {page === 'therapists' && id && (
            <TherapistsDetailPage
              therapist={therapists.find((t) => t.id === id) || null}
              services={services}
              packages={packages}
              sortedBookings={sortedBookings}
            />
          )}
          {activePage === 'dashboard' && (
            <DashboardPage
              bookingStats={bookingStats}
              timeFilter={dashboardTimeFilter}
              onTimeFilterChange={setDashboardTimeFilter}
            />
          )}
          {activePage === 'bookings' && (
            <BookingsPage sortedBookings={sortedBookings} safeMember={safeMember} />
          )}
          {activePage === 'services' && !id && (
            <ServicesPage services={services} sortedBookings={sortedBookings} />
          )}
          {activePage === 'packages' && !id && (
            <PackagesPage packages={packages} sortedBookings={sortedBookings} />
          )}
          {activePage === 'therapists' && !id && (
            <TherapistsPage
              therapists={therapists}
              sortedBookings={sortedBookings}
              services={services}
              packages={packages}
            />
          )}
          {activePage === 'member' && <MemberPage safeMember={safeMember} />}
          {activePage === 'discount' && !id && <DiscountPage />}
          {activePage === 'customer' && !id && <CustomerPage />}
        </section>
      </div>

      {adminNavOpen && (
        <div className="fixed inset-0 z-[100] lg:hidden">
          <button
            type="button"
            className="absolute inset-0 bg-slate-950/30 backdrop-blur-sm"
            aria-label="Close menu"
            onClick={() => setAdminNavOpen(false)}
          />
          <div
            role="dialog"
            aria-modal="true"
            aria-label="Admin navigation menu"
            className="absolute left-0 top-0 flex h-full w-80 max-w-[85vw] flex-col gap-4 overflow-hidden rounded-r-3xl border border-pink-100/60 bg-[#FFF7F9]/98 p-4 pb-[max(1rem,env(safe-area-inset-bottom))] shadow-xl shadow-pink-200/30 backdrop-blur-md"
          >
            <div className="flex items-center justify-between gap-2 border-b border-pink-100/60 pb-3">
              <div className="min-w-0">
                <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#BE123C]">
                  Admin Dummy
                </p>
                <p className="text-sm font-semibold text-slate-900">Menu</p>
              </div>
              <button
                type="button"
                onClick={() => setAdminNavOpen(false)}
                aria-label="Close menu"
                className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-pink-200 bg-white/80 text-slate-700 transition hover:border-[#BE123C]/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F9A8D4]"
              >
                <svg
                  className="h-5 w-5"
                  viewBox="0 0 20 20"
                  fill="currentColor"
                  aria-hidden="true"
                >
                  <path
                    fillRule="evenodd"
                    d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z"
                    clipRule="evenodd"
                  />
                </svg>
              </button>
            </div>

            <div className="flex min-h-0 flex-1 flex-col overflow-y-auto">
              <AdminNavLinks
                id="admin-mobile-drawer-nav"
                onNavigate={() => setAdminNavOpen(false)}
              />
            </div>

            <button
              type="button"
              onClick={() => {
                setAdminNavOpen(false)
                handleAdminLogout()
              }}
              className="mt-auto w-full rounded-xl border border-pink-200 bg-white/70 px-3 py-2 text-sm font-semibold text-[#BE123C] shadow-sm transition hover:bg-[#FFF7F9]"
            >
              Logout Admin
            </button>
          </div>
        </div>
      )}
    </div>
  )
}

