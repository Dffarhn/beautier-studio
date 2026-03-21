import { useState } from 'react'
import {
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  PieChart,
  Pie,
  Cell,
} from 'recharts'
import { formatStatusPillClass } from '../utils/adminUtils.js'

const CHART_MODES = [
  { id: 'revenue', label: 'Revenue' },
  { id: 'bookings', label: 'Bookings' },
  { id: 'visits', label: 'Visits' },
]

function formatRp(value) {
  const n = Number(value || 0)
  return `Rp ${n.toLocaleString('id-ID')}`
}

function timeToLabel(dateKey) {
  // Keep it simple for dummy: show "YYYY-MM-DD" as-is.
  return String(dateKey)
}

export default function DashboardPage({
  bookingStats,
  timeFilter,
  onTimeFilterChange,
}) {
  const [mode, setMode] = useState('revenue')

  const chartLabels = bookingStats?.chartLabels ?? []
  const chartBookingsValues = bookingStats?.chartBookingsValues ?? []
  const chartRevenueValues = bookingStats?.chartRevenueValues ?? []
  const chartVisitsValues = bookingStats?.chartVisitsValues ?? []

  const chartData = chartLabels.map((label, idx) => {
    const revenueValue = chartRevenueValues[idx] ?? 0
    const bookingsValue = chartBookingsValues[idx] ?? 0
    const visitsValue = chartVisitsValues[idx] ?? 0

    const value =
      mode === 'revenue' ? revenueValue : mode === 'bookings' ? bookingsValue : visitsValue

    return { label: timeToLabel(label), value }
  })

  const completionRate = bookingStats?.completionRate ?? 0
  const completionPct = Math.round(completionRate * 100)
  const completionGood = completionPct >= 70

  const revenueToday = bookingStats?.revenueToday ?? 0
  const bookingsToday = bookingStats?.bookingsToday ?? 0
  const topTherapist = bookingStats?.topTherapist || '-'
  const mostPopularService = bookingStats?.mostPopularService || '-'

  const upcomingBookings = bookingStats?.upcomingBookings ?? []
  const servicePieData = bookingStats?.servicePieData ?? []

  const therapistRanking = bookingStats?.therapistRanking ?? []
  const lowBookingsToday = bookingStats?.lowBookingsToday ?? false
  const emptySlotsToday = bookingStats?.emptySlotsToday ?? 0

  const chartTickFormatter = (v) => {
    if (mode === 'revenue') return formatRp(v).replace('Rp ', 'Rp ')
    return String(v)
  }

  const tooltipFormatter = (value) => {
    if (mode === 'revenue') return formatRp(value)
    return String(value)
  }

  const pieColors = [
    'var(--brand-primary)',
    'var(--brand-primary-deep)',
    'var(--brand-gradient-mid)',
    'var(--brand-ring)',
    'var(--brand-base-3)',
    'var(--brand-base-1)',
  ]

  const pieTopList = servicePieData.filter((d) => d.name !== 'Other').slice(0, 5)

  const timeOptions = [
    { id: 'all', label: 'All time' },
    { id: 'today', label: 'Today' },
    { id: 'month', label: 'This month' },
    { id: 'year', label: 'This year' },
  ]

  return (
    <div className="space-y-4">
      {/* TOP TIME FILTER */}
      <div className="rounded-3xl border border-brand-border-subtle/70 bg-white/70 p-4 shadow-sm">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-slate-500">
              Time filter
            </p>
            <p className="mt-1 text-sm font-semibold text-slate-900">
              {timeOptions.find((t) => t.id === timeFilter)?.label || 'All time'}
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-end gap-2">
            {timeOptions.map((t) => {
              const active = t.id === timeFilter
              return (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => onTimeFilterChange(t.id)}
                  className={`rounded-full px-4 py-2 text-sm font-semibold transition ${
                    active
                      ? 'bg-linear-to-r from-brand-primary to-brand-primary-deep text-white shadow-[var(--brand-shadow-md)]'
                      : 'bg-white/70 text-slate-700 hover:bg-white'
                  }`}
                  aria-pressed={active}
                >
                  {t.label}
                </button>
              )
            })}
          </div>
        </div>
      </div>

      {/* 1) TOP SUMMARY */}
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
        <div
          className="rounded-3xl border border-brand-border-subtle bg-white p-4 shadow-sm"
          role="group"
          aria-label="Revenue metric"
        >
          <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-slate-500">
            Revenue today
          </p>
          <p className="mt-2 text-xl font-semibold text-brand-primary">
            {formatRp(revenueToday)}
          </p>
        </div>

        <div className="rounded-3xl border border-brand-border-subtle bg-white p-4 shadow-sm">
          <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-slate-500">
            Bookings today
          </p>
          <p className="mt-2 text-xl font-semibold text-brand-primary">
            {bookingsToday}
          </p>
        </div>

        <div
          className={`rounded-3xl border p-4 shadow-sm ${
            completionGood
              ? 'border-emerald-200 bg-emerald-50'
              : 'border-brand-border bg-brand-surface-soft'
          }`}
        >
          <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-slate-600">
            Completion rate
          </p>
          <p
            className={`mt-2 text-xl font-semibold ${
              completionGood ? 'text-emerald-700' : 'text-brand-primary'
            }`}
          >
            {completionPct}%
          </p>
        </div>

        <div className="rounded-3xl border border-brand-border-subtle bg-white p-4 shadow-sm">
          <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-slate-500">
            Top therapist
          </p>
          <p className="mt-2 text-base font-semibold text-slate-900">
            {topTherapist}
          </p>
          <p className="mt-1 text-[11px] font-semibold text-slate-500">
            By revenue (dummy)
          </p>
        </div>

        <div className="rounded-3xl border border-brand-border-subtle bg-white p-4 shadow-sm">
          <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-slate-500">
            Most popular service
          </p>
          <p className="mt-2 text-base font-semibold text-slate-900">
            {mostPopularService}
          </p>
          <p className="mt-1 text-[11px] font-semibold text-slate-500">
            By bookings (dummy)
          </p>
        </div>
      </div>

      {/* 2) MAIN CHART HERO */}
      <div className="rounded-3xl border border-brand-border-subtle/70 bg-white/70 p-4 shadow-sm">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-brand-primary">
              Business performance
            </p>
            <h2 className="mt-1 text-lg font-semibold text-slate-900 sm:text-xl">
              Revenue / Bookings / Visits
            </h2>
            <p className="mt-1 text-sm text-slate-600">
              Primary insight chart (dummy).
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-end gap-2">
            <div className="inline-flex rounded-2xl border border-brand-border-subtle bg-brand-surface-soft p-1">
              {CHART_MODES.map((m) => {
                const active = m.id === mode
                return (
                  <button
                    key={m.id}
                    type="button"
                    onClick={() => setMode(m.id)}
                    className={`rounded-xl px-3 py-2 text-sm font-semibold transition ${
                      active
                        ? 'bg-linear-to-r from-brand-primary to-brand-primary-deep text-white shadow-[var(--brand-shadow-md)]'
                        : 'text-slate-700 hover:bg-white'
                    }`}
                    aria-pressed={active}
                  >
                    {m.label}
                  </button>
                )
              })}
            </div>
          </div>
        </div>

        <div className="mt-4 h-[220px] w-full min-h-[220px] rounded-2xl bg-brand-surface-soft p-2 sm:h-[300px] sm:min-h-[300px]">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={chartData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis
                dataKey="label"
                tick={{ fontSize: 11 }}
                interval="preserveStartEnd"
              />
              <YAxis
                tick={{ fontSize: 11 }}
                tickFormatter={chartTickFormatter}
              />
              <Tooltip
                labelFormatter={(label) => String(label)}
                formatter={(value) => [tooltipFormatter(value), mode]}
              />
              <Line
                type="monotone"
                dataKey="value"
                stroke="var(--brand-primary)"
                strokeWidth={3}
                dot={false}
                activeDot={{ r: 6 }}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* 3) SECONDARY GRID (2 columns) */}
      <div className="grid gap-4 lg:grid-cols-2">
        {/* LEFT: Upcoming bookings */}
        <div className="rounded-3xl border border-brand-border-subtle/70 bg-white p-4 shadow-sm">
          <div className="flex items-end justify-between gap-3">
            <div>
              <h3 className="text-lg font-semibold text-slate-900">
                Upcoming bookings
              </h3>
              <p className="mt-1 text-sm text-slate-600">
                Today + nearest schedule (dummy).
              </p>
            </div>
            <div className="text-[11px] font-semibold text-brand-primary">
              {upcomingBookings.length ? `${upcomingBookings.length} items` : 'No data'}
            </div>
          </div>

          <div className="mt-4 space-y-2">
            {upcomingBookings.length === 0 ? (
              <div className="rounded-2xl border border-brand-border-subtle bg-brand-surface-soft p-4 text-sm text-slate-600">
                Belum ada jadwal booking dummy.
              </div>
            ) : (
              upcomingBookings.slice(0, 7).map((b) => (
                <article
                  key={b.id}
                  className="flex flex-col gap-2 rounded-2xl border border-brand-border-subtle bg-brand-surface-soft p-4 sm:flex-row sm:items-start sm:justify-between"
                >
                  <div className="min-w-0">
                    <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-slate-500">
                      {b.date} • {b.time}
                    </p>
                    <p className="mt-1 truncate text-sm font-semibold text-slate-900">
                      {b.itemType}: {b.itemName}
                    </p>
                    <p className="mt-1 text-xs text-slate-600">
                      {b.therapist} • {b.branch}
                    </p>
                  </div>

                  <span
                    className={`inline-flex items-center rounded-full border px-3 py-1 text-xs font-semibold ${formatStatusPillClass(
                      b.status,
                    )}`}
                  >
                    {b.status}
                  </span>
                </article>
              ))
            )}
          </div>
        </div>

        {/* RIGHT: Distribution / Top services */}
        <div className="rounded-3xl border border-brand-border-subtle/70 bg-white p-4 shadow-sm">
          <h3 className="text-lg font-semibold text-slate-900">
            Top services distribution
          </h3>
          <p className="mt-1 text-sm text-slate-600">
            Pie chart (dummy) based on service bookings.
          </p>

          <div className="mt-4 flex flex-col gap-4">
            <div className="h-[200px] w-full min-h-[200px] rounded-2xl bg-brand-surface-soft p-2 sm:h-[240px] sm:min-h-[240px]">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={servicePieData}
                    dataKey="value"
                    nameKey="name"
                    innerRadius={60}
                    outerRadius={95}
                    paddingAngle={2}
                    labelLine={false}
                  >
                    {servicePieData.map((entry, idx) => (
                      <Cell
                        key={`${entry.name}-${idx}`}
                        fill={pieColors[idx % pieColors.length]}
                      />
                    ))}
                  </Pie>
                  <Tooltip
                    formatter={(v) => `${v} bookings`}
                    labelFormatter={(label) => String(label)}
                  />
                </PieChart>
              </ResponsiveContainer>
            </div>

            <div className="space-y-2">
              {pieTopList.length === 0 ? (
                <div className="rounded-2xl border border-brand-border-subtle bg-brand-surface-soft p-4 text-sm text-slate-600">
                  Tidak ada data service.
                </div>
              ) : (
                pieTopList.map((d, idx) => (
                  <div
                    key={`${d.name}-${idx}`}
                    className="flex items-center justify-between gap-3 rounded-2xl border border-brand-border-subtle bg-white px-3 py-2"
                  >
                    <div className="flex min-w-0 items-center gap-2">
                      <span
                        className="inline-block h-2.5 w-2.5 rounded-full"
                        style={{ background: pieColors[idx % pieColors.length] }}
                      />
                      <p className="truncate text-sm font-semibold text-slate-900">
                        {d.name}
                      </p>
                    </div>
                    <p className="text-sm font-semibold text-brand-primary">{d.value}</p>
                  </div>
                ))
              )}
              {servicePieData.length > 5 && (
                <p className="text-[11px] font-semibold text-slate-500">
                  Includes Other segments
                </p>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* 4) PERFORMANCE SECTION */}
      <div className="rounded-3xl border border-brand-border-subtle/70 bg-white p-4 shadow-sm">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <h3 className="text-lg font-semibold text-slate-900">
              Performance: Top therapists
            </h3>
            <p className="mt-1 text-sm text-slate-600">
              Ranking by revenue (dummy). Use it to decide promotions.
            </p>
          </div>

          {lowBookingsToday && (
            <div className="rounded-2xl border border-brand-border bg-brand-surface-soft px-4 py-3">
              <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-slate-600">
                Alert
              </p>
              <p className="mt-1 text-sm font-semibold text-brand-primary">
                Low bookings today
              </p>
              <p className="mt-1 text-xs font-semibold text-slate-600">
                Empty slots: {emptySlotsToday}
              </p>
            </div>
          )}
        </div>

        <div className="mt-4 overflow-hidden rounded-2xl border border-brand-border-subtle bg-brand-surface-soft">
          <div className="divide-y divide-brand-border-subtle/70">
            {therapistRanking.length === 0 ? (
              <div className="p-4 text-sm text-slate-600">
                No therapist booking data (dummy).
              </div>
            ) : (
              therapistRanking.slice(0, 5).map((t, idx) => (
                <div
                  key={`${t.therapist}-${idx}`}
                  className="flex flex-wrap items-center justify-between gap-3 p-4"
                >
                  <div className="flex items-center gap-3">
                    <div
                      className={`flex h-11 w-11 items-center justify-center rounded-2xl text-sm font-bold ${
                        idx === 0
                          ? 'bg-linear-to-r from-brand-primary to-brand-primary-deep text-white'
                          : 'bg-white text-slate-700 ring-1 ring-brand-border-subtle'
                      }`}
                    >
                      {String(t.therapist || '?').slice(0, 1).toUpperCase()}
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-slate-900">
                        {t.therapist}
                      </p>
                      <p className="text-[11px] font-semibold text-slate-500">
                        {t.bookingsCount} bookings
                      </p>
                    </div>
                  </div>

                  <div className="text-right">
                    <p
                      className={`text-sm font-semibold ${
                        idx === 0 ? 'text-emerald-700' : 'text-slate-900'
                      }`}
                    >
                      {formatRp(t.revenue)}
                    </p>
                    <p className="text-[11px] font-semibold text-slate-500">
                      Revenue (dummy)
                    </p>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

