import { useState } from 'react'
import Navbar from '../home/Navbar.jsx'
import Footer from '../home/Footer.jsx'
import FloatingWhatsAppButton from '../home/FloatingWhatsAppButton.jsx'
import { useBookingStore } from '../../features/booking/store/useBookingStore.js'
import { usePageSeo } from '../../seo/usePageSeo.js'
import { SEO_LOCATION, truncateMetaDescription } from '../../seo/seoConfig.js'
import {
  branches,
  bookingServices,
  bookingTherapists,
  timeSlots,
} from '../../features/booking/mockData.js'

function BranchSelector() {
  const { branch, setBranch } = useBookingStore()

  return (
    <section>
      <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-slate-500">
        Branch
      </p>
      <div className="mt-2 grid gap-2 sm:grid-cols-3">
        {branches.map((b) => {
          const active = branch?.id === b.id
          return (
            <button
              type="button"
              key={b.id}
              onClick={() => setBranch(b)}
              className={`flex flex-col items-start rounded-lg border px-3 py-2 text-left text-xs sm:text-sm ${
                active
                  ? 'border-[#BE123C] bg-[#FFF7F9]'
                  : 'border-pink-100 bg-white hover:border-[#BE123C]/60'
              }`}
            >
              <span className="font-semibold text-slate-900">{b.name}</span>
              <span className="mt-1 text-[11px] text-slate-500">
                {b.address}
              </span>
            </button>
          )
        })}
      </div>
    </section>
  )
}

function MostLovedServices() {
  const { selectedService, setService } = useBookingStore()
  const topServices = bookingServices.slice(0, 2)

  return (
    <section className="mt-6">
      <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-slate-500">
        Most Loved Services
      </p>
      <div className="mt-3 grid gap-3 md:grid-cols-2">
        {topServices.map((svc) => {
          const active = selectedService?.id === svc.id
          return (
            <article
              key={svc.id}
              className={`flex flex-col rounded-xl border bg-white p-3 text-xs shadow-sm transition duration-200 ease-out ${
                active
                  ? 'border-[#BE123C]/50 shadow-pink-200/70 ring-1 ring-[#F9A8D4]/50'
                  : 'border-pink-100 hover:-translate-y-0.5 hover:border-[#BE123C]/40 hover:shadow-pink-200/70'
              }`}
            >
              <p className="font-semibold text-slate-900">{svc.name}</p>
              <p className="mt-1 text-slate-600 line-clamp-2">
                {svc.description}
              </p>
              <p className="mt-2 text-[11px] text-slate-500">
                {svc.durationMinutes} min
              </p>
              <p className="mt-1 text-sm font-semibold text-slate-900">
                Rp {svc.price.toLocaleString('id-ID')}
              </p>
              <button
                type="button"
                onClick={() => setService(svc)}
                className={`mt-3 inline-flex items-center justify-center rounded-md px-3 py-1.5 text-[11px] font-semibold transition duration-150 ease-out ${
                  active
                    ? 'bg-[#BE123C] text-white shadow-sm shadow-pink-300/60'
                    : 'border border-slate-300 bg-white text-slate-800 hover:-translate-y-0.5 hover:border-[#BE123C] active:translate-y-0'
                }`}
              >
                {active ? 'Selected' : 'Select'}
              </button>
            </article>
          )
        })}
      </div>
    </section>
  )
}

