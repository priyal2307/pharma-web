import { z } from "zod";

export const inquiryTypes = ["Quote request", "Product information", "Distribution / partnership", "Other"] as const;

/** Shared by the client form and the server action, so both validate identically. */
export const inquirySchema = z.object({
  name: z.string().trim().min(2, "Please enter your full name.").max(100),
  company: z.string().trim().max(120).optional().or(z.literal("")),
  email: z.email("Please enter a valid email address.").trim(),
  phone: z
    .string()
    .trim()
    .regex(/^[+()\d\s-]{7,20}$/, "Please enter a valid phone number.")
    .optional()
    .or(z.literal("")),
  country: z.string().trim().min(2, "Please enter your country.").max(60),
  inquiryType: z.enum(inquiryTypes, { message: "Please choose an inquiry type." }),
  product: z.string().trim().max(120).optional().or(z.literal("")),
  quantity: z.string().trim().max(60).optional().or(z.literal("")),
  message: z
    .string()
    .trim()
    .min(10, "Please add a few details (at least 10 characters).")
    .max(2000, "Please keep your message under 2000 characters."),
  // Honeypot: real users never see or fill this field.
  website: z.string().max(0).optional().or(z.literal("")),
});

export type Inquiry = z.infer<typeof inquirySchema>;
export type InquiryFieldErrors = Partial<Record<keyof Inquiry, string>>;

export function fieldErrors(error: z.ZodError): InquiryFieldErrors {
  const out: InquiryFieldErrors = {};
  for (const issue of error.issues) {
    const key = issue.path[0] as keyof Inquiry | undefined;
    if (key && !out[key]) out[key] = issue.message;
  }
  return out;
}
