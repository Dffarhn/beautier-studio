export default function Footer() {
  return (
    <footer
      id="contact"
      className="border-t border-brand-base-3/60 bg-white/90 py-10 text-slate-700"
    >
      <div className="mx-auto flex max-w-6xl flex-col gap-8 px-4 sm:px-6 md:flex-row md:justify-between lg:px-8">
        <div className="max-w-sm space-y-3">
          <div className="flex items-center gap-2">
            <div className="flex h-8 w-8 items-center justify-center overflow-hidden rounded-full bg-brand-base-2 shadow-[var(--brand-shadow-sm)] ring-1 ring-brand-base-3/60">
              <img
                src="/logo.png"
                alt="Beautier Studio logo"
                className="h-8 w-8 object-contain"
              />
            </div>
            <span className="text-sm font-semibold text-slate-900">
              Beautier Studio
            </span>
          </div>
          <p className="text-xs leading-relaxed text-slate-600 sm:text-sm">
            Hair, beauty, and relaxation in one place. Kami membantu kamu
            merasa lebih percaya diri dengan tampilan terbaikmu.
          </p>
        </div>

        <div className="grid flex-1 grid-cols-2 gap-8 text-xs sm:grid-cols-3 sm:text-sm">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-slate-500">
              Navigation
            </p>
            <ul className="mt-3 space-y-2">
              <li>
                <a href="#hero" className="hover:text-brand-primary">
                  Home
                </a>
              </li>
              <li>
                <a href="#services" className="hover:text-brand-primary">
                  Services
                </a>
              </li>
              <li>
                <a href="#therapists" className="hover:text-brand-primary">
                  Therapist
                </a>
              </li>
              <li>
                <a href="#packages" className="hover:text-brand-primary">
                  Booking
                </a>
              </li>
            </ul>
          </div>

          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-slate-500">
              Contact
            </p>
            <ul className="mt-3 space-y-2">
              <li>
                <a
                  href="tel:02112345678"
                  className="transition hover:text-brand-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-ring focus-visible:ring-offset-2"
                >
                  Phone: 021-1234-5678
                </a>
              </li>
              <li>
                <a
                  href="https://wa.me/6281234567890"
                  target="_blank"
                  rel="noreferrer"
                  className="transition hover:text-brand-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-ring focus-visible:ring-offset-2"
                >
                  WhatsApp: 0812-3456-7890
                </a>
              </li>
              <li>Semarang, Indonesia</li>
            </ul>
          </div>

          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-slate-500">
              Social
            </p>
            <ul className="mt-3 space-y-2">
              <li>
                <a href="#" className="hover:text-brand-primary">
                  Instagram
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-brand-primary">
                  TikTok
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>
      <div className="mt-6 text-center text-[11px] text-slate-400">
        © {new Date().getFullYear()} Beautier Studio. All rights reserved.
      </div>
    </footer>
  )
}

