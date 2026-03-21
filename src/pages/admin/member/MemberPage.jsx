import { useEffect, useMemo, useState } from 'react'
import { dummyUsers } from '../../home/mockData.js'

const DUMMY_MEMBER_STORAGE_KEY = 'dummyMemberLoggedIn'
const DUMMY_MEMBER_PROFILE_STORAGE_KEY = 'dummyMemberProfile'
const DUMMY_MEMBER_TIERS_STORAGE_KEY = 'dummyMemberTiers'
const DUMMY_USER_MEMBERSHIP_OVERRIDES_STORAGE_KEY =
  'dummyUserMembershipOverrides'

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

function normalizeText(value) {
  return String(value || '').toLowerCase().trim()
}

export default function MemberPage({ safeMember }) {
  const [isMemberLoggedIn, setIsMemberLoggedIn] = useState(false)
  const [tiers, setTiers] = useState(DEFAULT_TIERS)

  const [editingTierId, setEditingTierId] = useState(null)
  const [tierName, setTierName] = useState('')
  const [tierDefaultPoints, setTierDefaultPoints] = useState(0)
  const [tierDescription, setTierDescription] = useState('')
  const [membershipOverrides, setMembershipOverrides] = useState({})
  const [selectedTierByMemberId, setSelectedTierByMemberId] = useState({})
  const [memberSearch, setMemberSearch] = useState('')

  useEffect(() => {
    setIsMemberLoggedIn(
      window.localStorage.getItem(DUMMY_MEMBER_STORAGE_KEY) === 'true',
    )
  }, [])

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
    const raw = window.localStorage.getItem(
      DUMMY_USER_MEMBERSHIP_OVERRIDES_STORAGE_KEY,
    )
    const loaded = safeParseJSON(raw, null)
    setMembershipOverrides(
      loaded && typeof loaded === 'object' && !Array.isArray(loaded) ? loaded : {},
    )
  }, [])

  useEffect(() => {
    // Prepare dropdown selections for all dummy users.
    const next = {}
    const defaultTierId = tiers[0]?.id || null

    for (const user of dummyUsers) {
      const overrideTierId = membershipOverrides?.[user.memberId]?.tierId
      const overrideOk = tiers.some((t) => t.id === overrideTierId)
      const byName =
        tiers.find((t) => normalizeText(t.name) === normalizeText(user.tier))?.id ||
        null

      next[user.memberId] = overrideOk ? overrideTierId : byName || defaultTierId
    }

    setSelectedTierByMemberId(next)
  }, [membershipOverrides, tiers])

  const filteredDummyUsers = useMemo(() => {
    const q = normalizeText(memberSearch)
    if (!q) return dummyUsers

    return dummyUsers.filter((u) => {
      const haystack = [u.name, u.memberId, u.email, u.tier]
        .filter(Boolean)
        .join(' ')
      return normalizeText(haystack).includes(q)
    })
  }, [memberSearch])

  const editingTier = useMemo(() => {
    if (!editingTierId) return null
    return tiers.find((t) => t.id === editingTierId) || null
  }, [editingTierId, tiers])

  useEffect(() => {
    if (!editingTier) {
      setTierName('')
      setTierDefaultPoints(0)
      setTierDescription('')
      return
    }

    setTierName(editingTier.name)
    setTierDefaultPoints(Number(editingTier.defaultPoints ?? 0))
    setTierDescription(editingTier.description || '')
  }, [editingTier])

  const persistTiers = (nextTiers) => {
    setTiers(nextTiers)
    window.localStorage.setItem(
      DUMMY_MEMBER_TIERS_STORAGE_KEY,
      JSON.stringify(nextTiers),
    )
  }

  const handleStartAdd = () => {
    setEditingTierId(null)
    setTierName('')
    setTierDefaultPoints(0)
    setTierDescription('')
  }

  const handleStartEdit = (tierId) => {
    setEditingTierId(tierId)
  }

  const handleDeleteTier = (tierId) => {
    const ok = window.confirm('Hapus tier member ini? (dummy)')
    if (!ok) return

    const next = tiers.filter((t) => t.id !== tierId)
    persistTiers(next.length > 0 ? next : DEFAULT_TIERS)
    setEditingTierId(null)
  }

  const handleSaveTier = () => {
    const name = String(tierName || '').trim()
    const id =
      slugify(name) || slugify(String(tierDefaultPoints)) || Date.now().toString()
    const defaultPoints = Number(tierDefaultPoints) || 0
    const description = String(tierDescription || '').trim()

    if (!name) {
      window.alert('Nama tier wajib diisi.')
      return
    }

    if (editingTierId) {
      const next = tiers.map((t) =>
        t.id === editingTierId ? { ...t, id: id || t.id, name, defaultPoints, description } : t,
      )
      persistTiers(next)
      setEditingTierId(null)
      window.alert('Tier berhasil diupdate (dummy).')
      return
    }

    const exists = tiers.some((t) => normalizeText(t.name) === normalizeText(name))
    if (exists) {
      window.alert('Tier dengan nama ini sudah ada.')
      return
    }

    persistTiers([
      ...tiers,
      {
        id,
        name,
        defaultPoints,
        description,
      },
    ])
    window.alert('Tier berhasil ditambahkan (dummy).')
    handleStartAdd()
  }

  const handleSaveAssignments = () => {
    try {
      const nextOverrides = {}

      for (const user of dummyUsers) {
        const chosenTierId = selectedTierByMemberId?.[user.memberId] || null
        if (!chosenTierId) continue
        nextOverrides[user.memberId] = { tierId: chosenTierId }
      }

      window.localStorage.setItem(
        DUMMY_USER_MEMBERSHIP_OVERRIDES_STORAGE_KEY,
        JSON.stringify(nextOverrides),
      )
      setMembershipOverrides(nextOverrides)

      // If the member dummy is currently logged-in, update its profile too.
      if (isMemberLoggedIn && safeMember?.memberId) {
        const loggedInMemberId = safeMember.memberId
        const loggedInUser =
          dummyUsers.find((u) => u.memberId === loggedInMemberId) || null
        const loggedInOverride = nextOverrides[loggedInMemberId] || null

        if (loggedInUser && loggedInOverride?.tierId) {
          const chosenTier = tiers.find((t) => t.id === loggedInOverride.tierId)
          if (chosenTier) {
            const safeName = loggedInUser.name || safeMember.name || 'Member'
            const safeInitial =
              (safeName || '').trim().slice(0, 1).toUpperCase() || 'M'

            window.localStorage.setItem(
              DUMMY_MEMBER_PROFILE_STORAGE_KEY,
              JSON.stringify({
                name: safeName,
                initial: safeInitial,
                tier: chosenTier.name,
                memberId: loggedInMemberId,
                points: Number(chosenTier.defaultPoints ?? 0),
                userId: loggedInUser.id,
              }),
            )
          }
        }
      }

      window.alert('Assignments updated (dummy).')
    } catch {
      window.alert('Failed to update assignments (dummy).')
    }
  }

  return (
    <div className="space-y-6">
      {/* Tier management */}
      <div className="rounded-3xl border border-brand-border-subtle/70 bg-white/70 p-6 backdrop-blur">
        <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-brand-primary">
              Member Types
            </p>
            <h1 className="mt-1 text-2xl font-semibold tracking-tight text-slate-900 sm:text-3xl">
              Atur jenis member (Gold, Premium, dll)
            </h1>
            <p className="mt-2 text-sm text-slate-600">
              Semua perubahan tersimpan di `localStorage` (dummy).
            </p>
          </div>

          <button
            type="button"
            onClick={handleStartAdd}
            className="inline-flex items-center justify-center rounded-full bg-linear-to-r from-brand-primary to-brand-primary-deep px-4 py-2 text-sm font-semibold text-white shadow-[var(--brand-shadow-md)] transition hover:brightness-110"
          >
            + Add Tier
          </button>
        </div>
      </div>

      <div className="grid gap-4 lg:grid-cols-[1fr_0.9fr]">
        {/* List */}
        <div className="rounded-3xl border border-brand-border-subtle bg-white p-5">
          <h2 className="text-lg font-semibold text-slate-900">Daftar Tier</h2>
          <p className="mt-1 text-sm text-slate-600">
            {tiers.length} tier tersimpan
          </p>

          <div className="mt-5 space-y-3">
            {tiers.length === 0 ? (
              <div className="rounded-2xl border border-brand-border-subtle bg-brand-surface-soft p-4 text-sm text-slate-600">
                Belum ada tier member.
              </div>
            ) : (
              tiers.map((t) => (
                <div
                  key={t.id}
                  className="flex flex-col gap-3 rounded-2xl border border-brand-border-subtle bg-brand-surface-soft p-4 sm:flex-row sm:items-start sm:justify-between"
                >
                  <div className="min-w-0">
                    <p className="text-sm font-semibold text-slate-900">{t.name}</p>
                    <p className="mt-1 text-xs font-semibold text-brand-primary">
                      Default points: {Number(t.defaultPoints ?? 0)}
                    </p>
                    {t.description && (
                      <p className="mt-2 line-clamp-2 text-xs text-slate-600">
                        {t.description}
                      </p>
                    )}
                  </div>

                  <div className="flex flex-wrap gap-2">
                    <button
                      type="button"
                      onClick={() => handleStartEdit(t.id)}
                      className="rounded-full border border-brand-border bg-white px-3 py-1 text-xs font-semibold text-brand-primary hover:bg-brand-surface-soft"
                    >
                      Edit
                    </button>
                    <button
                      type="button"
                      onClick={() => handleDeleteTier(t.id)}
                      className="rounded-full border border-brand-border bg-white px-3 py-1 text-xs font-semibold text-brand-primary hover:bg-brand-surface-soft"
                    >
                      Delete
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>

        {/* Form */}
        <div className="rounded-3xl border border-brand-border-subtle bg-white p-5">
          <h2 className="text-lg font-semibold text-slate-900">
            {editingTierId ? 'Edit Tier' : 'Create Tier'}
          </h2>
          <p className="mt-1 text-sm text-slate-600">Isi data tier member.</p>

          <div className="mt-5 space-y-3">
            <label className="block">
              <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-slate-500">
                Tier Name
              </p>
              <input
                value={tierName}
                onChange={(e) => setTierName(e.target.value)}
                className="mt-2 w-full rounded-xl border border-brand-border-subtle bg-brand-surface-soft px-3 py-2 text-sm text-slate-900 outline-none focus:border-brand-primary/50"
                placeholder="Contoh: Gold, Premium, Silver..."
              />
            </label>

            <label className="block">
              <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-slate-500">
                Default Points
              </p>
              <input
                type="number"
                min={0}
                value={tierDefaultPoints}
                onChange={(e) => setTierDefaultPoints(Number(e.target.value))}
                className="mt-2 w-full rounded-xl border border-brand-border-subtle bg-brand-surface-soft px-3 py-2 text-sm text-slate-900 outline-none focus:border-brand-primary/50"
              />
            </label>

            <label className="block">
              <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-slate-500">
                Description
              </p>
              <textarea
                value={tierDescription}
                onChange={(e) => setTierDescription(e.target.value)}
                rows={4}
                className="mt-2 w-full resize-none rounded-xl border border-brand-border-subtle bg-brand-surface-soft px-3 py-2 text-sm text-slate-900 outline-none focus:border-brand-primary/50"
                placeholder="Benefit / catatan tier (dummy)."
              />
            </label>

            <div className="flex flex-wrap gap-2 pt-2">
              <button
                type="button"
                onClick={handleSaveTier}
                className="inline-flex flex-1 items-center justify-center rounded-full bg-linear-to-r from-brand-primary to-brand-primary-deep px-4 py-2 text-sm font-semibold text-white shadow-[var(--brand-shadow-md)] transition hover:brightness-110 disabled:opacity-60"
              >
                {editingTierId ? 'Update Tier' : 'Add Tier'}
              </button>

              <button
                type="button"
                onClick={handleStartAdd}
                className="inline-flex flex-1 items-center justify-center rounded-full border border-brand-border bg-white px-4 py-2 text-sm font-semibold text-brand-primary hover:bg-brand-surface-soft"
              >
                Reset
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Assign tier to dummy users */}
      <div className="rounded-3xl border border-brand-border-subtle bg-white p-5">
        <h2 className="text-lg font-semibold text-slate-900">
          Assign Tier ke Dummy Users
        </h2>
        <p className="mt-1 text-sm text-slate-600">
          Pilih jenis member (tier) untuk setiap user dummy. Saat user itu login dummy, tier-nya mengikuti pilihan ini.
        </p>

        <div className="mt-4 rounded-2xl border border-brand-border-subtle bg-brand-surface-soft p-4">
          <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-slate-500">
            Search by name
          </p>
          <input
            value={memberSearch}
            onChange={(e) => setMemberSearch(e.target.value)}
            placeholder="Cari: nama user (Andini, Bima, ...)"
            className="mt-2 w-full rounded-xl border border-brand-border-subtle bg-white px-3 py-2 text-sm text-slate-900 outline-none focus:border-brand-primary/50"
          />

          <p className="mt-2 text-xs font-semibold text-slate-600">
            Showing {filteredDummyUsers.length} of {dummyUsers.length} users
          </p>

          <button
            type="button"
            onClick={() => setMemberSearch('')}
            className="mt-2 inline-flex items-center justify-center rounded-xl border border-brand-border bg-white px-3 py-1.5 text-xs font-semibold text-brand-primary hover:bg-brand-surface-soft"
          >
            Reset
          </button>
        </div>

        <div className="mt-5 space-y-3">
          {filteredDummyUsers.map((u) => {
            const chosenTierId = selectedTierByMemberId?.[u.memberId]
            const chosenTier = tiers.find((t) => t.id === chosenTierId) || null

            return (
              <div
                key={u.id}
                className="flex flex-col gap-3 rounded-2xl border border-brand-border-subtle bg-brand-surface-soft p-4 sm:flex-row sm:items-center sm:justify-between"
              >
                <div className="min-w-0">
                  <p className="text-sm font-semibold text-slate-900">{u.name}</p>
                  <p className="mt-1 text-xs font-semibold text-brand-primary">
                    {u.memberId} • Current: {chosenTier?.name || '-'}
                  </p>
                  <p className="mt-1 text-xs text-slate-600">
                    Default points: {Number(chosenTier?.defaultPoints ?? 0)}
                  </p>
                </div>

                <label className="w-full sm:w-[240px]">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-slate-500">
                    Pilih tier
                  </p>
                  <select
                    value={chosenTierId || ''}
                    onChange={(e) => {
                      const nextId = e.target.value
                      setSelectedTierByMemberId((prev) => ({
                        ...prev,
                        [u.memberId]: nextId,
                      }))
                    }}
                    className="mt-2 w-full rounded-xl border border-brand-border-subtle bg-white px-3 py-2 text-sm text-slate-900 outline-none focus:border-brand-primary/50"
                  >
                    {tiers.map((t) => (
                      <option key={t.id} value={t.id}>
                        {t.name} (default {Number(t.defaultPoints ?? 0)} pts)
                      </option>
                    ))}
                  </select>
                </label>
              </div>
            )
          })}
        </div>

        <div className="mt-5 flex items-end justify-end">
          <button
            type="button"
            onClick={handleSaveAssignments}
            className="inline-flex items-center justify-center rounded-full bg-linear-to-r from-brand-primary to-brand-primary-deep px-6 py-2 text-sm font-semibold text-white shadow-[var(--brand-shadow-md)] transition hover:brightness-110"
          >
            Save Assignments
          </button>
        </div>
      </div>
    </div>
  )
}

