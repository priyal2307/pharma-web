"use client";

import { useDeferredValue, useMemo } from "react";
import { usePathname, useSearchParams } from "next/navigation";
import { SearchIcon, XIcon } from "lucide-react";
import { filterProducts } from "@/lib/product-filter";
import type { Product } from "@/lib/products";
import { ProductCard } from "@/components/product-card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

const selectClass =
  "h-10 w-full rounded-lg border border-input bg-background px-3 text-sm outline-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50";

export function ProductCatalog({
  products,
  categories,
  dosageForms,
}: {
  products: Product[];
  categories: string[];
  dosageForms: string[];
}) {
  const pathname = usePathname();
  const searchParams = useSearchParams();

  // Filters live in the URL so results are shareable and survive reloads / back navigation.
  const query = searchParams.get("q") ?? "";
  const category = searchParams.get("category") ?? "";
  const dosageForm = searchParams.get("form") ?? "";
  const deferredQuery = useDeferredValue(query);

  const results = useMemo(
    () => filterProducts(products, { query: deferredQuery, category, dosageForm }),
    [products, deferredQuery, category, dosageForm],
  );

  function update(key: string, value: string) {
    const params = new URLSearchParams(searchParams.toString());
    if (value) params.set(key, value);
    else params.delete(key);
    const qs = params.toString();
    // Native history API: Next.js syncs useSearchParams without a server round-trip.
    window.history.replaceState(null, "", qs ? `${pathname}?${qs}` : pathname);
  }

  const hasFilters = Boolean(query || category || dosageForm);

  return (
    <div className="grid gap-8 lg:grid-cols-[16rem_1fr]">
      <div role="search" aria-label="Filter products" className="h-fit space-y-5 rounded-xl border bg-card p-5 lg:sticky lg:top-24">
        <h2 className="text-base font-semibold">Filter products</h2>
        <div className="space-y-2">
          <Label htmlFor="product-search">Search</Label>
          <div className="relative">
            <SearchIcon aria-hidden="true" className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              id="product-search"
              type="search"
              placeholder="Name, composition, strength…"
              value={query}
              onChange={(e) => update("q", e.target.value)}
              className="h-10 pl-9"
            />
          </div>
        </div>
        <div className="space-y-2">
          <Label htmlFor="category-filter">Category</Label>
          <select
            id="category-filter"
            className={selectClass}
            value={category}
            onChange={(e) => update("category", e.target.value)}
          >
            <option value="">All categories</option>
            {categories.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>
        </div>
        <div className="space-y-2">
          <Label htmlFor="form-filter">Dosage form</Label>
          <select
            id="form-filter"
            className={selectClass}
            value={dosageForm}
            onChange={(e) => update("form", e.target.value)}
          >
            <option value="">All dosage forms</option>
            {dosageForms.map((f) => (
              <option key={f} value={f}>
                {f}
              </option>
            ))}
          </select>
        </div>
        {hasFilters && (
          <Button variant="outline" size="lg" className="w-full" onClick={() => window.history.replaceState(null, "", pathname)}>
            <XIcon aria-hidden="true" /> Clear filters
          </Button>
        )}
      </div>

      <section aria-labelledby="results-heading">
        <h2 id="results-heading" className="sr-only">
          Results
        </h2>
        <p role="status" aria-live="polite" className="mb-4 text-sm text-muted-foreground" data-testid="result-count">
          Showing {results.length} of {products.length} products
        </p>
        {results.length > 0 ? (
          <ul className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
            {results.map((p) => (
              <li key={p.id} className="flex">
                <div className="flex w-full flex-col [&>article]:flex-1">
                  <ProductCard product={p} />
                </div>
              </li>
            ))}
          </ul>
        ) : (
          <div className="rounded-xl border border-dashed p-10 text-center">
            <p className="font-medium">No products match your filters.</p>
            <p className="mt-1 text-sm text-muted-foreground">
              Try a different search term, or contact us — we may be able to source it.
            </p>
          </div>
        )}
      </section>
    </div>
  );
}
