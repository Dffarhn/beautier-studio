import Navbar from '../home/Navbar.jsx'
import Footer from '../home/Footer.jsx'
import FloatingWhatsAppButton from '../home/FloatingWhatsAppButton.jsx'

export default function ContactPage() {
  return (
    <div className="flex min-h-screen flex-col bg-brand-surface-soft">
      <Navbar />
      <main className="mt-16 flex-1">
        <section className="border-b border-brand-border-subtle/60 bg-brand-surface-soft py-16 sm:py-20 lg:py-24">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="max-w-2xl space-y-3">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-brand-primary">
                Contact
              </p>
              <h1 className="text-balance text-2xl font-semibold tracking-tight text-slate-900 sm:text-3xl">
                Hubungi SalonBeauty
              </h1>
              <p className="text-sm leading-relaxed text-slate-600 sm:text-base">
                Booking, kolaborasi, atau pertanyaan lain bisa langsung kamu
                sampaikan lewat WhatsApp atau media sosial kami.
              </p>
            </div>
            <div className="mt-8 grid gap-8 md:grid-cols-2">
              <div className="space-y-3 text-sm text-slate-700">
                <p className="font-semibold">Kontak Langsung</p>
                <ul className="space-y-1">
                  <li>Phone: 021-1234-5678</li>
                  <li>WhatsApp: 0812-3456-7890</li>
                  <li>Semarang, Indonesia</li>
                </ul>
              </div>
              <div className="space-y-3 text-sm text-slate-700">
                <p className="font-semibold">Social</p>
                <ul className="space-y-1">
                  <li>Instagram</li>
                  <li>TikTok</li>
                </ul>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
      <FloatingWhatsAppButton />
    </div>
  )
}

