import Image from "next/image";
import { images } from "@/lib/config";

export default function Hero() {
  return (
    <section
      id="top"
      className="relative min-h-screen flex flex-col justify-center overflow-hidden"
      style={{ background: "linear-gradient(135deg, #1E3A5F 0%, #132540 55%, #1E5A6F 100%)" }}
    >
      {/* Background texture rings */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none" aria-hidden>
        <div className="absolute -top-32 -right-32 w-[600px] h-[600px] rounded-full border border-white/5" />
        <div className="absolute -top-16 -right-16 w-[480px] h-[480px] rounded-full border border-white/5" />
        <div className="absolute top-0 right-0 w-[360px] h-[360px] rounded-full border border-white/5" />
        <div className="absolute bottom-0 left-0 w-96 h-96 rounded-full bg-teal-600/10 blur-3xl" />
        <div className="absolute top-1/3 right-1/4 w-64 h-64 rounded-full bg-white/3 blur-2xl" />
      </div>

      <div className="relative max-w-6xl mx-auto px-5 sm:px-8 w-full pt-28 pb-20">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">

          {/* Left — copy */}
          <div className="flex flex-col gap-7">
            {/* Location tag */}
            <div className="flex items-center gap-2.5 w-fit bg-white/10 backdrop-blur-sm rounded-full px-4 py-2 border border-white/20">
              <MapPinIcon className="w-4 h-4 text-teal-400 shrink-0" />
              <span className="text-white/80 text-sm font-medium">
                145 Marlee Ave · Rosebury Square · York, Toronto
              </span>
            </div>

            {/* Headline */}
            <div>
              <h1
                className="text-4xl sm:text-5xl lg:text-6xl font-semibold text-white leading-[1.1] tracking-tight"
                style={{ fontFamily: "var(--font-playfair), Georgia, serif" }}
              >
                Your Family's
                <br />
                Dentist,{" "}
                <span
                  style={{
                    background: "linear-gradient(90deg, #4BA3BF, #2D8FA8)",
                    WebkitBackgroundClip: "text",
                    WebkitTextFillColor: "transparent",
                    backgroundClip: "text",
                  }}
                >
                  For Life.
                </span>
              </h1>
            </div>

            {/* Sub */}
            <p className="text-white/70 text-lg leading-relaxed max-w-lg">
              Caring, honest dental care for individuals and families in York,
              Toronto. Our team is known for experience you can trust —
              and a straightforward approach that puts patients first.
            </p>

            {/* Rating badge */}
            <div className="flex items-center gap-3 w-fit bg-white/10 backdrop-blur-sm rounded-xl px-4 py-3 border border-white/20">
              <div className="flex gap-0.5">
                {[1, 2, 3, 4, 5].map((i) => (
                  <StarIcon
                    key={i}
                    className={`w-4 h-4 ${i <= 4 ? "text-warm-gold" : "text-warm-gold/60"}`}
                    filled
                  />
                ))}
              </div>
              <span className="text-white font-semibold">4.6</span>
              <span className="text-white/60 text-sm">· 20 Google Reviews</span>
            </div>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row gap-4 pt-1">
              <a
                href="tel:4167824475"
                className="inline-flex items-center justify-center gap-2.5 bg-white text-navy-800 font-semibold px-8 py-4 rounded-full shadow-xl hover:shadow-2xl hover:-translate-y-0.5 transition-all duration-200 text-base"
              >
                <PhoneIcon className="w-4.5 h-4.5" />
                Call (416) 782-4475
              </a>
              <a
                href="https://maps.google.com/?q=145+Marlee+Ave+York+ON+M6B+1J9"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2.5 border-2 border-white/40 text-white font-semibold px-8 py-4 rounded-full hover:bg-white/10 transition-all duration-200 text-base"
              >
                <MapPinIcon className="w-4.5 h-4.5" />
                Get Directions
              </a>
            </div>
          </div>

          {/* Right — info card */}
          <div className="flex justify-center lg:justify-end">
            <div className="w-full max-w-sm bg-white rounded-3xl shadow-2xl overflow-hidden">
              {/* Card top photo — swap via images.hero in src/lib/config.ts */}
              <div className="h-40 relative overflow-hidden bg-navy-50">
                <Image
                  src={images.hero.src}
                  alt={images.hero.alt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 384px"
                  className="object-cover"
                  priority
                />
                <div className="absolute inset-0 bg-gradient-to-t from-navy-900/30 to-transparent pointer-events-none" />
                <div className="absolute top-4 right-4 bg-navy-800 text-white text-xs font-semibold px-3 py-1.5 rounded-full shadow-lg">
                  Open Tues–Sat
                </div>
              </div>

              {/* Card body */}
              <div className="p-6 flex flex-col gap-4">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-widest text-teal-600 mb-1">
                    Rosebury Square Dental Place
                  </p>
                  <p className="text-sm text-navy-800/70">145 Marlee Ave, York, ON M6B 1J9</p>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  {[
                    { icon: <HeartIcon className="w-4 h-4" />, label: "Family Care" },
                    { icon: <ThumbIcon className="w-4 h-4" />, label: "Honest Advice" },
                    { icon: <ClockIcon className="w-4 h-4" />, label: "20+ Yr Patients" },
                    { icon: <ShieldIcon className="w-4 h-4" />, label: "Trusted Team" },
                  ].map(({ icon, label }) => (
                    <div
                      key={label}
                      className="flex items-center gap-2 bg-warm-50 rounded-xl px-3 py-2.5"
                    >
                      <span className="text-teal-600">{icon}</span>
                      <span className="text-xs font-semibold text-navy-800">{label}</span>
                    </div>
                  ))}
                </div>

                <a
                  href="tel:4167824475"
                  className="mt-1 w-full inline-flex items-center justify-center gap-2 bg-navy-800 text-white font-semibold py-3.5 rounded-xl hover:bg-navy-900 transition-colors text-sm"
                >
                  <PhoneIcon className="w-4 h-4" />
                  Book by Phone
                </a>

                {/* Hours note — confirm with clinic */}
                <p className="text-center text-xs text-warm-400">
                  {/* TODO: Confirm opening hours with clinic */}
                  Opens 8:00 AM · Hours vary by day
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom wave */}
      <div className="absolute bottom-0 left-0 right-0">
        <svg viewBox="0 0 1440 60" fill="none" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="none">
          <path d="M0 60L1440 60L1440 20C1200 55 960 10 720 30C480 50 240 5 0 20L0 60Z" fill="#FAFAF8" />
        </svg>
      </div>
    </section>
  );
}

function PhoneIcon({ className }: { className?: string }) {
  return (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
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
function StarIcon({ className, filled }: { className?: string; filled?: boolean }) {
  return filled ? (
    <svg className={className} viewBox="0 0 20 20" fill="currentColor">
      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
    </svg>
  ) : (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z" />
    </svg>
  );
}
function HeartIcon({ className }: { className?: string }) {
  return (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
    </svg>
  );
}
function ThumbIcon({ className }: { className?: string }) {
  return (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M14 10h4.764a2 2 0 011.789 2.894l-3.5 7A2 2 0 0115.263 21h-4.017c-.163 0-.326-.02-.485-.06L7 20m7-10V5a2 2 0 00-2-2h-.095c-.5 0-.905.405-.905.905 0 .714-.211 1.412-.608 2.006L7 11v9m7-10h-2M7 20H5a2 2 0 01-2-2v-6a2 2 0 012-2h2.5" />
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
function ShieldIcon({ className }: { className?: string }) {
  return (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
    </svg>
  );
}
