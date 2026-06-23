/**
 * Zentrale Inhalte & Konstanten der EWIWA-Landingpage.
 * Alle Texte 1:1 aus dem Handoff-Prototyp (EWIWA Website.dc.html).
 * Icons referenzieren lucide-react-Namen, die in den Sektionen gemappt werden.
 */

export const site = {
  name: "EWIWA GmbH",
  brand: "EWIWA",
  tagline: "Gebäudereinigung mit System",
  region: "Rhein-Main-Gebiet",
  url: "https://www.ewiwa.de",
  phone: "06131 · 000 000",
  phoneHref: "tel:+4961310000000",
  email: "kontakt@ewiwa.de",
  address: {
    company: "EWIWA GmbH",
    street: "Musterstraße 1",
    city: "55116 Mainz",
    locality: "Mainz",
    postalCode: "55116",
    country: "DE",
  },
} as const;

export const nav = [
  { label: "Leistungen", href: "#leistungen" },
  { label: "Über uns", href: "#ueber-uns" },
  { label: "Ablauf", href: "#ablauf" },
  { label: "Referenzen", href: "#referenzen" },
  { label: "FAQ", href: "#faq" },
] as const;

export const heroTrust = [
  "Voll versichert",
  "DIN 77400",
  "Innungsmitglied",
] as const;

export const stats = [
  { value: 12, suffix: "", prefix: "", label: "Jahre Erfahrung" },
  { value: 300, suffix: "+", prefix: "", label: "betreute Objekte" },
  { value: 24, suffix: " h", prefix: "< ", label: "Reaktionszeit" },
  { value: 98, suffix: " %", prefix: "", label: "Vertragstreue" },
] as const;

export const logos = [
  "Hausverwaltungen",
  "Arztpraxen",
  "Kanzleien",
  "Bürogebäude",
  "Eigentümergemeinschaften",
  "Gewerbeobjekte",
] as const;

export type Service = {
  icon: string;
  title: string;
  desc: string;
};

export const services: Service[] = [
  {
    icon: "Building2",
    title: "Büroreinigung",
    desc: "Tägliche bis wöchentliche Unterhaltsreinigung für Büros und Verwaltungen — diskret, außerhalb Ihrer Arbeitszeiten.",
  },
  {
    icon: "Stethoscope",
    title: "Praxisreinigung",
    desc: "Hygienegerechte Reinigung für Arzt- und Zahnarztpraxen nach geltenden Anforderungen — gründlich und dokumentiert.",
  },
  {
    icon: "Footprints",
    title: "Treppenhausreinigung",
    desc: "Zuverlässige Pflege von Treppenhäusern und Gemeinschaftsflächen für Hausverwaltungen und Eigentümergemeinschaften.",
  },
  {
    icon: "PanelsTopLeft",
    title: "Fensterreinigung",
    desc: "Streifenfreie Glas- und Rahmenreinigung, auch für große Glasfronten und schwer erreichbare Flächen.",
  },
  {
    icon: "Sparkles",
    title: "Grundreinigung",
    desc: "Intensive Tiefenreinigung bei Bezug, Auszug oder turnusmäßig — bringt Böden und Oberflächen in den Originalzustand.",
  },
  {
    icon: "CalendarCheck",
    title: "Unterhaltsreinigung",
    desc: "Feste Reinigungsintervalle mit gleichbleibendem Team und klaren Leistungsverzeichnissen — planbar und verlässlich.",
  },
];

export type Reason = {
  icon: string;
  title: string;
  desc: string;
};

export const reasons: Reason[] = [
  {
    icon: "UserRound",
    title: "Fester Ansprechpartner",
    desc: "Ein Objektleiter, der Ihr Gebäude kennt — keine wechselnden Teams, keine Hotline.",
  },
  {
    icon: "BadgeCheck",
    title: "Geprüfte Standards",
    desc: "Arbeit nach DIN 77400, Innungsmitglied, voll versichert — Nachweise jederzeit.",
  },
  {
    icon: "Receipt",
    title: "Transparente Festpreise",
    desc: "Klares Leistungsverzeichnis, ein Festpreis. Keine versteckten Posten, keine Überraschungen.",
  },
  {
    icon: "Zap",
    title: "Schnelle Reaktion",
    desc: "Antwort auf Anfragen in unter 24 Stunden — und feste Erreichbarkeit für Bestandskunden.",
  },
];

