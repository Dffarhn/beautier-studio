export function normalizeArray(raw) {
  return Array.isArray(raw) ? raw : []
}

export function formatStatusPillClass(status) {
  const s = (status || '').toLowerCase()
  if (s.includes('completed')) {
    return 'border-emerald-200 bg-emerald-50 text-emerald-700'
  }
  if (s.includes('scheduled') || s.includes('upcoming')) {
    return 'border-brand-border bg-brand-surface-soft text-brand-primary'
  }
  return 'border-brand-border-subtle bg-white text-slate-700'
}

