import { z } from "zod";
import rawProducts from "@/data/products.json";

export const productSchema = z.object({
  id: z.string(),
  slug: z.string().regex(/^[a-z0-9-]+$/),
  name: z.string().min(1),
  composition: z.string().min(1),
  strength: z.string().min(1),
  dosageForm: z.string().min(1),
  category: z.string().min(1),
  packSize: z.string().min(1),
  packaging: z.string().min(1),
  shelfLife: z.string().min(1),
  storage: z.string().min(1),
  featured: z.boolean().default(false),
});

export type Product = z.infer<typeof productSchema>;

// Validated once at module load: a malformed products.json fails the build, not the user.
export const products: Product[] = z.array(productSchema).parse(rawProducts);

const uniqueSorted = (values: string[]) =>
  Array.from(new Set(values)).sort((a, b) => a.localeCompare(b));

export const categories = uniqueSorted(products.map((p) => p.category));
export const dosageForms = uniqueSorted(products.map((p) => p.dosageForm));

export function getProductBySlug(slug: string) {
  return products.find((p) => p.slug === slug);
}

export function getRelatedProducts(product: Product, limit = 3) {
  return products
    .filter((p) => p.slug !== product.slug && p.category === product.category)
    .slice(0, limit);
}

export { filterProducts, type ProductFilters } from "@/lib/product-filter";
