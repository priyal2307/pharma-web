import Link from "next/link";
import { formattedAddress, siteConfig } from "@/config/site";
import { Logo } from "@/components/logo";

export function SiteFooter() {
  const year = new Date().getFullYear();
  return (
    <footer className="mt-24 border-t bg-secondary/60">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-12 sm:px-6 md:grid-cols-[2fr_1fr_1.5fr]">
        <div className="space-y-3">
          <Logo />
          <p className="max-w-sm text-sm text-muted-foreground">{siteConfig.tagline}</p>
        </div>

        <nav aria-label="Footer">
          <h2 className="mb-3 text-sm font-semibold">Company</h2>
          <ul className="space-y-2 text-sm">
            {siteConfig.nav.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="text-muted-foreground hover:text-foreground hover:underline">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <h2 className="mb-3 text-sm font-semibold">Contact</h2>
          <address className="space-y-2 text-sm not-italic text-muted-foreground">
            <p>{formattedAddress()}</p>
            <p>
              <a href={`mailto:${siteConfig.contact.email}`} className="hover:text-foreground hover:underline">
                {siteConfig.contact.email}
              </a>
            </p>
            <p>
              <a href={siteConfig.contact.phoneHref} className="hover:text-foreground hover:underline">
                {siteConfig.contact.phone}
              </a>
            </p>
          </address>
        </div>
      </div>

      <div className="border-t">
        <div className="mx-auto max-w-6xl space-y-2 px-4 py-6 text-xs text-muted-foreground sm:px-6">
          <p>
            Product information on this site is provided for trade and business inquiries only. It is not medical
            advice and makes no claims about the treatment of any condition. Prescription medicines should be used only
            under the guidance of a registered medical practitioner.
          </p>
          <p>
            © {year} {siteConfig.legalName}.{" "}
            {siteConfig.isPlaceholder && "Demonstration website: contact details, certifications and product data are placeholders."}
          </p>
        </div>
      </div>
    </footer>
  );
}
