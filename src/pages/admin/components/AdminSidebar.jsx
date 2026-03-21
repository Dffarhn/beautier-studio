import AdminNavLinks from './AdminNavLinks.jsx'

export default function AdminSidebar({ onLogout }) {
  return (
    <aside className="sticky top-4 hidden h-fit w-[260px] shrink-0 flex-col gap-6 rounded-3xl border border-brand-border-subtle/70 bg-white/70 p-4 backdrop-blur lg:flex lg:flex-col">
      <div>
        <div className="flex items-center gap-3">
          <div className="flex h-12 w-12 items-center justify-center overflow-hidden rounded-2xl bg-brand-surface-soft ring-1 ring-brand-border-subtle">
            <img
              src="/logo.png"
              alt="Logo"
              className="h-8 w-8 object-contain"
            />
          </div>

          <div className="min-w-0">
            <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-brand-primary">
              Admin Dummy
            </p>
            <p className="mt-1 text-sm font-semibold text-slate-900">
              Control Panel
            </p>
          </div>
        </div>

        <p className="mt-2 text-xs text-slate-600">MVP sidebar + content layout</p>
      </div>

      <AdminNavLinks />

      <div className="mt-auto">
        <button
          type="button"
          onClick={onLogout}
          className="w-full rounded-xl border border-brand-border bg-white/70 px-3 py-2 text-sm font-semibold text-brand-primary shadow-sm transition hover:bg-brand-surface-soft"
        >
          Logout Admin
        </button>
      </div>
    </aside>
  )
}
