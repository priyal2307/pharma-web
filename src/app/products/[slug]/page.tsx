import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ChevronRightIcon } from "lucide-react";
import { siteConfig } from "@/config/site";
import { getProductBySlug, getRelatedProducts, products } from "@/lib/products";
import { Container } from "@/components/page-header";
import { ProductCard } from "@/components/product-card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

type Params = { slug: string };

export const dynamicParams = false;

export function generateStaticParams(): Params[] {
  return products.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) return {};
  const title = `${product.name} ${product.strength}`;
  return {
    title,
    description: `${title} (${product.dosageForm}) — ${product.composition}. Pack size: ${product.packSize}. Request a quote from ${siteConfig.name}.`,
    alternates: { canonical: `/products/${product.slug}` },
    openGraph: { title, url: `/products/${product.slug}` },
  };
}

export default async function ProductPage({ params }: { params: Promise<Params> }) {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) notFound();

  const related = getRelatedProducts(product);
  const specs: [string, string][] = [
    ["Product code", product.id],
    ["Composition", product.composition],
    ["Strength", product.strength],
    ["Dosage form", product.dosageForm],
    ["Category", product.category],
    ["Pack size", product.packSize],
    ["Packaging", product.packaging],
    ["Shelf life", product.shelfLife],
    ["Storage", product.storage],
  ];

  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: siteConfig.url },
      { "@type": "ListItem", position: 2, name: "Products", item: `${siteConfig.url}/products` },
      { "@type": "ListItem", position: 3, name: product.name, item: `${siteConfig.url}/products/${product.slug}` },
    ],
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }} />
      <Container className="py-10">
        <nav aria-label="Breadcrumb" className="mb-8 text-sm">
          <ol className="flex flex-wrap items-center gap-1 text-muted-foreground">
            <li className="flex items-center gap-1">
              <Link href="/" className="hover:text-foreground hover:underline">Home</Link>
              <ChevronRightIcon aria-hidden="true" className="size-4" />
            </li>
            <li className="flex items-center gap-1">
              <Link href="/products" className="hover:text-foreground hover:underline">Products</Link>
              <ChevronRightIcon aria-hidden="true" className="size-4" />
            </li>
            <li aria-current="page" className="font-medium text-foreground">
              {product.name}
            </li>
          </ol>
        </nav>

        <div className="grid gap-10 lg:grid-cols-[1.5fr_1fr]">
          <div>
            <div className="mb-4 flex flex-wrap gap-2">
              <Badge variant="secondary">{product.dosageForm}</Badge>
              <Badge variant="outline">{product.category}</Badge>
            </div>
            <h1 className="text-3xl font-bold tracking-tight text-balance sm:text-4xl">
              {product.name} <span className="text-primary">{product.strength}</span>
            </h1>
            <p className="mt-4 text-lg text-muted-foreground">{product.composition}</p>

            <h2 className="mt-10 mb-4 text-xl font-semibold">Product specifications</h2>
            <dl className="divide-y rounded-xl border">
              {specs.map(([label, value]) => (
                <div key={label} className="grid gap-1 px-5 py-3 sm:grid-cols-[10rem_1fr] sm:gap-4">
                  <dt className="text-sm font-medium text-muted-foreground">{label}</dt>
                  <dd className="text-sm">{value}</dd>
                </div>
              ))}
            </dl>
            <p className="mt-4 text-xs text-muted-foreground">
              Information is provided for trade reference only and is not medical advice. Refer to the approved package
              insert for complete product information.
            </p>
          </div>

          <aside aria-labelledby="quote-heading" className="h-fit rounded-xl border bg-accent/60 p-6 lg:sticky lg:top-24">
            <h2 id="quote-heading" className="text-lg font-semibold">
              Interested in this product?
            </h2>
            <p className="mt-2 text-sm text-muted-foreground">
              Request pricing, MOQ, lead times or private-label options for {product.name} {product.strength}.
            </p>
            <Button asChild size="lg" className="mt-5 h-11 w-full text-base">
              <Link href={`/contact?product=${encodeURIComponent(product.slug)}`}>Request a quote</Link>
            </Button>
          </aside>
        </div>

        {related.length > 0 && (
          <section aria-labelledby="related-heading" className="mt-16">
            <h2 id="related-heading" className="text-xl font-semibold">
              More in {product.category}
            </h2>
            <ul className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {related.map((p) => (
                <li key={p.id} className="flex [&>article]:flex-1">
                  <ProductCard product={p} />
                </li>
              ))}
            </ul>
          </section>
        )}
      </Container>
    </>
  );
}
