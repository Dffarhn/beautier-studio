import { NavLink } from 'react-router-dom'

const NAV_ITEMS = [
  { to: '/admin/dashboard', label: 'Dashboard' },
  { to: '/admin/bookings', label: 'Bookings (Inbox)' },
  { to: '/admin/services', label: 'Services' },
  { to: '/admin/packages', label: 'Packages' },
  { to: '/admin/therapists', label: 'Therapists' },
  { to: '/admin/member', label: 'Member' },
  { to: '/admin/discount', label: 'Discount' },
  { to: '/admin/customer', label: 'Customer' },
]

function linkClassName(isActive) {
  return `block w-full rounded-xl border border-brand-border-subtle/70 px-3 py-2 text-left text-sm font-semibold transition border-l-2 ${
    isActive
      ? 'bg-brand-surface-soft text-brand-primary border-l-brand-primary ring-1 ring-brand-ring/60'
      : 'bg-white/70 text-slate-700 hover:bg-brand-surface-soft border-l-transparent'
  }`
}

/**
 * Shared admin navigation. Call onNavigate when a link is chosen (e.g. close mobile drawer).
 */
export default function AdminNavLinks({ onNavigate, id = 'admin-nav-links' }) {
  return (
    <nav id={id} className="flex flex-col gap-2" aria-label="Admin navigation">
      {NAV_ITEMS.map(({ to, label }) => (
        <NavLink
          key={to}
          to={to}
          onClick={() => onNavigate?.()}
          className={({ isActive }) => linkClassName(isActive)}
        >
          {label}
        </NavLink>
      ))}
    </nav>
  )
}
