import { useEffect, useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { dummyMemberBookings, dummyUsers } from '../home/mockData.js'
import { usePageSeo } from '../../seo/usePageSeo.js'

const DUMMY_MEMBER_STORAGE_KEY = 'dummyMemberLoggedIn'
const DUMMY_MEMBER_PROFILE_STORAGE_KEY = 'dummyMemberProfile'
const DUMMY_MEMBER_BOOKINGS_STORAGE_KEY = 'dummyMemberBookings'

const DUMMY_ADMIN_STORAGE_KEY = 'dummyAdminLoggedIn'

const DUMMY_MEMBER_TIERS_STORAGE_KEY = 'dummyMemberTiers'
const DUMMY_USER_MEMBERSHIP_OVERRIDES_STORAGE_KEY =
  'dummyUserMembershipOverrides'
const DUMMY_SELECTED_USER_ID_STORAGE_KEY = 'dummySelectedUserId'

function safeParseJSON(value, fallback) {
  try {
    const parsed = JSON.parse(value)
    return parsed ?? fallback
  } catch {
    return fallback
  }
}

function getInitialFromName(name) {
  const n = String(name || '').trim()
  return n ? n.slice(0, 1).toUpperCase() : 'M'
}

export default function LoginPage() {
  const navigate = useNavigate()

  usePageSeo({
    title: 'Login member & admin',
    description:
      'Masuk ke akun demo member atau admin Beautier Studio (staging / MVP).',
    noindex: true,
  })

  const [selectedDummyUserId, setSelectedDummyUserId] = useState(
    dummyUsers[0]?.id || '',
  )

  useEffect(() => {
    try {
      const stored = window.localStorage.getItem(
        DUMMY_SELECTED_USER_ID_STORAGE_KEY,
      )
      if (stored && dummyUsers.some((u) => u.id === stored)) {
        setSelectedDummyUserId(stored)
      }
    } catch {
      // ignore
    }
  }, [])

  const selectedUser = useMemo(() => {
    return dummyUsers.find((u) => u.id === selectedDummyUserId) || dummyUsers[0]
  }, [selectedDummyUserId])

  const handleMemberLogin = () => {
    try {
      const rawOverrides = window.localStorage.getItem(
        DUMMY_USER_MEMBERSHIP_OVERRIDES_STORAGE_KEY,
      )
      const overrides = safeParseJSON(rawOverrides, {}) || {}
      const assignedTierId = overrides?.[selectedUser?.memberId]?.tierId

      const rawTiers = window.localStorage.getItem(DUMMY_MEMBER_TIERS_STORAGE_KEY)
      const tiers = safeParseJSON(rawTiers, []) || []
      const assignedTier =
        Array.isArray(tiers) && assignedTierId
          ? tiers.find((t) => t.id === assignedTierId) || null
          : null

      const tierName = assignedTier?.name || selectedUser?.tier || 'Gold'
      const points = Number(assignedTier?.defaultPoints ?? selectedUser?.points ?? 0)

      const profile = {
        name: selectedUser?.name || 'Member',
        initial: getInitialFromName(selectedUser?.name),
        tier: tierName,
        memberId: selectedUser?.memberId || 'MB-001',
        points,
        userId: selectedUser?.id,
      }

      // Switch sessions: member login disables admin dummy.
      window.localStorage.setItem(DUMMY_ADMIN_STORAGE_KEY, 'false')
      window.localStorage.setItem(DUMMY_MEMBER_STORAGE_KEY, 'true')
      window.localStorage.setItem(
        DUMMY_MEMBER_PROFILE_STORAGE_KEY,
        JSON.stringify(profile),
      )
      window.localStorage.setItem(
        DUMMY_MEMBER_BOOKINGS_STORAGE_KEY,
        JSON.stringify(dummyMemberBookings),
      )
    } catch {
      // ignore
    }

    navigate('/memberarea')
  }

  const handleAdminLogin = () => {
    try {
      // Switch sessions: admin login disables member dummy.
      window.localStorage.setItem(DUMMY_ADMIN_STORAGE_KEY, 'true')
      window.localStorage.setItem(DUMMY_MEMBER_STORAGE_KEY, 'false')
      window.localStorage.removeItem(DUMMY_MEMBER_PROFILE_STORAGE_KEY)
      window.localStorage.removeItem(DUMMY_MEMBER_BOOKINGS_STORAGE_KEY)
    } catch {
      // ignore
    }

    navigate('/admin')
  }

  return (
    <div className="min-h-screen bg-[#FFF7F9] px-4 py-10 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-3xl space-y-6">
        <div className="rounded-3xl border border-pink-100/60 bg-white/70 p-6 backdrop-blur">
          <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#BE123C]">
            Dummy Login
          </p>
          <h1 className="mt-2 text-2xl font-semibold text-slate-900">
            Masuk sebagai Admin atau Member
          </h1>
          <p className="mt-2 text-sm text-slate-600">
            Pilih role di bawah. Tier/points member akan mengikuti assign dari admin (dummy).
          </p>
        </div>

        <div className="grid gap-4 lg:grid-cols-2">
          <div className="rounded-3xl border border-pink-100 bg-white p-6">
            <h2 className="text-lg font-semibold text-slate-900">Admin</h2>
            <p className="mt-2 text-sm text-slate-600">
              Untuk buka halaman control panel dummy.
            </p>
            <button
              type="button"
              onClick={handleAdminLogin}
              className="mt-4 inline-flex w-full items-center justify-center rounded-full bg-linear-to-r from-[#BE123C] to-[#9D174D] px-4 py-2 text-sm font-semibold text-white shadow-sm shadow-pink-300/60 transition hover:brightness-110"
            >
              Masuk Admin (Dummy)
            </button>
          </div>

          <div className="rounded-3xl border border-pink-100 bg-white p-6">
            <h2 className="text-lg font-semibold text-slate-900">Member</h2>
            <p className="mt-2 text-sm text-slate-600">
              Untuk buka member area dummy dan lihat tier/points.
            </p>

            <label className="mt-4 block">
              <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-slate-500">
                Pilih user dummy
              </p>
              <select
                value={selectedDummyUserId}
                onChange={(e) => {
                  setSelectedDummyUserId(e.target.value)
                  try {
                    window.localStorage.setItem(
                      DUMMY_SELECTED_USER_ID_STORAGE_KEY,
                      e.target.value,
                    )
                  } catch {
                    // ignore
                  }
                }}
                className="mt-2 w-full rounded-xl border border-pink-100 bg-[#FFF7F9] px-3 py-2 text-sm text-slate-900 outline-none focus:border-[#BE123C]/50"
              >
                {dummyUsers.map((u) => (
                  <option key={u.id} value={u.id}>
                    {u.name} ({u.tier})
                  </option>
                ))}
              </select>
            </label>

            <button
              type="button"
              onClick={handleMemberLogin}
              className="mt-4 inline-flex w-full items-center justify-center rounded-full border border-pink-200 bg-white px-4 py-2 text-sm font-semibold text-[#BE123C] shadow-sm transition hover:bg-[#FFF7F9]"
            >
              Masuk Member (Dummy)
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