export type Step = {
  no: string;
  title: string;
  desc: string;
};

export const steps: Step[] = [
  {
    no: "01",
    title: "Anfrage",
    desc: "Sie schildern Objekt, Fläche und Wunschintervall — telefonisch oder per Formular.",
  },
  {
    no: "02",
    title: "Begehung",
    desc: "Wir sehen uns Ihr Gebäude vor Ort an und erfassen den genauen Bedarf.",
  },
  {
    no: "03",
    title: "Angebot",
    desc: "Sie erhalten ein transparentes Festpreis-Angebot mit klarem Leistungsverzeichnis.",
  },
  {
    no: "04",
    title: "Start",
    desc: "Ihr fester Objektleiter übernimmt — zuverlässig, ab dem ersten Tag.",
  },
];

export type Review = {
  quote: string;
  name: string;
  role: string;
  initials: string;
};

export const reviews: Review[] = [
  {
    quote:
      "Seit dem Wechsel zu EWIWA bekommen wir nie wieder Beschwerden aus dem Team. Einfach erledigt.",
    name: "Dr. M. Hoffmann",
    role: "Praxisleitung, Wiesbaden",
    initials: "MH",
  },
  {
    quote:
      "Ein fester Ansprechpartner, der unsere 14 Objekte kennt. Genau das hatten wir vorher nie.",
    name: "S. Bauer",
    role: "Hausverwaltung, Frankfurt",
    initials: "SB",
  },
  {
    quote:
      "Pünktlich, dokumentiert, nachweisbar sauber. Für eine Kanzlei ist genau das entscheidend.",
    name: "T. Krüger",
    role: "Partner, Kanzlei Mainz",
    initials: "TK",
  },
];

export const objektarten = [
  "Büro / Verwaltung",
  "Arzt- / Zahnarztpraxis",
  "Treppenhaus / Wohnanlage",
  "Kanzlei",
  "Sonstiges Gewerbe",
] as const;

export type Faq = { q: string; a: string };

export const faqs: Faq[] = [
  {
    q: "Wie schnell erhalten wir ein Angebot?",
    a: "In der Regel innerhalb von 24 Stunden nach Ihrer Anfrage. Nach einer kurzen Begehung vor Ort erhalten Sie ein transparentes Festpreis-Angebot mit klarem Leistungsverzeichnis.",
  },
  {
    q: "Arbeiten Sie mit festen Ansprechpartnern?",
    a: "Ja. Jedes Objekt wird von einem festen Objektleiter betreut, der Ihr Gebäude und Ihre Anforderungen kennt — keine wechselnden Subunternehmer, keine anonyme Hotline.",
  },
  {
    q: "Sind Sie versichert und zertifiziert?",
    a: "EWIWA ist Mitglied der Gebäudereiniger-Innung, arbeitet nach DIN 77400 und verfügt über eine umfassende Betriebshaftpflicht. Nachweise legen wir Ihnen jederzeit vor.",
  },
  {
    q: "Was passiert bei Krankheit oder Ausfall?",
    a: "Wir stellen die Vertretung sicher. Durch eingespielte Teams und klare Leistungsverzeichnisse bleibt die Reinigung auch bei Ausfällen in gewohnter Qualität gewährleistet.",
  },
  {
    q: "Gibt es Mindestlaufzeiten?",
    a: "Wir bieten flexible Modelle — von der einmaligen Grundreinigung bis zum laufenden Unterhaltsvertrag. Die Konditionen besprechen wir individuell und transparent.",
  },
];

export const footerLinks = {
  leistungen: [
    "Büroreinigung",
    "Praxisreinigung",
    "Fensterreinigung",
    "Grundreinigung",
  ],
  unternehmen: ["Über uns", "Ablauf", "Referenzen", "FAQ", "Kontakt"],
} as const;

export const seals = ["INNUNG", "DIN 77400", "VERSICHERT"] as const;
