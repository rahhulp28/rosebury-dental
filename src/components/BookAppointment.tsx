"use client";
import { useState } from "react";
import { siteConfig, serviceOptions } from "@/lib/config";

type Status = "idle" | "sending" | "success" | "error";

export default function BookAppointment() {
  const [status, setStatus] = useState<Status>("idle");
  const [errorMsg, setErrorMsg] = useState("");
  const [form, setForm] = useState({
    name: "",
    phone: "",
    email: "",
    service: "",
    message: "",
  });

  function update(field: keyof typeof form, value: string) {
    setForm((f) => ({ ...f, [field]: value }));
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setStatus("sending");
    setErrorMsg("");
    try {
      const res = await fetch("/api/book", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Request failed.");
      setStatus("success");
    } catch (err) {
      setStatus("error");
      setErrorMsg(
        err instanceof Error ? err.message : "Something went wrong."
      );
    }
  }

  return (
    <section id="book" className="py-20 sm:py-28 bg-white">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <div
          className="rounded-3xl overflow-hidden shadow-xl"
          style={{
            background:
              "linear-gradient(135deg, #1E3A5F 0%, #132540 60%, #1E5A6F 100%)",
          }}
        >
          <div className="grid lg:grid-cols-2">
            {/* Left — reassurance + call */}
            <div className="p-8 sm:p-12 flex flex-col justify-center gap-6">
              <div>
                <p className="text-xs font-semibold uppercase tracking-widest text-teal-400 mb-3">
                  Book Your Visit
                </p>
                <h2
                  className="text-3xl sm:text-4xl font-semibold text-white leading-tight"
                  style={{ fontFamily: "var(--font-playfair), Georgia, serif" }}
                >
                  Request an Appointment
                </h2>
              </div>
              <p className="text-white/70 leading-relaxed">
                Share a few details and our reception team will reach out to
                confirm a time that works for you. Prefer to talk now? We&apos;re
                happy to help over the phone.
              </p>

              <a
                href={siteConfig.phoneHref}
                className="inline-flex items-center gap-3 bg-white text-navy-800 font-semibold px-7 py-4 rounded-full shadow-lg hover:shadow-2xl hover:-translate-y-0.5 transition-all duration-200 w-fit text-lg"
              >
                <PhoneIcon className="w-5 h-5" />
                {siteConfig.phoneDisplay}
              </a>

              <ul className="flex flex-col gap-3 pt-2">
                {[
                  "No pressure — we only recommend what you need",
                  "Family-friendly care for every age",
                  "Trusted by patients for 20–30 years",
                ].map((t) => (
                  <li key={t} className="flex items-center gap-3 text-white/80 text-sm">
                    <span className="w-5 h-5 rounded-full bg-teal-600 flex items-center justify-center shrink-0">
                      <CheckIcon className="w-3 h-3 text-white" />
                    </span>
                    {t}
                  </li>
                ))}
              </ul>
            </div>

            {/* Right — form */}
            <div className="bg-white/5 backdrop-blur-sm p-8 sm:p-12 border-t lg:border-t-0 lg:border-l border-white/10">
              {status === "success" ? (
                <div className="h-full flex flex-col items-center justify-center text-center gap-4 py-8">
                  <div className="w-14 h-14 rounded-full bg-teal-600 flex items-center justify-center">
                    <CheckIcon className="w-7 h-7 text-white" />
                  </div>
                  <h3
                    className="text-xl font-semibold text-white"
                    style={{ fontFamily: "var(--font-playfair), Georgia, serif" }}
                  >
                    Request received — thank you!
                  </h3>
                  <p className="text-white/70 text-sm max-w-xs">
                    Our team will be in touch soon to confirm your appointment.
                    For anything urgent, please call{" "}
                    <a href={siteConfig.phoneHref} className="text-teal-400 font-medium">
                      {siteConfig.phoneDisplay}
                    </a>
                    .
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="flex flex-col gap-4">
                  <div>
                    <h3 className="text-lg font-semibold text-white mb-1">
                      Appointment Request
                    </h3>
                    <p className="text-white/50 text-xs">
                      We&apos;ll get back to you to confirm.
                    </p>
                  </div>

                  <Field
                    label="Full name"
                    required
                    value={form.name}
                    onChange={(v) => update("name", v)}
                    type="text"
                    placeholder="Jane Smith"
                  />
                  <Field
                    label="Phone number"
                    required
                    value={form.phone}
                    onChange={(v) => update("phone", v)}
                    type="tel"
                    placeholder="(416) 000-0000"
                  />
                  <Field
                    label="Email"
                    value={form.email}
                    onChange={(v) => update("email", v)}
                    type="email"
                    placeholder="you@example.com"
                  />

                  <div className="flex flex-col gap-1.5">
                    <label className="text-white/70 text-xs font-medium">
                      What do you need?
                    </label>
                    <select
                      value={form.service}
                      onChange={(e) => update("service", e.target.value)}
                      className="w-full bg-white/10 border border-white/20 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-teal-400 focus:bg-white/15 transition text-sm appearance-none"
                    >
                      <option value="" className="text-navy-800">
                        Select a service…
                      </option>
                      {serviceOptions.map((s) => (
                        <option key={s} value={s} className="text-navy-800">
                          {s}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="flex flex-col gap-1.5">
                    <label className="text-white/70 text-xs font-medium">
                      Anything else? (optional)
                    </label>
                    <textarea
                      rows={3}
                      value={form.message}
                      onChange={(e) => update("message", e.target.value)}
                      placeholder="Preferred days/times, questions, etc."
                      className="w-full bg-white/10 border border-white/20 rounded-xl px-4 py-3 text-white placeholder-white/40 focus:outline-none focus:border-teal-400 focus:bg-white/15 transition text-sm resize-none"
                    />
                  </div>

                  {status === "error" && (
                    <p className="text-red-300 text-xs bg-red-500/10 border border-red-400/30 rounded-lg px-3 py-2">
                      {errorMsg} You can also call{" "}
                      <a href={siteConfig.phoneHref} className="underline font-medium">
                        {siteConfig.phoneDisplay}
                      </a>
                      .
                    </p>
                  )}

                  <button
                    type="submit"
                    disabled={status === "sending"}
                    className="w-full bg-teal-600 hover:bg-teal-500 disabled:opacity-60 disabled:cursor-not-allowed text-white font-semibold py-3.5 rounded-xl transition-colors text-sm flex items-center justify-center gap-2"
                  >
                    {status === "sending" ? (
                      <>
                        <Spinner className="w-4 h-4" />
                        Sending…
                      </>
                    ) : (
                      "Request Appointment"
                    )}
                  </button>
                  <p className="text-white/30 text-[11px] text-center">
                    Your details are sent privately to our reception team.
                  </p>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Field({
  label,
  value,
  onChange,
  type,
  placeholder,
  required,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  type: string;
  placeholder?: string;
  required?: boolean;
}) {
  return (
    <div className="flex flex-col gap-1.5">
      <label className="text-white/70 text-xs font-medium">
        {label}
        {required && <span className="text-teal-400"> *</span>}
      </label>
      <input
        type={type}
        required={required}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="w-full bg-white/10 border border-white/20 rounded-xl px-4 py-3 text-white placeholder-white/40 focus:outline-none focus:border-teal-400 focus:bg-white/15 transition text-sm"
      />
    </div>
  );
}

function PhoneIcon({ className }: { className?: string }) {
  return (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
    </svg>
  );
}
function CheckIcon({ className }: { className?: string }) {
  return (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
    </svg>
  );
}
function Spinner({ className }: { className?: string }) {
  return (
    <svg className={`${className} animate-spin`} viewBox="0 0 24 24" fill="none">
      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
    </svg>
  );
}
