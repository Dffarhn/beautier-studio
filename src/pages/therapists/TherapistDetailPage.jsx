import { useEffect, useMemo, useRef, useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import Navbar from '../home/Navbar.jsx'
import Footer from '../home/Footer.jsx'
import FloatingWhatsAppButton from '../home/FloatingWhatsAppButton.jsx'
import { therapists as homeTherapists } from '../home/mockData.js'
import {
  bookingServices,
  bookingTherapists,
  timeSlots,
} from '../../features/booking/mockData.js'
import { useBookingStore } from '../../features/booking/store/useBookingStore.js'
import { usePageSeo } from '../../seo/usePageSeo.js'
import { SEO_LOCATION, truncateMetaDescription } from '../../seo/seoConfig.js'

const toISODate = (dateObj) => dateObj.toISOString().slice(0, 10) // YYYY-MM-DD

function isFullDate(dateObj) {
  // Dummy rule: weekend + tanggal 15 dianggap full.
  const day = dateObj.getDay()
  const dateNum = dateObj.getDate()
  return day === 0 || day === 6 || dateNum === 15
}

export default function TherapistDetailPage() {
  const { id } = useParams()
  const navigate = useNavigate()

  const therapist = useMemo(
    () => homeTherapists.find((t) => t.id === id) || null,
    [id],
  )

  const seoTitle = therapist
    ? `${therapist.name} — therapist ${therapist.specialization} di ${SEO_LOCATION.locality}`
    : 'Therapist tidak ditemukan'
  const seoDescription = therapist
    ? truncateMetaDescription(
        `${therapist.experience} Layanan ${therapist.specialization} di ${SEO_LOCATION.areaLabel}. Booking online Beautier Studio.`,
      )
    : 'Therapist tidak ditemukan. Kembali ke daftar therapist Beautier Studio.'

  usePageSeo({ title: seoTitle, description: seoDescription })

  const bookingTherapist = useMemo(() => {
    return bookingTherapists.find((t) => t.id === id) || {
      id,
      name: therapist?.name ?? 'Therapist',
      price: 300_000,
      durationMinutes: 30,
    }
  }, [id, therapist?.name])

  const {
    resetBooking,
    selectedService,
    selectedTherapist,
    selectedDate,
    selectedTimeSlot,
    setService,
    setTherapist,
    setDate,
    setTimeSlot,
  } = useBookingStore()

  const [openBooking, setOpenBooking] = useState(false)
  const scheduleRef = useRef(null)

  const [viewDate, setViewDate] = useState(() => new Date())

  useEffect(() => {
    if (!id) return
    resetBooking()
    setTherapist(bookingTherapist)
    setOpenBooking(false)
    setViewDate(new Date())
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [id])

  const handleOpenBooking = () => {
    setOpenBooking(true)
    window.setTimeout(() => {
      scheduleRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }, 50)
  }

  const handlePickService = (svc) => {
    setService(svc)
    // setService() akan mengosongkan selectedTherapist, jadi kembalikan lagi.
    setTherapist(bookingTherapist)
    setDate(null)
    setTimeSlot(null)
  }

  if (!therapist) {
    return (
      <div className="flex min-h-screen flex-col bg-[#FFF7F9]">
        <Navbar />
        <main className="mt-16 flex-1 flex items-center justify-center px-4">
          <div className="max-w-md text-center">
            <p className="text-sm font-semibold text-[#BE123C]">Therapist not found</p>
            <p className="mt-2 text-sm text-slate-700">
              Kami tidak menemukan data therapist yang kamu pilih.
            </p>
            <Link
              to="/therapists"
              className="mt-4 inline-flex items-center justify-center rounded-full bg-linear-to-r from-[#BE123C] to-[#9D174D] px-4 py-2 text-sm font-semibold text-white shadow-sm shadow-pink-300/60"
            >
              Kembali ke Therapists
            </Link>
          </div>
        </main>
        <Footer />
        <FloatingWhatsAppButton />
      </div>
    )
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

  const cells = []
  for (let i = 0; i < startWeekday; i += 1) cells.push(null)
  for (let d = 1; d <= daysInMonth; d += 1) {
    cells.push(new Date(year, month, d))
  }

  const handlePickDate = (dateObj) => {
    const iso = toISODate(dateObj)
    if (isFullDate(dateObj)) return
    setDate(iso)
    setTimeSlot(null)
  }

  const canConfirm =
    Boolean(selectedService) && Boolean(selectedDate) && Boolean(selectedTimeSlot)

  return (
    <div className="flex min-h-screen flex-col bg-[#FFF7F9]">
      <Navbar />

      <main className="mt-16 flex-1 border-b border-pink-100/40 bg-[#FFF7F9] py-10 sm:py-14">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)] lg:items-start">
            {/* Detail side */}
            <div className="space-y-6">
              <div className="relative overflow-hidden rounded-3xl bg-pink-50 p-1 ring-1 ring-pink-100/70 shadow-md shadow-pink-100/90">
                <div className="overflow-hidden rounded-[2rem] bg-[#FFF7F9]">
                  <img
                    src={therapist.avatar}
                    alt={therapist.name}
                    className="aspect-[4/3] w-full object-cover"
                    loading="lazy"
                  />
                </div>
              </div>

              <div className="space-y-3">
                <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-pink-500">
                  Therapist Detail
                </p>
                <h1 className="text-3xl font-semibold tracking-tight text-slate-900 sm:text-4xl">
                  {therapist.name}
                  <span className="mt-1 block text-lg font-medium text-slate-600 sm:text-xl">
                    {therapist.specialization} · {SEO_LOCATION.areaLabel}
                  </span>
                </h1>
                <p className="text-sm leading-relaxed text-slate-600 sm:text-base">
                  Therapist Beautier Studio di {SEO_LOCATION.locality} — fokus
                  pada kenyamanan dan hasil yang konsisten untuk treatment kamu.
                </p>

                <div className="flex flex-wrap items-center gap-3 pt-1 text-xs text-slate-500">
                  <span className="inline-flex items-center gap-1">
                    <span className="text-amber-400">★</span>
                    <span className="font-semibold text-slate-700">4.9</span>
                  </span>
                  <span className="h-1 w-1 rounded-full bg-slate-300" />
                  <span>Verified Therapist</span>
                </div>
              </div>

              <div className="space-y-5 border-t border-pink-100/60 pt-5">
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-slate-400">
                    Keahlian
                  </p>
                  <p className="mt-2 text-sm text-slate-700">{therapist.skills.join(', ')}</p>
                </div>
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-slate-400">
                    Pengalaman
                  </p>
                  <p className="mt-2 text-sm text-slate-700">{therapist.experience}</p>
                </div>
              </div>

              <div className="space-y-2">
                <button
                  type="button"
                  onClick={handleOpenBooking}
                  className="inline-flex items-center justify-center rounded-full bg-linear-to-r from-[#BE123C] to-[#9D174D] px-6 py-3 text-sm font-semibold text-white shadow-md shadow-pink-300/70 transition-all duration-200 ease-out hover:brightness-110 hover:shadow-lg hover:shadow-pink-300/80 active:scale-95"
                >
                  Lihat jadwal & pilih slot
                </button>
                <p className="text-[11px] text-slate-500">
                  Jadwal ini masih dummy (untuk MVP), mengikuti aturan slot penuh: weekend + tanggal 15.
                </p>
              </div>
            </div>

            {/* Booking inline */}
            <div ref={scheduleRef} className="space-y-5">
              <div className="rounded-3xl border border-pink-100/70 bg-white/70 p-4 shadow-sm shadow-pink-100/60 backdrop-blur">
                <div className="flex items-center justify-between gap-3">
                  <div>
                    <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-slate-500">
                      Booking Inline
                    </p>
                    <p className="mt-1 text-sm font-semibold text-slate-900">
                      {selectedService ? 'Pilih tanggal & jam' : 'Pilih service terlebih dahulu'}
                    </p>
                  </div>
                  <p className="text-[11px] text-[#BE123C] font-semibold">
                    {bookingTherapist.name}
                  </p>
                </div>

                {openBooking ? (
                  <div className="pt-4 space-y-5">
                    {/* Service picker */}
                    <section>
                      <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-slate-500">
                        Select a Service
                      </p>
                      <div className="mt-3 grid gap-px rounded-lg border border-pink-100 bg-pink-50 text-xs sm:text-sm">
                        {bookingServices.map((svc) => {
                          const active = selectedService?.id === svc.id
                          return (
                            <button
                              key={svc.id}
                              type="button"
                              onClick={() => handlePickService(svc)}
                              className={`relative flex items-center justify-between gap-3 bg-white px-3 py-2 text-left transition duration-150 ease-out ${
                                active
                                  ? 'bg-[#FFF7F9] shadow-sm shadow-pink-200/60 ring-1 ring-inset ring-[#BE123C]/25 before:absolute before:left-0 before:top-0 before:h-full before:w-1 before:bg-linear-to-b before:from-[#BE123C] before:via-[#F472B6] before:to-[#F9A8D4]'
                                  : 'hover:-translate-y-0.5 hover:bg-[#FFF7F9]/60 hover:shadow-sm hover:shadow-pink-200/60 active:translate-y-0'
                              }`}
                            >
                              <div>
                                <p className="font-semibold text-slate-900">{svc.name}</p>
                                <p className="text-[11px] text-slate-500">{svc.durationMinutes} min</p>
                              </div>
                              <p className="text-sm font-semibold text-slate-900">
                                Rp {svc.price.toLocaleString('id-ID')}
                              </p>
                            </button>
                          )
                        })}
                      </div>
                    </section>

                    {/* Date */}
                    {selectedService ? (
                      <section>
                        <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-slate-500">
                          Select Date
                        </p>
                        <div className="mt-3 grid gap-4 md:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
                          <div className="rounded-xl border border-pink-100 bg-white p-3">
                            <div className="flex items-center justify-between">
                              <button
                                type="button"
                                onClick={() =>
                                  setViewDate((prev) => new Date(prev.getFullYear(), prev.getMonth() - 1, 1))
                                }
                                className="rounded-md px-2 py-1 text-xs text-slate-600 hover:bg-slate-100"
                              >
                                ‹
                              </button>
                              <p className="text-xs font-semibold text-slate-800">{monthLabel}</p>
                              <button
                                type="button"
                                onClick={() =>
                                  setViewDate((prev) => new Date(prev.getFullYear(), prev.getMonth() + 1, 1))
                                }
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
                                if (!dateObj) return <div key={`empty-${idx}`} />
                                const iso = toISODate(dateObj)
                                const full = isFullDate(dateObj)
                                const selected = selectedDate === iso

                                let classes =
                                  'mx-auto flex h-8 w-8 items-center justify-center rounded-full transition duration-200 ease-out'
                                if (full) {
                                  classes +=
                                    ' bg-slate-200 text-slate-400 cursor-not-allowed'
                                } else if (selected) {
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
                                    disabled={full}
                                    onClick={() => handlePickDate(dateObj)}
                                    className={classes}
                                  >
                                    {dateObj.getDate()}
                                  </button>
                                )
                              })}
                            </div>

                            <p className="mt-2 text-[10px] text-slate-500">
                              Tanggal full (abu) tidak bisa dipilih.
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
                    ) : (
                      <p className="text-xs text-slate-500">Pilih service terlebih dahulu untuk melihat jadwal.</p>
                    )}

                    {/* Summary */}
                    <section>
                      <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-slate-500">
                        Summary
                      </p>
                      <div className="mt-3 rounded-xl border border-pink-100 bg-[#FFF7F9] p-3 text-xs sm:text-sm">
                        <div className="space-y-2">
                          <p>
                            <span className="font-semibold text-slate-700">Therapist:</span>{' '}
                            {selectedTherapist ? selectedTherapist.name : therapist.name}
                          </p>
                          <p>
                            <span className="font-semibold text-slate-700">Service:</span>{' '}
                            {selectedService ? selectedService.name : '-'}
                          </p>
                          <p>
                            <span className="font-semibold text-slate-700">Date & Time:</span>{' '}
                            {selectedDate || 'Tanggal belum dipilih'}{' '}
                            {selectedTimeSlot ? `• ${selectedTimeSlot}` : ''}
                          </p>
                        </div>

                        <div className="mt-4 flex flex-wrap gap-3">
                          <button
                            type="button"
                            disabled={!canConfirm}
                            onClick={() => navigate('/booking')}
                            className={`inline-flex items-center justify-center rounded-full px-6 py-2.5 text-sm font-semibold transition ${
                              canConfirm
                                ? 'bg-linear-to-r from-[#BE123C] to-[#9D174D] text-white shadow-md shadow-pink-300/70 hover:brightness-110'
                                : 'bg-slate-200 text-slate-400 cursor-not-allowed'
                            }`}
                          >
                            Lanjut ke Booking
                          </button>
                          <button
                            type="button"
                            onClick={() => setOpenBooking(false)}
                            className="inline-flex items-center justify-center rounded-full border border-pink-200 bg-white/70 px-6 py-2.5 text-sm font-semibold text-slate-700 transition hover:border-[#BE123C]/60 hover:bg-[#FFF7F9]"
                          >
                            Tutup
                          </button>
                        </div>
                      </div>
                    </section>
                  </div>
                ) : (
                  <div className="pt-4">
                    <p className="text-xs text-slate-500">
                      Klik tombol di sebelah kiri untuk menampilkan pilihan service dan jadwal booking.
                    </p>
                    <div className="mt-4">
                      <button
                        type="button"
                        onClick={handleOpenBooking}
                        className="inline-flex items-center justify-center rounded-full bg-linear-to-r from-[#BE123C] to-[#9D174D] px-6 py-2.5 text-sm font-semibold text-white shadow-md shadow-pink-300/70 transition-all duration-200 ease-out hover:brightness-110 hover:shadow-lg hover:shadow-pink-300/80 active:scale-95"
                      >
                        Book therapist ini
                      </button>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </main>

      <Footer />
      <FloatingWhatsAppButton />
    </div>
  )
}

