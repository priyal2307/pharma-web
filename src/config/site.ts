/**
 * Single source of truth for every company-specific value on the site.
 *
 * The brand below is a FICTIONAL PLACEHOLDER. To launch for a real company,
 * edit this file (and the colour tokens in `src/app/globals.css`, marked
 * "BRAND COLOURS") — no other file should hard-code company details.
 */
export const siteConfig = {
  name: "Helixa Pharmaceuticals",
  shortName: "Helixa",
  legalName: "Helixa Pharmaceuticals Pvt. Ltd. (placeholder)",
  tagline: "Quality generic formulations, made with care.",
  description:
    "Helixa Pharmaceuticals is a placeholder brand for a manufacturer and exporter of generic pharmaceutical formulations — tablets, capsules, oral liquids, injectables and topicals.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  foundedYear: 2008,
  isPlaceholder: true,

  contact: {
    email: "inquiries@example.com",
    phone: "+91 00000 00000",
    phoneHref: "tel:+910000000000",
    hours: "Mon–Sat, 9:30 am – 6:30 pm IST",
    address: {
      street: "Plot 00, Sample Industrial Estate",
      city: "Ahmedabad",
      region: "Gujarat",
      postalCode: "380000",
      country: "India",
    },
  },

  social: {
    linkedin: "https://www.linkedin.com/",
  },

  stats: [
    { label: "Years of manufacturing", value: "15+" },
    { label: "Formulations in portfolio", value: "20+" },
    { label: "Export markets served", value: "12" },
    { label: "Dosage forms", value: "9" },
  ],

  nav: [
    { href: "/", label: "Home" },
    { href: "/about", label: "About" },
    { href: "/products", label: "Products" },
    { href: "/certifications", label: "Certifications" },
    { href: "/contact", label: "Contact" },
  ],
} as const;

export type SiteConfig = typeof siteConfig;

export function formattedAddress(separator = ", ") {
  const a = siteConfig.contact.address;
  return [a.street, `${a.city} ${a.postalCode}`, a.region, a.country].join(separator);
}
