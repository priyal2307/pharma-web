import { describe, expect, it } from "vitest";
import { fieldErrors, inquirySchema } from "@/lib/inquiry-schema";

const valid = {
  name: "Asha Patel",
  email: "asha@example.com",
  country: "India",
  inquiryType: "Quote request",
  message: "Please quote 10,000 strips per month.",
};

describe("inquirySchema", () => {
  it("accepts a minimal valid inquiry", () => {
    expect(inquirySchema.safeParse(valid).success).toBe(true);
  });

  it("accepts empty optional fields as submitted by a form", () => {
    expect(inquirySchema.safeParse({ ...valid, company: "", phone: "", product: "", quantity: "", website: "" }).success).toBe(true);
  });

  it("reports a friendly message per invalid field", () => {
    const r = inquirySchema.safeParse({ ...valid, email: "nope", message: "hi", phone: "abc" });
    expect(r.success).toBe(false);
    const errs = fieldErrors(r.error!);
    expect(errs.email).toMatch(/valid email/);
    expect(errs.message).toMatch(/at least 10/);
    expect(errs.phone).toMatch(/valid phone/);
  });

  it("rejects unknown inquiry types", () => {
    expect(inquirySchema.safeParse({ ...valid, inquiryType: "Spam" }).success).toBe(false);
  });
});
