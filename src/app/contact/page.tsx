import type { Metadata } from "next";
import { ClockIcon, MailIcon, MapPinIcon, PhoneIcon } from "lucide-react";
import { formattedAddress, siteConfig } from "@/config/site";
import { Suspense } from "react";
import { products } from "@/lib/products";
import { Container, PageHeader } from "@/components/page-header";
import { InquiryForm, InquiryFormWithProduct } from "@/components/inquiry-form";

export const metadata: Metadata = {
  title: "Contact & request a quote",
  description: `Request a quote or send a product inquiry to ${siteConfig.name}.`,
  alternates: { canonical: "/contact" },
};

// Small slug → label map so the client form can pre-fill ?product= while this page stays static.
const productLabels = Object.fromEntries(products.map((p) => [p.slug, `${p.name} ${p.strength}`]));

export default function ContactPage() {
  const details = [
    { icon: MailIcon, label: "Email", value: siteConfig.contact.email, href: `mailto:${siteConfig.contact.email}` },
    { icon: PhoneIcon, label: "Phone", value: siteConfig.contact.phone, href: siteConfig.contact.phoneHref },
    { icon: MapPinIcon, label: "Address", value: formattedAddress() },
    { icon: ClockIcon, label: "Hours", value: siteConfig.contact.hours },
  ];

  return (
    <>
      <PageHeader eyebrow="Contact" title="Request a quote">
        <p>Tell us what you need — products, strengths, pack sizes and volumes — and our team will get back to you.</p>
      </PageHeader>
      <Container className="grid gap-12 py-12 lg:grid-cols-[1fr_20rem]">
        <section aria-label="Inquiry form">
          <Suspense fallback={<InquiryForm />}>
            <InquiryFormWithProduct productLabels={productLabels} />
          </Suspense>
        </section>
        <aside aria-labelledby="contact-details-heading" className="h-fit rounded-xl border bg-secondary/50 p-6">
          <h2 id="contact-details-heading" className="font-semibold">
            Contact details
          </h2>
          <dl className="mt-4 space-y-4 text-sm">
            {details.map(({ icon: Icon, label, value, href }) => (
              <div key={label} className="grid grid-cols-[1rem_1fr] gap-x-3">
                <dt className="contents font-medium">
                  <Icon aria-hidden="true" className="mt-0.5 size-4 text-primary" />
                  <span className="font-medium">{label}</span>
                </dt>
                <dd className="col-start-2 text-muted-foreground">
                  {href ? (
                    <a href={href} className="hover:text-foreground hover:underline">
                      {value}
                    </a>
                  ) : (
                    value
                  )}
                </dd>
              </div>
            ))}
          </dl>
        </aside>
      </Container>
    </>
  );
}
