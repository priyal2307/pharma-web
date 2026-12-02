import { describe, expect, it } from "vitest";
import { categories, dosageForms, filterProducts, getProductBySlug, getRelatedProducts, products } from "@/lib/products";

describe("product catalog data", () => {
  it("has ~20 products with unique ids and slugs", () => {
    expect(products.length).toBeGreaterThanOrEqual(20);
    expect(new Set(products.map((p) => p.id)).size).toBe(products.length);
    expect(new Set(products.map((p) => p.slug)).size).toBe(products.length);
  });

  it("derives sorted category and dosage-form lists", () => {
    expect(categories).toEqual([...categories].sort((a, b) => a.localeCompare(b)));
    expect(dosageForms).toContain("Tablet");
  });

  it("contains no medical or treatment claims", () => {
    const banned = /\b(treat|treats|treatment|cure|cures|relief|relieves|prevents?|indicated|indication|therapy for)\b/i;
    for (const p of products) {
      expect(JSON.stringify(p)).not.toMatch(banned);
    }
  });

  it("looks up products by slug and finds related items in the same category", () => {
    const p = getProductBySlug("paracetamol-tablets-500-mg");
    expect(p?.strength).toBe("500 mg");
    const related = getRelatedProducts(p!);
    expect(related.every((r) => r.category === p!.category && r.slug !== p!.slug)).toBe(true);
  });
});

describe("filterProducts", () => {
  it("returns everything with no filters", () => {
    expect(filterProducts(products, {})).toHaveLength(products.length);
  });

  it("searches case-insensitively across name and composition, matching all terms", () => {
    const r = filterProducts(products, { query: "AMOXICILLIN 500" });
    expect(r.map((p) => p.slug)).toEqual(["amoxicillin-capsules-500-mg"]);
  });

  it("filters by category and dosage form together", () => {
    const r = filterProducts(products, { category: "Anti-infectives", dosageForm: "Injection" });
    expect(r).toHaveLength(1);
    expect(r[0].name).toMatch(/Ceftriaxone/);
  });

  it("returns an empty list when nothing matches", () => {
    expect(filterProducts(products, { query: "zzz-not-a-drug" })).toEqual([]);
  });
});