function ServiceList() {
  const { selectedService, setService } = useBookingStore()

  return (
    <section className="mt-8">
      <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-slate-500">
        Select a Service
      </p>
      <div className="mt-2 rounded-lg border border-pink-100 bg-white px-3 py-2 text-xs text-slate-500">
        Search (dummy) – ketik apapun tidak memfilter dulu.
      </div>
      <div className="mt-3 grid gap-px rounded-lg border border-pink-100 bg-pink-50 text-xs sm:text-sm">
        {bookingServices.map((svc) => {
          const active = selectedService?.id === svc.id
          return (
            <button
              type="button"
              key={svc.id}
              onClick={() => setService(svc)}
              className={`relative flex items-center justify-between gap-3 bg-white px-3 py-2 text-left transition duration-150 ease-out ${
                active
                  ? 'bg-[#FFF7F9] shadow-sm shadow-pink-200/60 ring-1 ring-inset ring-[#BE123C]/25 before:absolute before:left-0 before:top-0 before:h-full before:w-1 before:bg-linear-to-b before:from-[#BE123C] before:via-[#F472B6] before:to-[#F9A8D4]'
                  : 'hover:-translate-y-0.5 hover:bg-[#FFF7F9]/60 hover:shadow-sm hover:shadow-pink-200/60 active:translate-y-0'
              }`}
            >
              <div>
                <p className="font-semibold text-slate-900">{svc.name}</p>
                <p className="text-[11px] text-slate-500">
                  {svc.durationMinutes} min
                </p>
              </div>
              <p className="text-sm font-semibold text-slate-900">
                Rp {svc.price.toLocaleString('id-ID')}
              </p>
            </button>
          )
        })}
      </div>
    </section>
  )
}

function TherapistSelector() {
  const { selectedService, selectedTherapist, setTherapist } =
    useBookingStore()

  if (!selectedService) {
    return (
      <section className="mt-8 text-xs text-slate-500">
        Pilih service terlebih dahulu untuk memilih therapist.
      </section>
    )
  }

  return (
    <section className="mt-8">
      <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-slate-500">
        Select a Stylist / Therapist
      </p>
      <div className="mt-3 grid gap-px rounded-lg border border-pink-100 bg-pink-50 text-xs sm:text-sm">
        <div className="flex items-center justify-between bg-white px-3 py-2">
          <div className="flex items-center gap-3">
            <div className="flex h-7 w-7 items-center justify-center rounded-full bg-slate-100 text-[11px] font-semibold text-slate-700">
              A
            </div>
            <span className="font-medium text-slate-800">
              Any Stylist / Therapist
            </span>
          </div>
          <span className="text-[11px] text-slate-500">Rp 300.000 • 30min</span>
        </div>
        {bookingTherapists.map((t) => {
          const active = selectedTherapist?.id === t.id
          return (
            <button
              type="button"
              key={t.id}
              onClick={() => setTherapist(t)}
              className={`relative flex items-center justify-between bg-white px-3 py-2 transition duration-150 ease-out ${
                active
                  ? 'bg-[#FFF7F9] shadow-sm shadow-pink-200/60 ring-1 ring-inset ring-[#BE123C]/25 before:absolute before:left-0 before:top-0 before:h-full before:w-1 before:bg-linear-to-b before:from-[#BE123C] before:via-[#F472B6] before:to-[#F9A8D4]'
                  : 'hover:-translate-y-0.5 hover:bg-[#FFF7F9]/60 hover:shadow-sm hover:shadow-pink-200/60 active:translate-y-0'
              }`}
            >
              <div className="flex items-center gap-3">
                <div
                  className={`flex h-7 w-7 items-center justify-center rounded-full text-[11px] font-semibold ${
                    active
                      ? 'bg-linear-to-br from-[#BE123C] to-[#9D174D] text-white'
                      : 'bg-slate-100 text-slate-700'
                  }`}
                >
                  {t.name[0]}
                </div>
                <span className="font-medium text-slate-800">{t.name}</span>
              </div>
              <span className="text-[11px] text-slate-500">
                Rp {t.price.toLocaleString('id-ID')} • {t.durationMinutes}min
              </span>
            </button>
          )
        })}
      </div>
    </section>
  )
}

