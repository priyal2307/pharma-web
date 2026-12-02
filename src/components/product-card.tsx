import Link from "next/link";
import { ArrowRightIcon } from "lucide-react";
import type { Product } from "@/lib/products";
import { Badge } from "@/components/ui/badge";

export function ProductCard({ product, headingLevel = "h3" }: { product: Product; headingLevel?: "h2" | "h3" }) {
  const Heading = headingLevel;
  return (
    <article
      data-testid="product-card"
      className="group relative flex flex-col rounded-xl border bg-card p-5 shadow-xs transition-shadow focus-within:ring-3 focus-within:ring-ring/50 hover:shadow-md"
    >
      <div className="mb-3 flex flex-wrap gap-2">
        <Badge variant="secondary">{product.dosageForm}</Badge>
        <Badge variant="outline">{product.category}</Badge>
      </div>
      <Heading className="text-base leading-snug font-semibold">
        <Link href={`/products/${product.slug}`} className="outline-none after:absolute after:inset-0 after:rounded-xl">
          {product.name} {product.strength}
        </Link>
      </Heading>
      <p className="mt-2 line-clamp-2 text-sm text-muted-foreground">{product.composition}</p>
      <dl className="mt-4 flex flex-1 items-end justify-between gap-2 text-sm">
        <div>
          <dt className="sr-only">Pack size</dt>
          <dd className="text-muted-foreground">{product.packSize}</dd>
        </div>
        <ArrowRightIcon
          aria-hidden="true"
          className="size-4 text-primary transition-transform group-hover:translate-x-0.5"
        />
      </dl>
    </article>
  );
}
