export default function Location() {
  const mapsQuery = "Rosebury+Square+Dental+Place+145+Marlee+Ave+York+ON+M6B+1J9";

  return (
    <section id="location" className="py-20 sm:py-28 bg-warm-50">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <div className="grid lg:grid-cols-2 gap-10 lg:gap-14 items-stretch">

          {/* Left — info */}
          <div className="flex flex-col gap-6">
            <div>
              <p className="text-xs font-semibold uppercase tracking-widest text-teal-600 mb-3">
                Find Us
              </p>
              <h2
                className="text-3xl sm:text-4xl lg:text-5xl font-semibold text-navy-800 leading-tight"
                style={{ fontFamily: "var(--font-playfair), Georgia, serif" }}
              >
                Conveniently Located on Marlee Ave
              </h2>
            </div>

            <p className="text-navy-800/70 leading-relaxed">
              You&apos;ll find us in Rosebury Square in the York neighbourhood of Toronto —
              easy to reach, with familiar faces ready to welcome you. Whether you&apos;re
              a longtime patient or new to the area, we&apos;re right around the corner.
            </p>

            {/* Address card */}
            <div className="bg-white rounded-2xl border border-warm-200 p-6 flex flex-col gap-5">
              <div className="flex gap-4">
                <div className="w-10 h-10 rounded-xl bg-navy-50 text-teal-600 flex items-center justify-center shrink-0">
                  <MapPinIcon className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-sm font-semibold text-navy-800">Address</p>
                  <p className="text-sm text-navy-800/60">145 Marlee Ave, York, ON M6B 1J9</p>
                  <p className="text-xs text-warm-400 mt-0.5">Located in Rosebury Square</p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="w-10 h-10 rounded-xl bg-navy-50 text-teal-600 flex items-center justify-center shrink-0">
                  <PhoneIcon className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-sm font-semibold text-navy-800">Phone</p>
                  <a href="tel:4167824475" className="text-sm text-teal-600 hover:underline font-medium">
                    (416) 782-4475
                  </a>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="w-10 h-10 rounded-xl bg-navy-50 text-teal-600 flex items-center justify-center shrink-0">
                  <ClockIcon className="w-5 h-5" />
                </div>
                <div className="w-full">
                  <p className="text-sm font-semibold text-navy-800">Hours</p>
                  {/* TODO: Confirm exact opening hours with the clinic. Placeholder below. */}
                  <p className="text-sm text-navy-800/60">Tues–Sat · Opens 8:00 AM</p>
                  <p className="text-xs text-warm-gold mt-0.5 font-medium">
                    ⚠ Please confirm exact hours with the clinic
                  </p>
                </div>
              </div>

              {/* Buttons */}
              <div className="flex flex-col sm:flex-row gap-3 pt-1">
                <a
                  href="tel:4167824475"
                  className="flex-1 inline-flex items-center justify-center gap-2 bg-navy-800 text-white font-semibold py-3 rounded-xl hover:bg-navy-900 transition-colors text-sm"
                >
                  <PhoneIcon className="w-4 h-4" />
                  Call Clinic
                </a>
                <a
                  href={`https://maps.google.com/?q=${mapsQuery}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 inline-flex items-center justify-center gap-2 border-2 border-navy-800 text-navy-800 font-semibold py-3 rounded-xl hover:bg-navy-800 hover:text-white transition-colors text-sm"
                >
                  <MapPinIcon className="w-4 h-4" />
                  Directions
                </a>
              </div>
            </div>

            {/* Local SEO copy */}
            <p className="text-xs text-warm-400 leading-relaxed">
              Serving families across York, Marlee Avenue, Rosebury Square, and the
              surrounding Toronto neighbourhoods with trusted, family-friendly dental care.
            </p>
          </div>

          {/* Right — map embed */}
          <div className="rounded-2xl overflow-hidden border border-warm-200 shadow-sm min-h-[420px] bg-navy-50 relative">
            <iframe
              title="Rosebury Square Dental Place location map"
              src={`https://www.google.com/maps?q=${mapsQuery}&output=embed`}
              width="100%"
              height="100%"
              style={{ border: 0, position: "absolute", inset: 0 }}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />
          </div>
        </div>
      </div>
    </section>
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
