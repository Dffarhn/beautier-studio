import { useEffect, useMemo, useRef, useState } from 'react'
import { NavLink, useNavigate } from 'react-router-dom'
import { dummyUsers } from './mockData.js'

const DUMMY_MEMBER_STORAGE_KEY = 'dummyMemberLoggedIn'
const DUMMY_MEMBER_PROFILE_STORAGE_KEY = 'dummyMemberProfile'
const DUMMY_MEMBER_BOOKINGS_STORAGE_KEY = 'dummyMemberBookings'
const DUMMY_ADMIN_STORAGE_KEY = 'dummyAdminLoggedIn'

export default function Navbar() {
  const navigate = useNavigate()

  const defaultMember = useMemo(() => {
    const u = dummyUsers[0]
    const name = u?.name || 'Member'
    const initial = name.trim().slice(0, 1).toUpperCase() || 'M'
    return {
      name,
      initial,
      tier: u?.tier || 'Gold',
      memberId: u?.memberId || 'MB-001',
      points: Number(u?.points ?? 0),
      userId: u?.id,
    }
  }, [])

  const [member, setMember] = useState(defaultMember)

  const [isMemberLoggedIn, setIsMemberLoggedIn] = useState(false)
  const [memberMenuOpen, setMemberMenuOpen] = useState(false)
  const memberMenuRef = useRef(null)

  const [isAdminLoggedIn, setIsAdminLoggedIn] = useState(false)

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  useEffect(() => {
    try {
      const stored = window.localStorage.getItem(DUMMY_MEMBER_STORAGE_KEY)
      setIsMemberLoggedIn(stored === 'true')

      // Load member profile (dummy) if exists.
      if (stored === 'true') {
        const rawProfile = window.localStorage.getItem(
          DUMMY_MEMBER_PROFILE_STORAGE_KEY,
        )
        if (rawProfile) {
          const parsed = JSON.parse(rawProfile)
          if (parsed && typeof parsed.name === 'string') {
            const name = parsed.name
            const initial = name.trim().slice(0, 1).toUpperCase() || 'M'
            setMember({
              ...defaultMember,
              ...parsed,
              initial,
            })
          } else {
            setMember(defaultMember)
          }
        } else {
          setMember(defaultMember)
        }
      } else {
        setMember(defaultMember)
      }
    } catch {
      setIsMemberLoggedIn(false)
      setMember(defaultMember)
    }
  }, [defaultMember])

  useEffect(() => {
    try {
      const stored = window.localStorage.getItem(DUMMY_ADMIN_STORAGE_KEY)
      setIsAdminLoggedIn(stored === 'true')
    } catch {
      setIsAdminLoggedIn(false)
    }
  }, [])

  useEffect(() => {
    if (!mobileMenuOpen) return

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') setMobileMenuOpen(false)
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [mobileMenuOpen])

  useEffect(() => {
    if (!mobileMenuOpen) return

    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.body.style.overflow = prevOverflow
    }
  }, [mobileMenuOpen])

  useEffect(() => {
    if (!memberMenuOpen) return

    const handlePointerDown = (event) => {
      const el = memberMenuRef.current
      if (!el) return
      if (el.contains(event.target)) return
      setMemberMenuOpen(false)
    }

    document.addEventListener('pointerdown', handlePointerDown)
    return () => {
      document.removeEventListener('pointerdown', handlePointerDown)
    }
  }, [memberMenuOpen])

  const handleDummyLoginRedirect = () => {
    navigate('/login')
  }

  const handleLogout = () => {
    try {
      window.localStorage.setItem(DUMMY_MEMBER_STORAGE_KEY, 'false')
      window.localStorage.removeItem(DUMMY_MEMBER_PROFILE_STORAGE_KEY)
      window.localStorage.removeItem(DUMMY_MEMBER_BOOKINGS_STORAGE_KEY)
    } catch {
      // ignore
    }
    setIsMemberLoggedIn(false)
    setMemberMenuOpen(false)
    setMember(defaultMember)
    navigate('/')
  }

  const handleAdminLogout = () => {
    try {
      window.localStorage.setItem(DUMMY_ADMIN_STORAGE_KEY, 'false')
    } catch {
      // ignore
    }
    setIsAdminLoggedIn(false)
    navigate('/')
  }

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-[60] border-b border-[color:var(--brand-base-3)]/60 bg-[color:var(--brand-base-2)]/70 backdrop-blur-md">
        <nav className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => {
              setMemberMenuOpen(false)
              setMobileMenuOpen((v) => !v)
            }}
            aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileMenuOpen}
            className="relative z-[70] inline-flex h-10 w-10 items-center justify-center rounded-full border border-[color:var(--brand-base-3)]/70 bg-white/70 backdrop-blur transition hover:border-[#BE123C]/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F9A8D4] focus-visible:ring-offset-2 focus-visible:ring-offset-[color:var(--brand-base-2)] md:hidden"
          >
            {mobileMenuOpen ? (
              <svg
                className="h-5 w-5 text-slate-700"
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
            ) : (
              <svg
                className="h-5 w-5 text-slate-700"
                viewBox="0 0 20 20"
                fill="currentColor"
                aria-hidden="true"
              >
                <path
                  fillRule="evenodd"
                  d="M3 5a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0 5a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0 5a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1z"
                  clipRule="evenodd"
                />
              </svg>
            )}
          </button>

          <div className="flex h-9 w-9 items-center justify-center overflow-hidden rounded-full bg-[color:var(--brand-base-2)] shadow-sm shadow-pink-200/80 ring-1 ring-[color:var(--brand-base-3)]/60">
            <img
              src="/logo.png"
              alt="Beautier Studio logo"
              className="h-9 w-9 object-contain"
            />
          </div>
          <div className="flex flex-col leading-tight">
            <span className="text-sm font-semibold tracking-wide text-slate-900">
              Beautier Studio
            </span>
            <span className="text-xs text-slate-500">Start your beauty era</span>
            <span className="text-[11px] tracking-wide text-slate-500">
              Simple • Beauty • Elegant
            </span>
          </div>
        </div>

        <div className="hidden items-center gap-8 text-sm font-medium text-slate-600 md:flex">
          <NavLink
            to="/"
            className={({ isActive }) =>
              `transition-colors ${isActive ? 'text-[#BE123C]' : 'hover:text-[#BE123C]'}`
            }
          >
            Home
          </NavLink>
          <NavLink
            to="/services"
            className={({ isActive }) =>
              `transition-colors ${isActive ? 'text-[#BE123C]' : 'hover:text-[#BE123C]'}`
            }
          >
            Services
          </NavLink>
          <NavLink
            to="/packages"
            className={({ isActive }) =>
              `transition-colors ${isActive ? 'text-[#BE123C]' : 'hover:text-[#BE123C]'}`
            }
          >
            Packages
          </NavLink>
          <NavLink
            to="/therapists"
            className={({ isActive }) =>
              `transition-colors ${isActive ? 'text-[#BE123C]' : 'hover:text-[#BE123C]'}`
            }
          >
            Therapist
          </NavLink>
          <NavLink
            to="/contact"
            className={({ isActive }) =>
              `transition-colors ${isActive ? 'text-[#BE123C]' : 'hover:text-[#BE123C]'}`
            }
          >
            Contact
          </NavLink>
        </div>

        <div className="flex items-center gap-3">
          <NavLink
            to="/booking"
            className="inline-flex items-center justify-center rounded-full bg-linear-to-r from-[#BE123C] to-[#9D174D] px-4 py-2 text-sm font-semibold text-white shadow-sm shadow-pink-300/60 transition hover:brightness-110 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F9A8D4] focus-visible:ring-offset-2 focus-visible:ring-offset-[#FFF7F9]"
          >
            Book Now
          </NavLink>

          <div className="hidden items-center gap-3 md:flex">
            {isAdminLoggedIn ? (
              <button
                type="button"
                onClick={handleAdminLogout}
                className="inline-flex items-center justify-center rounded-full border border-[color:var(--brand-base-3)]/70 bg-white/70 px-4 py-2 text-sm font-semibold text-slate-700 shadow-sm backdrop-blur transition hover:border-[#BE123C]/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F9A8D4] focus-visible:ring-offset-2 focus-visible:ring-offset-[color:var(--brand-base-2)]"
              >
                Logout Admin
              </button>
            ) : (
              !isMemberLoggedIn && (
                <button
                  type="button"
                  onClick={handleDummyLoginRedirect}
                  className="inline-flex items-center justify-center rounded-full border border-[color:var(--brand-base-3)]/70 bg-white/70 px-4 py-2 text-sm font-semibold text-slate-700 shadow-sm backdrop-blur transition hover:border-[#BE123C]/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F9A8D4] focus-visible:ring-offset-2 focus-visible:ring-offset-[color:var(--brand-base-2)]"
                >
                  Login (Dummy)
                </button>
              )
            )}

            {isMemberLoggedIn ? (
              <div className="relative" ref={memberMenuRef}>
                <button
                  type="button"
                  onClick={() => setMemberMenuOpen((v) => !v)}
                  aria-expanded={memberMenuOpen}
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-[color:var(--brand-base-3)]/70 bg-white/70 px-4 py-2 text-sm font-semibold text-slate-700 shadow-sm backdrop-blur transition hover:border-[#BE123C]/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F9A8D4] focus-visible:ring-offset-2 focus-visible:ring-offset-[color:var(--brand-base-2)]"
                >
                  <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-linear-to-r from-[#BE123C] to-[#9D174D] text-[11px] font-semibold text-white">
                    {member.initial}
                  </span>
                  <span className="hidden sm:inline">Member</span>
                  <span className="inline sm:hidden">M</span>
                  <svg
                    className="h-4 w-4 text-slate-600"
                    viewBox="0 0 20 20"
                    fill="currentColor"
                    aria-hidden="true"
                  >
                    <path
                      fillRule="evenodd"
                      d="M5.23 7.21a.75.75 0 011.06.02L10 11.168l3.71-3.938a.75.75 0 011.08 1.04l-4.24 4.5a.75.75 0 01-1.08 0l-4.24-4.5a.75.75 0 01.02-1.06z"
                      clipRule="evenodd"
                    />
                  </svg>
                </button>

                {memberMenuOpen && (
                  <div className="absolute right-0 z-50 mt-2 w-56 overflow-hidden rounded-xl border border-[color:var(--brand-base-3)]/60 bg-white shadow-lg shadow-pink-200/40">
                    <div className="border-b border-[color:var(--brand-base-3)]/60 bg-[color:var(--brand-base-2)] px-4 py-3">
                      <p className="text-xs font-semibold text-slate-500">
                        Welcome
                      </p>
                      <p className="mt-0.5 text-sm font-semibold text-slate-900">
                        {member.name}
                      </p>
                      <div className="mt-2 flex items-center justify-between text-[11px] text-slate-600">
                        <span className="font-semibold text-slate-700">
                          {member.tier}
                        </span>
                        <span>{member.points} pts</span>
                      </div>
                    </div>

                    <div className="p-2">
                      <NavLink
                        to="/memberarea"
                        onClick={() => setMemberMenuOpen(false)}
                        className="flex items-center justify-between rounded-lg px-3 py-2 text-sm font-medium text-slate-700 hover:bg-[color:var(--brand-base-2)] hover:text-[#BE123C]"
                      >
                        <span>My Bookings</span>
                        <span className="text-xs font-semibold text-slate-400">
                          Dummy
                        </span>
                      </NavLink>

                      <NavLink
                        to="/memberarea"
                        onClick={() => setMemberMenuOpen(false)}
                        className="mt-1 flex w-full items-center justify-between rounded-lg px-3 py-2 text-sm font-medium text-slate-700 hover:bg-[color:var(--brand-base-2)] hover:text-[#BE123C]"
                      >
                        <span>Profile</span>
                        <span className="text-xs font-semibold text-slate-400">
                          Dummy
                        </span>
                      </NavLink>

                      <button
                        type="button"
                        onClick={handleLogout}
                        className="mt-1 flex w-full items-center justify-between rounded-lg px-3 py-2 text-sm font-semibold text-[#BE123C] hover:bg-[color:var(--brand-base-2)]"
                      >
                        <span>Logout</span>
                        <span className="text-xs font-semibold text-[#BE123C]">
                          Exit
                        </span>
                      </button>
                    </div>
                  </div>
                )}
              </div>
            ) : null}
          </div>
        </div>
      </nav>
    </header>

    {mobileMenuOpen && (
      <div className="fixed inset-0 z-[70] md:hidden">
        <div
          className="absolute inset-0 bg-slate-950/20 backdrop-blur-sm"
          onClick={() => setMobileMenuOpen(false)}
        />

        <div className="absolute left-0 top-0 h-full w-80 max-w-[85vw] overflow-hidden rounded-r-3xl border border-[color:var(--brand-base-3)]/60 bg-[color:var(--brand-base-2)]/95 backdrop-blur-md shadow-xl shadow-pink-200/30">
          <div className="flex items-center justify-between border-b border-[color:var(--brand-base-3)]/60 bg-[color:var(--brand-base-2)] px-4 py-4">
            <div className="flex items-center gap-2">
              <div className="flex h-9 w-9 items-center justify-center overflow-hidden rounded-full bg-[color:var(--brand-base-2)] shadow-sm shadow-pink-200/80 ring-1 ring-[color:var(--brand-base-3)]/60">
                <img
                  src="/logo.png"
                  alt="Beautier Studio logo"
                  className="h-9 w-9 object-contain"
                />
              </div>
              <div className="leading-tight">
                <div className="text-sm font-semibold tracking-wide text-slate-900">
                  Beautier Studio
                </div>
                <div className="text-xs text-slate-500">Start your beauty era</div>
                <div className="text-[11px] tracking-wide text-slate-500">
                  Simple • Beauty • Elegant
                </div>
              </div>
            </div>

            <button
              type="button"
              onClick={() => setMobileMenuOpen(false)}
              aria-label="Close menu"
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[color:var(--brand-base-3)]/70 bg-white/70 backdrop-blur transition hover:border-[#BE123C]/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F9A8D4] focus-visible:ring-offset-2 focus-visible:ring-offset-[color:var(--brand-base-2)]"
            >
              <svg
                className="h-5 w-5 text-slate-700"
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

          <div className="flex h-[calc(100%-76px)] flex-col overflow-y-auto p-4">
            <div className="space-y-3">
              <NavLink
                to="/"
                onClick={() => setMobileMenuOpen(false)}
                className={({ isActive }) =>
                  `block rounded-xl px-3 py-2 text-sm font-semibold transition ${
                    isActive
                      ? 'text-[#BE123C] bg-[#FFF7F9] ring-1 ring-pink-100'
                      : 'text-slate-700 hover:text-[#BE123C] hover:bg-white/60'
                  }`
                }
              >
                Home
              </NavLink>
              <NavLink
                to="/services"
                onClick={() => setMobileMenuOpen(false)}
                className={({ isActive }) =>
                  `block rounded-xl px-3 py-2 text-sm font-semibold transition ${
                    isActive
                      ? 'text-[#BE123C] bg-[#FFF7F9] ring-1 ring-pink-100'
                      : 'text-slate-700 hover:text-[#BE123C] hover:bg-white/60'
                  }`
                }
              >
                Services
              </NavLink>
              <NavLink
                to="/packages"
                onClick={() => setMobileMenuOpen(false)}
                className={({ isActive }) =>
                  `block rounded-xl px-3 py-2 text-sm font-semibold transition ${
                    isActive
                      ? 'text-[#BE123C] bg-[#FFF7F9] ring-1 ring-pink-100'
                      : 'text-slate-700 hover:text-[#BE123C] hover:bg-white/60'
                  }`
                }
              >
                Packages
              </NavLink>
              <NavLink
                to="/therapists"
                onClick={() => setMobileMenuOpen(false)}
                className={({ isActive }) =>
                  `block rounded-xl px-3 py-2 text-sm font-semibold transition ${
                    isActive
                      ? 'text-[#BE123C] bg-[#FFF7F9] ring-1 ring-pink-100'
                      : 'text-slate-700 hover:text-[#BE123C] hover:bg-white/60'
                  }`
                }
              >
                Therapist
              </NavLink>
              <NavLink
                to="/contact"
                onClick={() => setMobileMenuOpen(false)}
                className={({ isActive }) =>
                  `block rounded-xl px-3 py-2 text-sm font-semibold transition ${
                    isActive
                      ? 'text-[#BE123C] bg-[#FFF7F9] ring-1 ring-pink-100'
                      : 'text-slate-700 hover:text-[#BE123C] hover:bg-white/60'
                  }`
                }
              >
                Contact
              </NavLink>
            </div>

            <div className="mt-6 space-y-3 border-t border-[color:var(--brand-base-3)]/60 pt-4">
              <NavLink
                to="/booking"
                onClick={() => setMobileMenuOpen(false)}
                className="inline-flex items-center justify-center rounded-full bg-linear-to-r from-[#BE123C] to-[#9D174D] px-6 py-3 text-sm font-semibold text-white shadow-sm shadow-pink-300/60 transition hover:brightness-110 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F9A8D4] focus-visible:ring-offset-2 focus-visible:ring-offset-[#FFF7F9]"
              >
                Book Now
              </NavLink>

              {isAdminLoggedIn ? (
                <button
                  type="button"
                  onClick={() => {
                    setMobileMenuOpen(false)
                    handleAdminLogout()
                  }}
                  className="inline-flex w-full items-center justify-center rounded-full border border-[color:var(--brand-base-3)]/70 bg-white/70 px-4 py-2 text-sm font-semibold text-slate-700 shadow-sm backdrop-blur transition hover:border-[#BE123C]/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F9A8D4] focus-visible:ring-offset-2 focus-visible:ring-offset-[color:var(--brand-base-2)]"
                >
                  Logout Admin
                </button>
              ) : !isMemberLoggedIn ? (
                <button
                  type="button"
                  onClick={() => {
                    setMobileMenuOpen(false)
                    handleDummyLoginRedirect()
                  }}
                  className="inline-flex w-full items-center justify-center rounded-full border border-[color:var(--brand-base-3)]/70 bg-white/70 px-4 py-2 text-sm font-semibold text-slate-700 shadow-sm backdrop-blur transition hover:border-[#BE123C]/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F9A8D4] focus-visible:ring-offset-2 focus-visible:ring-offset-[color:var(--brand-base-2)]"
                >
                  Login (Dummy)
                </button>
              ) : (
                <div className="space-y-2">
                  <NavLink
                    to="/memberarea"
                    onClick={() => setMobileMenuOpen(false)}
                    className="flex w-full items-center justify-between rounded-xl bg-white/70 px-4 py-2 text-sm font-semibold text-slate-700 shadow-sm backdrop-blur ring-1 ring-pink-100 transition hover:text-[#BE123C] hover:ring-[#BE123C]/30"
                  >
                    <span>My Bookings</span>
                    <span className="text-[11px] font-semibold text-slate-400">Dummy</span>
                  </NavLink>
                  <NavLink
                    to="/memberarea"
                    onClick={() => setMobileMenuOpen(false)}
                    className="flex w-full items-center justify-between rounded-xl bg-white/70 px-4 py-2 text-sm font-semibold text-slate-700 shadow-sm backdrop-blur ring-1 ring-pink-100 transition hover:text-[#BE123C] hover:ring-[#BE123C]/30"
                  >
                    <span>Profile</span>
                    <span className="text-[11px] font-semibold text-slate-400">Dummy</span>
                  </NavLink>
                  <button
                    type="button"
                    onClick={() => {
                      setMobileMenuOpen(false)
                      handleLogout()
                    }}
                    className="flex w-full items-center justify-between rounded-xl px-4 py-2 text-sm font-semibold text-[#BE123C] shadow-sm backdrop-blur transition hover:bg-white/60 ring-1 ring-pink-100"
                  >
                    <span>Logout</span>
                    <span className="text-[11px] font-semibold text-[#BE123C]">Exit</span>
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    )}
    </>
  )
}

