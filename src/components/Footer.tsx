export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-navy-900 text-white pt-16 pb-8">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-10 pb-12 border-b border-white/10">

          {/* Brand */}
          <div className="lg:col-span-2 max-w-sm">
            <div className="flex flex-col leading-none mb-4">
              <span
                className="font-semibold text-xl text-white"
                style={{ fontFamily: "var(--font-playfair), Georgia, serif" }}
              >
                Rosebury Square
              </span>
              <span className="text-xs font-medium tracking-widest text-teal-400 uppercase">
                Dental Place
              </span>
            </div>
            <p className="text-white/60 text-sm leading-relaxed">
              Honest, caring, family-friendly dental care in the heart of York, Toronto.
              Trusted by patients for over two decades.
            </p>
            <div className="flex items-center gap-1 mt-4">
              {[1, 2, 3, 4, 5].map((i) => (
                <StarIcon key={i} className={`w-4 h-4 ${i <= 4 ? "text-warm-gold" : "text-warm-gold/40"}`} />
              ))}
              <span className="text-white/60 text-sm ml-2">4.6 · 20 Google reviews</span>
            </div>
          </div>

          {/* Quick links */}
          <div>
            <p className="text-sm font-semibold text-white mb-4">Quick Links</p>
            <ul className="flex flex-col gap-2.5">
              {[
                { label: "About Us", href: "#about" },
                { label: "Services", href: "#services" },
                { label: "Patient Reviews", href: "#reviews" },
                { label: "Location", href: "#location" },
                { label: "Book a Visit", href: "#contact" },
              ].map((l) => (
                <li key={l.href}>
                  <a href={l.href} className="text-white/60 hover:text-teal-400 text-sm transition-colors">
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <p className="text-sm font-semibold text-white mb-4">Get in Touch</p>
            <ul className="flex flex-col gap-3 text-sm text-white/60">
              <li className="flex gap-2.5">
                <MapPinIcon className="w-4 h-4 text-teal-400 shrink-0 mt-0.5" />
                <span>145 Marlee Ave, York, ON M6B 1J9<br />Rosebury Square</span>
              </li>
              <li className="flex gap-2.5 items-center">
                <PhoneIcon className="w-4 h-4 text-teal-400 shrink-0" />
                <a href="tel:4167824475" className="hover:text-teal-400 transition-colors">(416) 782-4475</a>
              </li>
              <li className="flex gap-2.5 items-center">
                <ClockIcon className="w-4 h-4 text-teal-400 shrink-0" />
                <span>Opens 8:00 AM · Tues–Sat</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-white/40 text-xs text-center sm:text-left">
            © {year} Rosebury Square Dental Place. All rights reserved.
          </p>
          {/* Demo notice — remove once the clinic approves and the site goes live. */}
          <p className="text-white/30 text-xs text-center sm:text-right max-w-md">
            Website concept / demo — not the clinic&apos;s official site. Content and hours
            to be confirmed before publishing.
          </p>
        </div>
      </div>
    </footer>
  );
}

function StarIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 20 20" fill="currentColor">
      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
    </svg>
  );
}
function MapPinIcon({ className }: { className?: string }) {
  return (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
      <path strokeLinecap="round" strokeLinejoin="round" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
    </svg>
  );
}
function PhoneIcon({ className }: { className?: string }) {
  return (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
    </svg>
  );
}
function ClockIcon({ className }: { className?: string }) {
  return (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
    </svg>
  );
}
