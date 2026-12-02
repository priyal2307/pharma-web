import type { Metadata } from "next";
import { ClockIcon, MailIcon, MapPinIcon, PhoneIcon } from "lucide-react";
import { formattedAddress, siteConfig } from "@/config/site";
import { getProductBySlug } from "@/lib/products";
import { Container, PageHeader } from "@/components/page-header";
import { InquiryForm } from "@/components/inquiry-form";

export const metadata: Metadata = {
  title: "Contact & request a quote",
  description: `Request a quote or send a product inquiry to ${siteConfig.name}.`,
  alternates: { canonical: "/contact" },
};

export default async function ContactPage({ searchParams }: { searchParams: Promise<{ product?: string }> }) {
  const { product: slug } = await searchParams;
  const product = slug ? getProductBySlug(slug) : undefined;
  const defaultProduct = product ? `${product.name} ${product.strength}` : "";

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
          <InquiryForm key={defaultProduct} defaultProduct={defaultProduct} />
        </section>
        <aside aria-labelledby="contact-details-heading" className="h-fit rounded-xl border bg-secondary/50 p-6">
          <h2 id="contact-details-heading" className="font-semibold">
            Contact details
          </h2>
          <dl className="mt-4 space-y-4 text-sm">
            {details.map(({ icon: Icon, label, value, href }) => (
              <div key={label} className="flex gap-3">
                <Icon aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-primary" />
                <div>
                  <dt className="font-medium">{label}</dt>
                  <dd className="text-muted-foreground">
                    {href ? (
                      <a href={href} className="hover:text-foreground hover:underline">
                        {value}
                      </a>
                    ) : (
                      value
                    )}
                  </dd>
                </div>
              </div>
            ))}
          </dl>
        </aside>
      </Container>
    </>
  );
}
