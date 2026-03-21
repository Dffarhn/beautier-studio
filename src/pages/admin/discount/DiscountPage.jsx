import { useEffect, useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { normalizeArray } from '../utils/adminUtils.js'

const DUMMY_MEMBER_TIERS_STORAGE_KEY = 'dummyMemberTiers'
const DUMMY_DISCOUNTS_STORAGE_KEY = 'dummyDiscounts'

const DEFAULT_TIERS = [
  {
    id: 'gold',
    name: 'Gold',
    defaultPoints: 250,
    description: 'Poin awal & benefit dasar (dummy).',
  },
  {
    id: 'premium',
    name: 'Premium',
    defaultPoints: 500,
    description: 'Lebih banyak poin & benefit tambahan (dummy).',
  },
]

const DEFAULT_DISCOUNTS = [
  {
    id: 'disc-ramadan-gold-15',
    name: 'Ramadan Gold 15%',
    type: 'percent',
    value: 15,
    minTransaction: 200000,
    validFrom: '2026-03-10',
    validTo: '2026-03-30',
    tierIds: ['gold'],
  },
  {
    id: 'disc-premium-nominal-30k',
    name: 'Premium - Rp 30K',
    type: 'nominal',
    value: 30000,
    minTransaction: 500000,
    validFrom: '2026-03-01',
    validTo: '2026-03-25',
    tierIds: ['premium'],
  },
  {
    id: 'disc-all-tier-upcoming-10',
    name: 'Upcoming: All Tier 10%',
    type: 'percent',
    value: 10,
    minTransaction: 150000,
    validFrom: '2026-04-01',
    validTo: '2026-04-30',
    tierIds: ['gold', 'premium'],
  },
  {
    id: 'disc-expired-5',
    name: 'Expired Discount 5%',
    type: 'percent',
    value: 5,
    minTransaction: 100000,
    validFrom: '2026-01-01',
    validTo: '2026-01-31',
    tierIds: ['gold', 'premium'],
  },
]

function safeParseJSON(value, fallback) {
  try {
    const parsed = JSON.parse(value)
    return parsed ?? fallback
  } catch {
    return fallback
  }
}

function slugify(str) {
  return String(str || '')
    .toLowerCase()
    .trim()
    .replace(/\s+/g, '-')
    .replace(/[^a-z0-9-]/g, '')
}

function formatRp(n) {
  const num = typeof n === 'number' ? n : Number(n || 0)
  return `Rp ${num.toLocaleString('id-ID')}`
}

function normalizeText(v) {
  return String(v || '').toLowerCase().trim()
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

export default function DiscountPage() {
  const [tiers, setTiers] = useState(DEFAULT_TIERS)
  const [discounts, setDiscounts] = useState([])

  const [discountName, setDiscountName] = useState('')
  const [discountType, setDiscountType] = useState('percent') // percent | nominal
  const [discountValue, setDiscountValue] = useState(10)
  const [minTransaction, setMinTransaction] = useState(0)
  const [validFrom, setValidFrom] = useState('')
  const [validTo, setValidTo] = useState('')
  const [applicableTierIds, setApplicableTierIds] = useState([])

  const [editingId, setEditingId] = useState(null)

  useEffect(() => {
    const raw = window.localStorage.getItem(DUMMY_MEMBER_TIERS_STORAGE_KEY)
    const loaded = safeParseJSON(raw, null)
    if (Array.isArray(loaded) && loaded.length > 0) {
      setTiers(loaded)
    } else {
      window.localStorage.setItem(
        DUMMY_MEMBER_TIERS_STORAGE_KEY,
        JSON.stringify(DEFAULT_TIERS),
      )
      setTiers(DEFAULT_TIERS)
    }
  }, [])

  useEffect(() => {
    const raw = window.localStorage.getItem(DUMMY_DISCOUNTS_STORAGE_KEY)
    const loaded = safeParseJSON(raw, null)
    const arr = normalizeArray(loaded)
    if (!raw || arr.length === 0) {
      setDiscounts(DEFAULT_DISCOUNTS)
      window.localStorage.setItem(
        DUMMY_DISCOUNTS_STORAGE_KEY,
        JSON.stringify(DEFAULT_DISCOUNTS),
      )
      return
    }

    setDiscounts(arr)
  }, [])

  const editableDiscount = useMemo(() => {
    if (!editingId) return null
    return discounts.find((d) => d.id === editingId) || null
  }, [discounts, editingId])

  useEffect(() => {
    if (!editableDiscount) {
      setDiscountName('')
      setDiscountType('percent')
      setDiscountValue(10)
      setMinTransaction(0)
      setValidFrom('')
      setValidTo('')
      setApplicableTierIds([])
      return
    }

    setDiscountName(editableDiscount.name || '')
    setDiscountType(editableDiscount.type || 'percent')
    setDiscountValue(Number(editableDiscount.value ?? 10))
    setMinTransaction(Number(editableDiscount.minTransaction ?? 0))
    setValidFrom(String(editableDiscount.validFrom || ''))
    setValidTo(String(editableDiscount.validTo || ''))
    setApplicableTierIds(
      Array.isArray(editableDiscount.tierIds) ? editableDiscount.tierIds : [],
    )
  }, [editableDiscount])

  const persistDiscounts = (next) => {
    setDiscounts(next)
    window.localStorage.setItem(DUMMY_DISCOUNTS_STORAGE_KEY, JSON.stringify(next))
  }

  const toggleTier = (tierId) => {
    setApplicableTierIds((prev) => {
      const exists = prev.includes(tierId)
      if (exists) return prev.filter((id) => id !== tierId)
      return [...prev, tierId]
    })
  }

  const handleStartAdd = () => {
    setEditingId(null)
  }

  const handleStartEdit = (id) => {
    setEditingId(id)
  }

  const handleDelete = (id) => {
    const ok = window.confirm('Hapus discount ini? (dummy)')
    if (!ok) return
    const next = discounts.filter((d) => d.id !== id)
    persistDiscounts(next.length ? next : [])
    setEditingId(null)
  }

  const handleSave = () => {
    const name = String(discountName || '').trim()
    const value = Number(discountValue)
    const minT = Number(minTransaction)

    if (!name) {
      window.alert('Nama discount wajib diisi.')
      return
    }

    if (!Number.isFinite(value) || value <= 0) {
      window.alert('Nilai discount wajib > 0.')
      return
    }

    if (!validFrom || !validTo) {
      window.alert('Tanggal berlaku wajib diisi (dari & sampai).')
      return
    }

    const fromT = dateKeyToTime(validFrom)
    const toT = dateKeyToTime(validTo)
    if (!Number.isFinite(fromT) || !Number.isFinite(toT) || fromT > toT) {
      window.alert('Periksa kembali tanggal berlaku.')
      return
    }

    if (!Array.isArray(applicableTierIds) || applicableTierIds.length === 0) {
      window.alert('Pilih minimal 1 tier yang boleh pakai discount.')
      return
    }

    const nextItem = {
      id: editingId || `${Date.now()}-${slugify(name)}`,
      name,
      type: discountType,
      value,
      minTransaction: Number.isFinite(minT) ? minT : 0,
      validFrom,
      validTo,
      tierIds: [...applicableTierIds],
    }

    const normalizedName = normalizeText(nextItem.name)
    const duplicates = editingId
      ? discounts
          .filter((d) => d.id !== editingId)
          .some((d) => normalizeText(d.name) === normalizedName)
      : discounts.some((d) => normalizeText(d.name) === normalizedName)

    if (duplicates) {
      window.alert('Nama discount ini sudah ada.')
      return
    }

    if (editingId) {
      const next = discounts.map((d) => (d.id === editingId ? nextItem : d))
      persistDiscounts(next)
      setEditingId(null)
      window.alert('Discount berhasil diupdate (dummy).')
    } else {
      const next = [nextItem, ...discounts]
      persistDiscounts(next)
      setEditingId(null)
      window.alert('Discount berhasil ditambahkan (dummy).')
    }
  }

  const sortedDiscounts = useMemo(() => {
    const copy = [...discounts]
    copy.sort((a, b) => {
      const ta = dateKeyToTime(a.validFrom)
      const tb = dateKeyToTime(b.validFrom)
      return tb - ta
    })
    return copy
  }, [discounts])

  return (
    <div className="space-y-6">
      <div className="rounded-3xl border border-brand-border-subtle/70 bg-white/70 p-6 backdrop-blur">
        <h1 className="text-2xl font-semibold text-slate-900">
          Discounts Management (Dummy)
        </h1>
        <p className="mt-2 text-sm text-slate-600">
          Buat discount persentase/nominal, minimum transaksi, periode berlaku, dan
          tier member yang boleh pakai.
        </p>
      </div>

      <div className="grid gap-4 lg:grid-cols-[1fr_0.9fr]">
        {/* FORM */}
        <div className="rounded-3xl border border-brand-border-subtle bg-white p-5">
          <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-brand-primary">
                {editingId ? 'Edit Discount' : 'Add Discount'}
              </p>
              <h2 className="mt-1 text-lg font-semibold text-slate-900">
                {editingId ? 'Update info discount' : 'Buat discount baru'}
              </h2>
            </div>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={handleStartAdd}
                className="rounded-full border border-brand-border bg-white px-4 py-2 text-sm font-semibold text-brand-primary hover:bg-brand-surface-soft"
              >
                Reset
              </button>
              <button
                type="button"
                onClick={handleSave}
                className="rounded-full bg-linear-to-r from-brand-primary to-brand-primary-deep px-4 py-2 text-sm font-semibold text-white shadow-[var(--brand-shadow-md)] transition hover:brightness-110"
              >
                {editingId ? 'Save Changes' : '+ Add Discount'}
              </button>
            </div>
          </div>

          <div className="mt-4 space-y-4">
            <label className="block">
              <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-slate-500">
                Nama discount
              </p>
              <input
                value={discountName}
                onChange={(e) => setDiscountName(e.target.value)}
                className="mt-2 w-full rounded-xl border border-brand-border-subtle bg-brand-surface-soft px-3 py-2 text-sm text-slate-900 outline-none focus:border-brand-primary/50"
                placeholder="mis. Ramadan %15"
              />
            </label>

            <div className="grid gap-4 sm:grid-cols-2">
              <label className="block">
                <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-slate-500">
                  Tipe
                </p>
                <select
                  value={discountType}
                  onChange={(e) => setDiscountType(e.target.value)}
                  className="mt-2 w-full rounded-xl border border-brand-border-subtle bg-brand-surface-soft px-3 py-2 text-sm text-slate-900 outline-none focus:border-brand-primary/50"
                >
                  <option value="percent">Persen (%)</option>
                  <option value="nominal">Nominal (Rp)</option>
                </select>
              </label>

              <label className="block">
                <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-slate-500">
                  Nilai
                </p>
                <input
                  type="number"
                  value={discountValue}
                  onChange={(e) => setDiscountValue(e.target.value)}
                  className="mt-2 w-full rounded-xl border border-brand-border-subtle bg-brand-surface-soft px-3 py-2 text-sm text-slate-900 outline-none focus:border-brand-primary/50"
                />
              </label>
            </div>

            <label className="block">
              <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-slate-500">
                Minimum transaksi (Rp)
              </p>
              <input
                type="number"
                value={minTransaction}
                onChange={(e) => setMinTransaction(e.target.value)}
                className="mt-2 w-full rounded-xl border border-brand-border-subtle bg-brand-surface-soft px-3 py-2 text-sm text-slate-900 outline-none focus:border-brand-primary/50"
              />
            </label>

            <div className="grid gap-4 sm:grid-cols-2">
              <label className="block">
                <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-slate-500">
                  Berlaku dari
                </p>
                <input
                  type="date"
                  value={validFrom}
                  onChange={(e) => setValidFrom(e.target.value)}
                  className="mt-2 w-full rounded-xl border border-brand-border-subtle bg-brand-surface-soft px-3 py-2 text-sm text-slate-900 outline-none focus:border-brand-primary/50"
                />
              </label>

              <label className="block">
                <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-slate-500">
                  Berlaku sampai
                </p>
                <input
                  type="date"
                  value={validTo}
                  onChange={(e) => setValidTo(e.target.value)}
                  className="mt-2 w-full rounded-xl border border-brand-border-subtle bg-brand-surface-soft px-3 py-2 text-sm text-slate-900 outline-none focus:border-brand-primary/50"
                />
              </label>
            </div>

            <div className="rounded-2xl border border-brand-border-subtle bg-brand-surface-soft p-4">
              <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-slate-500">
                Tier yang boleh pakai
              </p>
              <div className="mt-3 flex flex-col gap-2 sm:flex-row sm:flex-wrap">
                {tiers.map((t) => {
                  const checked = applicableTierIds.includes(t.id)
                  return (
                    <button
                      key={t.id}
                      type="button"
                      onClick={() => toggleTier(t.id)}
                      className={`rounded-full border px-3 py-1 text-sm font-semibold transition ${
                        checked
                          ? 'border-brand-primary bg-brand-surface-soft text-brand-primary'
                          : 'border-brand-border bg-white/70 text-slate-700 hover:bg-white'
                      }`}
                      aria-pressed={checked}
                    >
                      {t.name}
                    </button>
                  )
                })}
              </div>
              <p className="mt-3 text-xs text-slate-600">
                Tier terpilih: {applicableTierIds.length}
              </p>
            </div>
          </div>
        </div>

        {/* LIST */}
        <div className="rounded-3xl border border-brand-border-subtle bg-white p-5">
          <div className="flex items-center justify-between gap-3">
            <div>
              <h2 className="text-lg font-semibold text-slate-900">Daftar Discounts</h2>
              <p className="mt-1 text-sm text-slate-600">
                {discounts.length} discount tersimpan
              </p>
            </div>
            <div className="text-xs text-slate-600">
              <Link to="/admin/discount" className="hidden">
                dummy
              </Link>
            </div>
          </div>

          <div className="mt-4 space-y-3">
            {sortedDiscounts.length === 0 ? (
              <div className="rounded-2xl border border-brand-border-subtle bg-brand-surface-soft p-4 text-sm text-slate-600">
                Belum ada discount. Tambahkan di panel kiri.
              </div>
            ) : (
              sortedDiscounts.map((d) => {
                const status = getDiscountStatus(d)
                const pill =
                  status === 'Active'
                    ? 'border-emerald-200 bg-emerald-50 text-emerald-700'
                    : status === 'Upcoming'
                      ? 'border-brand-border bg-brand-surface-soft text-brand-primary'
                      : 'border-slate-200 bg-white text-slate-700'

                const applies = (d.tierIds || [])
                  .map((id) => tiers.find((t) => t.id === id)?.name)
                  .filter(Boolean)

                return (
                  <div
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
                          {d.type === 'percent' ? `${d.value}% off` : `- ${formatRp(d.value)}`}
                          {Number(d.minTransaction) > 0 && ` • Min: ${formatRp(d.minTransaction)}`}
                        </p>
                        <p className="mt-1 text-xs font-semibold text-slate-700">
                          {d.validFrom} - {d.validTo}
                        </p>
                        <p className="mt-2 text-xs text-slate-600">
                          Berlaku untuk: {applies.length ? applies.join(', ') : 'Semua'}
                        </p>
                      </div>

                      <div className="flex items-center justify-end gap-2">
                        <button
                          type="button"
                          onClick={() => handleStartEdit(d.id)}
                          className="rounded-full border border-brand-border bg-white px-3 py-1 text-[11px] font-semibold text-brand-primary hover:bg-white"
                        >
                          Edit
                        </button>
                        <button
                          type="button"
                          onClick={() => handleDelete(d.id)}
                          className="rounded-full border border-brand-border bg-white px-3 py-1 text-[11px] font-semibold text-brand-primary hover:bg-white"
                        >
                          Delete
                        </button>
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

