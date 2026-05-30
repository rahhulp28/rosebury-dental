import Image from "next/image";
import { images } from "@/lib/config";

export default function About() {
  return (
    <section id="about" className="py-20 sm:py-28 bg-warm-50">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">

          {/* Left — visual */}
          <div className="relative">
            {/* Main photo — swap via images.about in src/lib/config.ts */}
            <div className="rounded-3xl overflow-hidden shadow-xl aspect-[4/3] relative bg-navy-50">
              <Image
                src={images.about.src}
                alt={images.about.alt}
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
                priority
              />
              {/* Subtle navy wash for cohesion with the brand */}
              <div className="absolute inset-0 bg-gradient-to-t from-navy-900/20 to-transparent pointer-events-none" />
            </div>

            {/* Floating stat cards */}
            <div className="absolute -bottom-6 -right-6 bg-white rounded-2xl shadow-lg px-5 py-4 border border-warm-200">
              <p className="text-2xl font-bold text-navy-800" style={{ fontFamily: "var(--font-playfair), Georgia, serif" }}>
                20–30
              </p>
              <p className="text-xs text-warm-400 font-medium">years, patient relationships</p>
            </div>
            <div className="absolute -top-5 -left-5 bg-teal-600 rounded-2xl shadow-lg px-5 py-4 text-white">
              <p className="text-2xl font-bold" style={{ fontFamily: "var(--font-playfair), Georgia, serif" }}>4.6★</p>
              <p className="text-xs text-white/80 font-medium">Google Rating</p>
            </div>
          </div>

          {/* Right — copy */}
          <div className="flex flex-col gap-6">
            <div>
              <p className="text-xs font-semibold uppercase tracking-widest text-teal-600 mb-3">
                About Our Practice
              </p>
              <h2
                className="text-3xl sm:text-4xl lg:text-5xl font-semibold text-navy-800 leading-tight"
                style={{ fontFamily: "var(--font-playfair), Georgia, serif" }}
              >
                Community-Rooted Dental Care in York
              </h2>
            </div>

            <p className="text-navy-800/70 text-lg leading-relaxed">
              At Rosebury Square Dental Place, we believe great dental care starts with
              a relationship built on trust. Nestled in the heart of York on Marlee Avenue,
              our practice has served the local community for years — and many of our
              patients have been coming to us for two or three decades.
            </p>

            <p className="text-navy-800/70 leading-relaxed">
              Our patients consistently share that they value our honest, straightforward
              approach: we recommend only what you actually need. There's no pressure,
              no upselling — just clear guidance and quality care for every stage of life.
            </p>

            {/* Values list */}
            <div className="flex flex-col gap-3 mt-2">
              {[
                {
                  title: "Caring, Experienced Team",
                  body: "Our dentist and hygienists are regularly praised for their warm bedside manner and professional skill.",
                },
                {
                  title: "Family Care at Every Age",
                  body: "From children visiting for the first time to patients who've been with us for 30 years — everyone feels welcome.",
                },
                {
                  title: "Straightforward Advice",
                  body: "We explain your options clearly and never recommend treatment you don't need.",
                },
              ].map(({ title, body }) => (
                <div key={title} className="flex gap-3 bg-white rounded-xl p-4 border border-warm-200">
                  <div className="mt-0.5 w-5 h-5 rounded-full bg-teal-600 flex items-center justify-center shrink-0">
                    <CheckIcon className="w-3 h-3 text-white" />
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-navy-800">{title}</p>
                    <p className="text-sm text-navy-800/60 mt-0.5">{body}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* Demo copy notice */}
            <p className="text-xs text-warm-300 italic mt-1">
              {/* NOTE: This copy is based on patient review themes. Verify specifics with the clinic before publishing. */}
              Copy written from patient review themes. Please verify with clinic before final publish.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

function CheckIcon({ className }: { className?: string }) {
  return (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
    </svg>
  );
}
