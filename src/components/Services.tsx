/* NOTE: Services listed below are common dental services used as placeholders.
   Confirm the exact services offered with the clinic before publishing. */

const services = [
  {
    icon: <CleaningIcon className="w-6 h-6" />,
    title: "Dental Exams & Cleanings",
    desc: "Comprehensive oral health assessments and professional cleanings to keep your smile healthy.",
    tag: "Most Popular",
  },
  {
    icon: <ShieldIcon className="w-6 h-6" />,
    title: "Preventive Care",
    desc: "Early detection and prevention strategies so small issues never become larger ones.",
    tag: null,
  },
  {
    icon: <HygieneIcon className="w-6 h-6" />,
    title: "Hygiene Appointments",
    desc: "Regular hygiene visits with our skilled and highly praised hygienist team.",
    tag: null,
  },
  {
    icon: <RestorativeIcon className="w-6 h-6" />,
    title: "Fillings & Restorative Care",
    desc: "Comfortable, natural-looking restorations that blend seamlessly with your smile.",
    tag: null,
  },
  {
    icon: <EmergencyIcon className="w-6 h-6" />,
    title: "Emergency Dental Concerns",
    desc: "Prompt, compassionate attention when you need dental help most. Call us first.",
    tag: "Call Ahead",
  },
  {
    icon: <FamilyIcon className="w-6 h-6" />,
    title: "Family Dental Care",
    desc: "One caring practice for every member of your family — from first teeth to lifelong smiles.",
    tag: null,
  },
  {
    icon: <ConsultIcon className="w-6 h-6" />,
    title: "Patient Consultations",
    desc: "Honest, pressure-free conversations about your dental health and the options available to you.",
    tag: null,
  },
];

export default function Services() {
  return (
    <section id="services" className="py-20 sm:py-28 bg-white">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        {/* Header */}
        <div className="max-w-2xl mx-auto text-center mb-14">
          <p className="text-xs font-semibold uppercase tracking-widest text-teal-600 mb-3">
            Our Services
          </p>
          <h2
            className="text-3xl sm:text-4xl lg:text-5xl font-semibold text-navy-800 leading-tight mb-5"
            style={{ fontFamily: "var(--font-playfair), Georgia, serif" }}
          >
            Comprehensive Care for Every Smile
          </h2>
          <p className="text-navy-800/60 leading-relaxed">
            From your first check-up to your thirtieth year with us, we offer the dental
            care your family deserves — without the pressure or overtreatment.
          </p>
          <p className="mt-3 text-xs text-warm-300 italic">
            ✏️ Services listed are placeholders — please confirm with the clinic before publishing.
          </p>
        </div>

        {/* Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {services.map(({ icon, title, desc, tag }) => (
            <div
              key={title}
              className="relative group bg-warm-50 hover:bg-white rounded-2xl p-6 border border-warm-200 hover:border-teal-400/40 hover:shadow-lg transition-all duration-200"
            >
              {tag && (
                <span className="absolute top-4 right-4 text-[10px] font-semibold uppercase tracking-wider bg-navy-50 text-teal-600 px-2 py-1 rounded-full">
                  {tag}
                </span>
              )}
              <div className="w-11 h-11 rounded-xl bg-navy-800 text-white flex items-center justify-center mb-4 group-hover:bg-teal-600 transition-colors">
                {icon}
              </div>
              <h3 className="font-semibold text-navy-800 mb-2 text-base">{title}</h3>
              <p className="text-sm text-navy-800/60 leading-relaxed">{desc}</p>
            </div>
          ))}

          {/* CTA card */}
          <div
            className="sm:col-span-2 lg:col-span-1 rounded-2xl p-6 flex flex-col justify-between"
            style={{ background: "linear-gradient(135deg, #1E3A5F 0%, #2D8FA8 100%)" }}
          >
            <div>
              <p className="text-xs font-semibold uppercase tracking-widest text-white/60 mb-2">
                Questions?
              </p>
              <h3
                className="text-2xl font-semibold text-white leading-tight mb-3"
                style={{ fontFamily: "var(--font-playfair), Georgia, serif" }}
              >
                Not sure what you need?
              </h3>
              <p className="text-white/70 text-sm leading-relaxed">
                Give us a call. We're happy to answer any questions honestly and help
                you understand what's right for you — no pressure, ever.
              </p>
            </div>
            <a
              href="tel:4167824475"
              className="mt-6 inline-flex items-center justify-center gap-2 bg-white text-navy-800 font-semibold py-3 px-6 rounded-xl hover:shadow-lg transition-all duration-200 text-sm"
            >
              <PhoneIcon className="w-4 h-4" />
              (416) 782-4475
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

function CleaningIcon({ className }: { className?: string }) {
  return (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4" />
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
function HygieneIcon({ className }: { className?: string }) {
  return (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
    </svg>
  );
}
function RestorativeIcon({ className }: { className?: string }) {
  return (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M11 4a2 2 0 114 0v1a1 1 0 001 1h3a1 1 0 011 1v3a1 1 0 01-1 1h-1a2 2 0 100 4h1a1 1 0 011 1v3a1 1 0 01-1 1h-3a1 1 0 01-1-1v-1a2 2 0 10-4 0v1a1 1 0 01-1 1H7a1 1 0 01-1-1v-3a1 1 0 00-1-1H4a2 2 0 110-4h1a1 1 0 001-1V7a1 1 0 011-1h3a1 1 0 001-1V4z" />
    </svg>
  );
}
function EmergencyIcon({ className }: { className?: string }) {
  return (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
    </svg>
  );
}
function FamilyIcon({ className }: { className?: string }) {
  return (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
    </svg>
  );
}
function ConsultIcon({ className }: { className?: string }) {
  return (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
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
