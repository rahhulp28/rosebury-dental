# Rosebury Square Dental Place — Website Concept

A premium, conversion-focused single-page website built as a **pitch concept** for
Rosebury Square Dental Place (145 Marlee Ave, York, ON). The clinic currently has
**no website listed** on its Google profile — this demo shows what a modern, trustworthy
online presence could look like.

Built with **Next.js 16 + React + Tailwind CSS v4**, fully responsive and mobile-first.

---

## Quick start

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

To build for production:

```bash
npm run build
npm run start
```

---

## Why this website works (the pitch)

| Goal | How the site delivers |
|------|----------------------|
| **Builds trust immediately** | Hero leads with "family dentist for life", 4.6★ rating badge, and a clean, calm, professional aesthetic. |
| **Converts visitors into phone calls** | The phone number `(416) 782-4475` appears as a tap-to-call CTA in the nav, hero, services, location, contact, and footer — low-friction, repeated, never aggressive. |
| **Highlights Google reviews** | A dedicated social-proof section turns the clinic's real review themes into polished, honest testimonial cards (no fabricated quotes or names). |
| **Improves local SEO** | Location keywords (Marlee Ave, York, Rosebury Square, Toronto), semantic headings, meta tags, Open Graph, and `Dentist` JSON-LD structured data. |
| **Looks more professional** | Premium typography (Playfair Display + Inter), rounded cards, soft navy/teal palette, subtle motion — not a generic template. |
| **Gives them a site where none exists** | Fills the "Add website" gap on their Google Business Profile. |
| **Helps patients find & contact them fast** | Embedded Google Map, one-tap directions, address and hours clearly visible. |
| **Mobile-first** | Most local "dentist near me" searches happen on phones — every section is built mobile-first. |

---

## Conversion psychology applied

- **Trust before the ask** — rating, longevity, and "honest, no unnecessary treatment" messaging come before any hard CTA.
- **Social proof high on the page** — rating badge in the hero, full reviews section mid-page.
- **Repeated low-friction CTA** — tap-to-call everywhere; a phone call is easier than a form for this audience.
- **Warm, non-salesy tone** — community-focused copy that matches a clinic with 20–30 year patients.

---

## Project structure

```
src/
├── app/
│   ├── layout.tsx      # Fonts, global SEO metadata, Open Graph
│   ├── page.tsx        # Assembles sections + JSON-LD structured data
│   └── globals.css     # Tailwind v4 @theme: brand colours, fonts, animations
└── components/
    ├── Nav.tsx         # Sticky nav, mobile menu, call CTA
    ├── Hero.tsx        # Headline, rating badge, info card, dual CTAs
    ├── TrustBar.tsx    # 5 credibility points
    ├── About.tsx       # Community-care story + values
    ├── Services.tsx    # 7 service cards (PLACEHOLDERS — confirm with clinic)
    ├── Reviews.tsx          # Review-inspired testimonial cards
    ├── Location.tsx         # Address, hours, embedded map, directions
    ├── BookAppointment.tsx  # Final CTA + WORKING booking form (emails the clinic)
    └── Footer.tsx           # Links, contact, demo notice

src/lib/config.ts            # Clinic name, phone, address, service dropdown options
src/app/api/book/route.ts    # Sends booking-form submissions by email (Resend)
```

---

## 📧 Booking form — how the email works

The "Request an Appointment" section (`#book`) collects **name, phone, email,
service, and a message**, then POSTs to `/api/book`, which emails the details to
the clinic's reception so they can call the patient back and book them in.

### Where the emails go (and how to change it)

The recipient is controlled by **one** environment variable — no code edits needed:

```bash
# .env.local
BOOKING_TO_EMAIL=pandeyrahul91412@gmail.com   # ← pitch phase: your inbox
```

At handover, change this single line to the clinic's reception email
(e.g. `BOOKING_TO_EMAIL=reception@theclinic.com`) and redeploy. Done.

### Turning on real email delivery (2 minutes)

The form works immediately in **demo mode** (submissions succeed and are logged
to the server console, but no email is sent — handy for showing the flow). To
send real emails:

1. Create a free account at **[resend.com](https://resend.com)**.
2. Copy an API key (Settings → API Keys).
3. Put it in `.env.local`:
   ```bash
   RESEND_API_KEY=re_xxxxxxxxxxxx
   ```
4. Restart `npm run dev`. Submissions now arrive in the `BOOKING_TO_EMAIL` inbox.

> **Test sender note:** With a brand-new free Resend account (no verified domain),
> emails can only be delivered to the address you signed up with — sign up with
> `pandeyrahul91412@gmail.com` for the pitch. For production, verify the clinic's
> domain in Resend and set `BOOKING_FROM_EMAIL` (see `.env.example`).

The clinic's service list shown in the dropdown lives in `src/lib/config.ts`.

---

## How to customise

Everything you'll likely change is plain text or a small config:

| Want to change… | Edit… |
|-----------------|-------|
| **Brand colours** | `src/app/globals.css` → the `@theme` block (navy / teal / warm tokens) |
| **Fonts** | `src/app/layout.tsx` → `Inter` / `Playfair_Display` imports |
| **Phone / address / name** | `src/lib/config.ts` (used by the booking form), plus `Hero.tsx`, `Location.tsx`, `Footer.tsx`, and the JSON-LD in `page.tsx` |
| **Booking-form recipient email** | `.env.local` → `BOOKING_TO_EMAIL` (one line) |
| **Booking dropdown services** | `src/lib/config.ts` → `serviceOptions` |
| **Hours** | `Hero.tsx`, `Location.tsx`, `Footer.tsx`, JSON-LD in `page.tsx` |
| **Services cards** | `Services.tsx` → the `services` array |
| **Reviews** | `Reviews.tsx` → the `reviews` array |
| **Photos** | Replace the gradient placeholder blocks (look for `📷` notes) with `next/image` |
| **SEO title/description** | `src/app/layout.tsx` → `metadata` |

---

## ⚠️ Before publishing — confirm with the clinic

This is a **demo built from public info and review themes**. Search the code for
`TODO`, `NOTE`, and `Confirm` comments. Specifically verify:

- [ ] **Exact opening hours** (currently placeholder: Tues–Sat, opens 8:00 AM)
- [ ] **Services offered** (the 7 service cards are common-dentistry placeholders)
- [ ] **Dentist name & credentials** (Dr. Brickman is referenced from reviews — confirm spelling/title; no credentials are fabricated)
- [ ] **Real domain** in the JSON-LD `url` field
- [ ] **Add a `RESEND_API_KEY`** to turn the booking form from demo mode into real email delivery (see the Booking form section above)
- [ ] **Point `BOOKING_TO_EMAIL`** at the clinic's reception inbox at handover
- [ ] **Remove the "demo / concept" notice** in the footer once approved
- [ ] Add real clinic / team photos

No medical claims, credentials, or services have been invented — placeholders are
clearly labelled in both the UI and code comments.
