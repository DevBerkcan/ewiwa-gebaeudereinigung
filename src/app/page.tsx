import { JsonLd } from "@/components/seo/JsonLd";
import { site, faqs } from "@/lib/site";

import { Hero } from "@/components/sections/Hero";
import { TrustBar } from "@/components/sections/TrustBar";
import { LogoMarquee } from "@/components/sections/LogoMarquee";
import { Services } from "@/components/sections/Services";
import { BeforeAfter } from "@/components/sections/BeforeAfter";
import { WhyEwiwa } from "@/components/sections/WhyEwiwa";
import { About } from "@/components/sections/About";
import { Process } from "@/components/sections/Process";
import { Testimonials } from "@/components/sections/Testimonials";
import { Contact } from "@/components/sections/Contact";
import { Faq } from "@/components/sections/Faq";

const localBusiness = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  name: site.name,
  description:
    "Gebäudereinigung für Büros, Praxen und Hausverwaltungen im Rhein-Main-Gebiet.",
  url: site.url,
  telephone: site.phoneHref.replace("tel:", ""),
  email: site.email,
  areaServed: "Rhein-Main-Gebiet",
  address: {
    "@type": "PostalAddress",
    streetAddress: site.address.street,
    addressLocality: site.address.locality,
    postalCode: site.address.postalCode,
    addressCountry: site.address.country,
  },
  knowsAbout: [
    "Büroreinigung",
    "Praxisreinigung",
    "Treppenhausreinigung",
    "Fensterreinigung",
    "Grundreinigung",
    "Unterhaltsreinigung",
  ],
};

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((f) => ({
    "@type": "Question",
    name: f.q,
    acceptedAnswer: { "@type": "Answer", text: f.a },
  })),
};

export default function Home() {
  return (
    <>
      <JsonLd data={localBusiness} />
      <JsonLd data={faqSchema} />

      <Hero />
      <TrustBar />
      <LogoMarquee />
      <Services />
      <BeforeAfter />
      <WhyEwiwa />
      <About />
      <Process />
      <Testimonials />
      <Contact />
      <Faq />
    </>
  );
}
