/* NOTE: These are review-INSPIRED summaries based on common themes from the
   clinic's Google reviews. They are not copied verbatim and use no invented
   full names — only initials / "Google Review Summary" labels. */

const reviews = [
  {
    quote:
      "We've trusted this practice for nearly 30 years. The care has always been steady, kind, and genuinely personal — they know our whole family.",
    label: "Long-term patient · 25–30 years",
    initials: "Google Review Summary",
    stars: 5,
  },
  {
    quote:
      "Dr. Brickman is honest and never pushes treatment you don't need. That kind of trust is rare, and it's exactly why we keep coming back.",
    label: "On honest, non-pushy care",
    initials: "Google Review Summary",
    stars: 5,
  },
  {
    quote:
      "Caring, experienced, and wonderful with people. You feel genuinely looked after from the moment you walk in.",
    label: "On a caring dentist",
    initials: "Google Review Summary",
    stars: 5,
  },
  {
    quote:
      "The whole team is professional and welcoming, and the hygienists are excellent. An extremely well-run office.",
    label: "On the welcoming team",
    initials: "Google Review Summary",
    stars: 5,
  },
];

export default function Reviews() {
  return (
    <section
      id="reviews"
      className="py-20 sm:py-28 relative overflow-hidden"
      style={{ background: "linear-gradient(135deg, #132540 0%, #1E3A5F 100%)" }}
    >
      {/* Decorative */}
      <div className="absolute inset-0 pointer-events-none" aria-hidden>
        <div className="absolute top-10 left-10 w-72 h-72 rounded-full bg-teal-600/10 blur-3xl" />
        <div className="absolute bottom-10 right-10 w-80 h-80 rounded-full bg-navy-600/20 blur-3xl" />
      </div>

      <div className="relative max-w-6xl mx-auto px-5 sm:px-8">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-14">
          <p className="text-xs font-semibold uppercase tracking-widest text-teal-400 mb-3">
            What Patients Say
          </p>
          <h2
            className="text-3xl sm:text-4xl lg:text-5xl font-semibold text-white leading-tight mb-5"
            style={{ fontFamily: "var(--font-playfair), Georgia, serif" }}
          >
            Trusted for Generations
          </h2>

          {/* Rating summary */}
          <div className="inline-flex items-center gap-3 bg-white/10 backdrop-blur-sm rounded-full px-5 py-2.5 border border-white/20">
            <div className="flex gap-0.5">
              {[1, 2, 3, 4, 5].map((i) => (
                <StarIcon key={i} className={`w-4 h-4 ${i <= 4 ? "text-warm-gold" : "text-warm-gold/50"}`} />
              ))}
            </div>
            <span className="text-white font-semibold">4.6 out of 5</span>
            <span className="text-white/50 text-sm">· 20 Google reviews</span>
          </div>
        </div>

        {/* Cards */}
        <div className="grid sm:grid-cols-2 gap-5 mb-10">
          {reviews.map(({ quote, label, initials, stars }, idx) => (
            <div
              key={idx}
              className="bg-white rounded-2xl p-7 shadow-xl flex flex-col gap-4"
            >
              <div className="flex items-center justify-between">
                <div className="flex gap-0.5">
                  {Array.from({ length: stars }).map((_, i) => (
                    <StarIcon key={i} className="w-4 h-4 text-warm-gold" />
                  ))}
                </div>
                <GoogleIcon className="w-5 h-5 opacity-70" />
              </div>
              <p className="text-navy-800/80 leading-relaxed text-[15px]">
                &ldquo;{quote}&rdquo;
              </p>
              <div className="mt-auto pt-3 border-t border-warm-200">
                <p className="text-sm font-semibold text-navy-800">{label}</p>
                <p className="text-xs text-warm-400">{initials}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Disclaimer + CTA */}
        <div className="text-center">
          <p className="text-white/40 text-xs italic mb-5 max-w-xl mx-auto">
            Review highlights are summarised from common themes in the clinic&apos;s public
            Google reviews and are not direct quotations.
          </p>
          <a
            href="https://maps.google.com/?q=Rosebury+Square+Dental+Place+145+Marlee+Ave+York+ON"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-white font-semibold hover:text-teal-400 transition-colors text-sm"
          >
            Read all reviews on Google
            <ArrowIcon className="w-4 h-4" />
          </a>
        </div>
      </div>
    </section>
  );
}

function StarIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 20 20" fill="currentColor">
      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
    </svg>
  );
}
function GoogleIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24">
      <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 01-2.2 3.32v2.77h3.57c2.08-1.92 3.27-4.74 3.27-8.1z" />
      <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84A11 11 0 0012 23z" />
      <path fill="#FBBC05" d="M5.84 14.1a6.6 6.6 0 010-4.2V7.06H2.18a11 11 0 000 9.88l3.66-2.84z" />
      <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84C6.71 7.31 9.14 5.38 12 5.38z" />
    </svg>
  );
}
function ArrowIcon({ className }: { className?: string }) {
  return (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
    </svg>
  );
}
