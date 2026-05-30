// ─────────────────────────────────────────────────────────────
//  CLINIC CONFIG — edit these when handing the site over.
// ─────────────────────────────────────────────────────────────

export const siteConfig = {
  clinicName: "Rosebury Square Dental Place",
  phoneDisplay: "(416) 782-4475",
  phoneHref: "tel:4167824475",
  address: "145 Marlee Ave, York, ON M6B 1J9",
};

// ─────────────────────────────────────────────────────────────
//  IMAGES — easy to swap.
//
//  To change a photo, either:
//    (a) drop a new file into /public/images and update the `src` below, or
//    (b) replace the existing file in /public/images keeping the same name.
//  Keep `alt` descriptive for accessibility & SEO.
//
//  Current photos are premium stock placeholders — replace with the
//  clinic's own photos before publishing.
// ─────────────────────────────────────────────────────────────
export const images = {
  // Hero — info card top visual (bright modern treatment room).
  hero: {
    src: "/images/dental-care.jpg",
    alt: "Bright, modern dental treatment room at Rosebury Square Dental Place",
  },
  // About — main feature photo (dentist reviewing an X-ray with a patient).
  about: {
    src: "/images/clinic-interior.jpg",
    alt: "Dentist explaining a dental X-ray to a patient during a consultation",
  },
  // Spare image, ready to use anywhere (dentist examining dental scans).
  detail: {
    src: "/images/hero-detail.jpg",
    alt: "Dentist closely examining dental X-ray scans on a lightbox",
  },
};

// Services offered in the booking dropdown. Adjust to match the clinic.
export const serviceOptions = [
  "Dental Exam & Cleaning",
  "Hygiene Appointment",
  "Preventive Care",
  "Filling / Restorative",
  "Emergency Dental Concern",
  "Family / Children's Visit",
  "General Consultation",
  "Not sure — please advise",
];
