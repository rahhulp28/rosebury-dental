import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import TrustBar from "@/components/TrustBar";
import About from "@/components/About";
import Services from "@/components/Services";
import Reviews from "@/components/Reviews";
import Location from "@/components/Location";
import BookAppointment from "@/components/BookAppointment";
import Footer from "@/components/Footer";

// Local Business structured data (JSON-LD) for local SEO.
// NOTE: Verify hours, geo coordinates, and services with the clinic before publishing.
const localBusinessSchema = {
  "@context": "https://schema.org",
  "@type": "Dentist",
  name: "Rosebury Square Dental Place",
  description:
    "Trusted family dental clinic in York, Toronto offering honest, patient-first dental care.",
  address: {
    "@type": "PostalAddress",
    streetAddress: "145 Marlee Ave",
    addressLocality: "York",
    addressRegion: "ON",
    postalCode: "M6B 1J9",
    addressCountry: "CA",
  },
  telephone: "+1-416-782-4475",
  url: "https://roseburysquaredental.example", // TODO: replace with real domain
  aggregateRating: {
    "@type": "AggregateRating",
    ratingValue: "4.6",
    reviewCount: "20",
  },
  // TODO: Confirm opening hours with clinic before publishing
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
      opens: "08:00",
    },
  ],
};

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessSchema) }}
      />
      <Nav />
      <main className="flex-1">
        <Hero />
        <TrustBar />
        <About />
        <Services />
        <Reviews />
        <Location />
        <BookAppointment />
      </main>
      <Footer />
    </>
  );
}
