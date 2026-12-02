// Client-safe: no zod or JSON imports, so the catalog bundle stays small.
import type { Product } from "@/lib/products";

export interface ProductFilters {
  query?: string;
  category?: string;
  dosageForm?: string;
}

/** Pure, case-insensitive filter shared by the catalog UI and unit tests. */
export function filterProducts(list: Product[], { query, category, dosageForm }: ProductFilters) {
  const terms = (query ?? "").toLowerCase().split(/\s+/).filter(Boolean);
  return list.filter((p) => {
    if (category && p.category !== category) return false;
    if (dosageForm && p.dosageForm !== dosageForm) return false;
    if (terms.length === 0) return true;
    const haystack = [p.name, p.composition, p.strength, p.category, p.dosageForm, p.id]
      .join(" ")
      .toLowerCase();
    return terms.every((t) => haystack.includes(t));
  });
}
