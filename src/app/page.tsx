import Link from "next/link";
import { ArrowRightIcon, FactoryIcon, FlaskConicalIcon, GlobeIcon, ShieldCheckIcon } from "lucide-react";
import { formattedAddress, siteConfig } from "@/config/site";
import { categories, products } from "@/lib/products";
import { Container } from "@/components/page-header";
import { ProductCard } from "@/components/product-card";
import { Button } from "@/components/ui/button";

const pillars = [
  {
    icon: FactoryIcon,
    title: "In-house manufacturing",
    body: "Dedicated lines for tablets, capsules, oral liquids, sterile injectables and topicals.",
  },
  {
    icon: ShieldCheckIcon,
    title: "Quality systems",
    body: "Documented GMP practices, batch-wise QC release and full traceability from raw material to dispatch.",
  },
  {
    icon: FlaskConicalIcon,
    title: "Analytical QC lab",
    body: "Pharmacopoeial testing (IP/BP/USP) with HPLC, dissolution and stability studies.",
  },
  {
    icon: GlobeIcon,
    title: "Export ready",
    body: "Dossier support, private labelling and export-compliant packaging for distribution partners.",
  },
];

export default function HomePage() {
  const featured = products.filter((p) => p.featured).slice(0, 6);
  const orgJsonLd = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: siteConfig.name,
    url: siteConfig.url,
    email: siteConfig.contact.email,
    telephone: siteConfig.contact.phone,
    foundingDate: String(siteConfig.foundedYear),
    address: { "@type": "PostalAddress", streetAddress: formattedAddress() },
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(orgJsonLd) }} />

      <section className="relative overflow-hidden border-b bg-gradient-to-b from-accent to-background">
        <Container className="grid gap-10 py-16 sm:py-24 lg:grid-cols-[1.3fr_1fr] lg:items-center">
          <div>
            <p className="mb-3 text-sm font-semibold tracking-wide text-primary uppercase">
              Generic formulations · Since {siteConfig.foundedYear}
            </p>
            <h1 className="text-4xl font-bold tracking-tight text-balance sm:text-5xl">{siteConfig.tagline}</h1>
            <p className="mt-5 max-w-xl text-lg text-pretty text-muted-foreground">
              {siteConfig.name} manufactures and supplies a broad portfolio of generic medicines for distributors,
              hospitals and institutional buyers across India and export markets.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button asChild size="lg" className="h-11 px-5 text-base">
                <Link href="/products">
                  Browse products <ArrowRightIcon aria-hidden="true" />
                </Link>
              </Button>
              <Button asChild size="lg" variant="outline" className="h-11 px-5 text-base">
                <Link href="/contact">Request a quote</Link>
              </Button>
            </div>
          </div>

          <dl className="grid grid-cols-2 gap-4">
            {siteConfig.stats.map((s) => (
              <div key={s.label} className="rounded-xl border bg-card p-5 shadow-xs">
                <dt className="text-sm text-muted-foreground">{s.label}</dt>
                <dd className="mt-1 text-3xl font-bold text-primary">{s.value}</dd>
              </div>
            ))}
          </dl>
        </Container>
      </section>

      <section aria-labelledby="why-heading" className="py-16 sm:py-20">
        <Container>
          <h2 id="why-heading" className="text-2xl font-bold tracking-tight sm:text-3xl">
            Built for dependable supply
          </h2>
          <ul className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {pillars.map(({ icon: Icon, title, body }) => (
              <li key={title} className="rounded-xl border p-5">
                <Icon aria-hidden="true" className="size-6 text-primary" />
                <h3 className="mt-3 font-semibold">{title}</h3>
                <p className="mt-1 text-sm text-muted-foreground">{body}</p>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <section aria-labelledby="featured-heading" className="border-y bg-secondary/50 py-16 sm:py-20">
        <Container>
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <h2 id="featured-heading" className="text-2xl font-bold tracking-tight sm:text-3xl">
                Featured products
              </h2>
              <p className="mt-2 text-muted-foreground">
                A selection from our {products.length}-product portfolio across {categories.length} categories.
              </p>
            </div>
            <Link href="/products" className="font-medium text-primary hover:underline">
              View all products <span aria-hidden="true">→</span>
            </Link>
          </div>
          <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {featured.map((p) => (
              <li key={p.id} className="flex [&>article]:flex-1">
                <ProductCard product={p} />
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <section aria-labelledby="categories-heading" className="py-16 sm:py-20">
        <Container>
          <h2 id="categories-heading" className="text-2xl font-bold tracking-tight sm:text-3xl">
            Browse by category
          </h2>
          <ul className="mt-6 flex flex-wrap gap-2">
            {categories.map((c) => (
              <li key={c}>
                <Link
                  href={`/products?category=${encodeURIComponent(c)}`}
                  className="inline-flex rounded-full border px-4 py-2 text-sm font-medium hover:border-primary hover:text-primary"
                >
                  {c}
                </Link>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <section aria-labelledby="cta-heading">
        <Container>
          <div className="rounded-2xl bg-primary px-6 py-12 text-primary-foreground sm:px-12">
            <h2 id="cta-heading" className="text-2xl font-bold tracking-tight sm:text-3xl">
              Looking for a reliable manufacturing partner?
            </h2>
            <p className="mt-3 max-w-2xl opacity-90">
              Tell us the products, strengths and volumes you need. Our team typically responds within two business
              days.
            </p>
            <Button asChild size="lg" variant="secondary" className="mt-6 h-11 px-5 text-base">
              <Link href="/contact">Start an inquiry</Link>
            </Button>
          </div>
        </Container>
      </section>
    </>
  );
}
