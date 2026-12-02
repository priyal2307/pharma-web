import type { Metadata } from "next";
import { Suspense } from "react";
import { categories, dosageForms, products } from "@/lib/products";
import { Container, PageHeader } from "@/components/page-header";
import { ProductCatalog } from "@/components/product-catalog";
import { ProductCard } from "@/components/product-card";

export const metadata: Metadata = {
  title: "Products",
  description: `Browse ${products.length} generic pharmaceutical formulations by category and dosage form — tablets, capsules, oral liquids, injectables and more.`,
  alternates: { canonical: "/products" },
};

/** Server-rendered, unfiltered list shown until the client catalog hydrates (and for no-JS crawlers). */
function StaticCatalog() {
  return (
    <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {products.map((p) => (
        <li key={p.id} className="flex [&>article]:flex-1">
          <ProductCard product={p} />
        </li>
      ))}
    </ul>
  );
}

export default function ProductsPage() {
  return (
    <>
      <PageHeader eyebrow="Product portfolio" title="Our products">
        <p>
          Search our portfolio of generic formulations, or filter by therapeutic category and dosage form. Contact us
          for strengths, pack sizes or products not listed here.
        </p>
      </PageHeader>
      <Container className="py-12">
        <Suspense fallback={<StaticCatalog />}>
          <ProductCatalog products={products} categories={categories} dosageForms={dosageForms} />
        </Suspense>
      </Container>
    </>
  );
}