function DateTimeSelector() {
  const { selectedService, selectedDate, selectedTimeSlot, setDate, setTimeSlot } =
    useBookingStore()
  const [viewDate, setViewDate] = useState(() => new Date())

  if (!selectedService) {
    return null
  }

  const year = viewDate.getFullYear()
  const month = viewDate.getMonth() // 0-based
  const firstDay = new Date(year, month, 1)
  const startWeekday = firstDay.getDay() // 0 (Sun) - 6 (Sat)
  const daysInMonth = new Date(year, month + 1, 0).getDate()

  const monthLabel = viewDate.toLocaleDateString('id-ID', {
    month: 'long',
    year: 'numeric',
  })

  const isFullDate = (dateObj) => {
    // Dummy rule: weekend dianggap full, plus tanggal 15
    const day = dateObj.getDay()
    const dateNum = dateObj.getDate()
    return day === 0 || day === 6 || dateNum === 15
  }

  const toISODate = (dateObj) =>
    dateObj.toISOString().slice(0, 10) // YYYY-MM-DD

  const handlePrevMonth = () => {
    setViewDate((prev) => new Date(prev.getFullYear(), prev.getMonth() - 1, 1))
  }

  const handleNextMonth = () => {
    setViewDate((prev) => new Date(prev.getFullYear(), prev.getMonth() + 1, 1))
  }

  const cells = []
  for (let i = 0; i < startWeekday; i += 1) {
    cells.push(null)
  }
  for (let d = 1; d <= daysInMonth; d += 1) {
    cells.push(new Date(year, month, d))
  }

  return (
    <section className="mt-8">
      <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-slate-500">
        Select Date and Time
      </p>
      <div className="mt-3 grid gap-4 md:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)]">
        <div className="rounded-xl border border-pink-100 bg-white p-3">
          <div className="flex items-center justify-between">
            <button
              type="button"
              onClick={handlePrevMonth}
              className="rounded-md px-2 py-1 text-xs text-slate-600 hover:bg-slate-100"
            >
              ‹
            </button>
            <p className="text-xs font-semibold text-slate-800">
              {monthLabel}
            </p>
            <button
              type="button"
              onClick={handleNextMonth}
              className="rounded-md px-2 py-1 text-xs text-slate-600 hover:bg-slate-100"
            >
              ›
            </button>
          </div>
          <div className="mt-3 grid grid-cols-7 gap-1 text-[10px] text-slate-500">
            {['M', 'S', 'S', 'R', 'K', 'J', 'S'].map((d) => (
              <div key={d} className="text-center">
                {d}
              </div>
            ))}
          </div>
          <div className="mt-1 grid grid-cols-7 gap-1 text-xs">
            {cells.map((dateObj, idx) => {
              if (!dateObj) {
                return <div key={`empty-${idx}`} />
              }
              const iso = toISODate(dateObj)
              const isFull = isFullDate(dateObj)
              const isSelected = selectedDate === iso

              let classes =
                'mx-auto flex h-8 w-8 items-center justify-center rounded-full transition duration-200 ease-out'
              if (isFull) {
                classes += ' bg-slate-200 text-slate-400 cursor-not-allowed'
              } else if (isSelected) {
                classes +=
                  ' bg-[#BE123C] text-white shadow-md shadow-pink-300/70 ring-2 ring-[#F9A8D4]/60 ring-offset-2 ring-offset-white'
              } else {
                classes +=
                  ' border border-slate-200 bg-white text-slate-700 hover:-translate-y-0.5 hover:bg-[#FFF7F9] hover:shadow-sm hover:shadow-pink-200/70 hover:border-[#BE123C]/40 active:translate-y-0'
              }

              return (
                <button
                  type="button"
                  key={iso}
                  disabled={isFull}
                  onClick={() => setDate(iso)}
                  className={classes}
                >
                  {dateObj.getDate()}
                </button>
              )
            })}
          </div>
          <p className="mt-2 text-[10px] text-slate-500">
            Tanggal berwarna abu berarti slot penuh dan tidak bisa dipilih.
          </p>
        </div>
        <div className="rounded-xl border border-pink-100 bg-white p-3">
          <p className="text-xs font-medium text-slate-700">Time Slots</p>
          <div className="mt-2 max-h-40 space-y-1 overflow-y-auto pr-1 text-xs">
            {timeSlots.map((slot) => {
              const active = selectedTimeSlot === slot
              const disabled = !selectedDate
              return (
                <button
                  type="button"
                  key={slot}
                  onClick={() => !disabled && setTimeSlot(slot)}
                  disabled={disabled}
                  className={`flex w-full items-center justify-between rounded-md px-2 py-1 ${
                    disabled
                      ? 'bg-slate-50 text-slate-300 cursor-not-allowed'
                      : active
                        ? 'bg-[#BE123C] text-white shadow-sm shadow-pink-300/60 ring-1 ring-[#F9A8D4]/60'
                        : 'bg-slate-50 text-slate-700 transition duration-150 ease-out hover:-translate-y-0.5 hover:bg-[#FFF7F9] hover:shadow-sm hover:shadow-pink-200/70 active:translate-y-0'
                  }`}
                >
                  <span>{slot}</span>
                </button>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}

function SummaryBar() {
  const { branch, selectedService, selectedTherapist, selectedDate, selectedTimeSlot } =
    useBookingStore()

  if (!selectedService) {
    return null
  }

  return (
    <section className="mt-8 rounded-xl border border-pink-100 bg-[#FFF7F9] p-3 text-xs sm:text-sm">
      <p className="font-semibold text-slate-900">Booking Summary (dummy)</p>
      <div className="mt-2 grid gap-2 sm:grid-cols-2">
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-slate-500">
            Branch
          </p>
          <p className="text-slate-800">
            {branch ? branch.name : 'Belum dipilih'}
          </p>
        </div>
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-slate-500">
            Service
          </p>
          <p className="text-slate-800">{selectedService?.name}</p>
        </div>
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-slate-500">
            Therapist
          </p>
          <p className="text-slate-800">
            {selectedTherapist ? selectedTherapist.name : 'Any therapist'}
          </p>
        </div>
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-slate-500">
            Date & Time
          </p>
          <p className="text-slate-800">
            {selectedDate || 'Tanggal belum dipilih'}{' '}
            {selectedTimeSlot ? `• ${selectedTimeSlot}` : ''}
          </p>
        </div>
      </div>
    </section>
  )
}

export default function BookingPage() {
  usePageSeo({
    title: `Booking online salon di ${SEO_LOCATION.locality}`,
    description: truncateMetaDescription(
      `Pilih cabang (utama: ${SEO_LOCATION.outletName}), layanan, therapist, dan jadwal — booking online Beautier Studio ${SEO_LOCATION.areaLabel}.`,
    ),
  })

  return (
    <div className="flex min-h-screen flex-col bg-[#FFF7F9]">
      <Navbar />
      <main className="mt-16 flex-1 border-b border-pink-100/40 bg-[#FFF7F9] py-10 sm:py-14">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="mb-8 max-w-2xl space-y-2">
            <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#BE123C]">
              Booking
            </p>
            <h1 className="text-2xl font-semibold tracking-tight text-slate-900 sm:text-3xl">
              Reservasi treatment di {SEO_LOCATION.areaLabel}
            </h1>
            <p className="text-sm leading-relaxed text-slate-600 sm:text-base">
              Salon kecantikan Beautier Studio — booking facial, hair treatment,
              dan layanan lain secara online. Pilih cabang, layanan, lalu amankan
              jadwalmu.
            </p>
          </div>
          <BranchSelector />
          <MostLovedServices />
          <ServiceList />
          <TherapistSelector />
          <DateTimeSelector />
          <SummaryBar />
        </div>
      </main>
      <Footer />
      <FloatingWhatsAppButton />
    </div>
  )
}

