"use server";

import { fieldErrors, inquirySchema, type InquiryFieldErrors } from "@/lib/inquiry-schema";

export type InquiryState =
  | { status: "idle" }
  | { status: "error"; message: string; errors: InquiryFieldErrors }
  | { status: "success"; reference: string };

/**
 * Validates an inquiry on the server. Phase 1 has no backend: valid inquiries are
 * acknowledged but not stored. Phase 2 will persist to Supabase and notify via Resend here.
 */
export async function submitInquiry(_prev: InquiryState, formData: FormData): Promise<InquiryState> {
  const parsed = inquirySchema.safeParse(Object.fromEntries(formData));
  if (!parsed.success) {
    return { status: "error", message: "Please correct the highlighted fields.", errors: fieldErrors(parsed.error) };
  }
  const reference = `INQ-${Date.now().toString(36).toUpperCase()}`;
  if (parsed.data.website) {
    // Honeypot was filled: a bot. Pretend success so it gets no signal, and do nothing.
    return { status: "success", reference };
  }
  // TODO(phase 2): insert into Supabase `inquiries` and send a Resend notification.
  return { status: "success", reference };
}
