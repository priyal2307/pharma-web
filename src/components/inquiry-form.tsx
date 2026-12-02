"use client";

import { useActionState, useEffect, useRef, useState, type FormEvent, type ReactNode } from "react";
import { useSearchParams } from "next/navigation";
import { CheckCircle2Icon, Loader2Icon } from "lucide-react";
import { submitInquiry, type InquiryState } from "@/app/contact/actions";
import { fieldErrors, inquirySchema, inquiryTypes, type Inquiry, type InquiryFieldErrors } from "@/lib/inquiry-schema";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

const selectClass =
  "h-10 w-full rounded-lg border border-input bg-background px-3 text-sm outline-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 aria-invalid:border-destructive aria-invalid:ring-3 aria-invalid:ring-destructive/20";

function Field({
  name,
  label,
  required,
  hint,
  error,
  children,
  className,
}: {
  name: keyof Inquiry;
  label: string;
  required?: boolean;
  hint?: string;
  error?: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <div className={cn("space-y-2", className)}>
      <Label htmlFor={name}>
        {label}
        {required ? (
          <span aria-hidden="true" className="text-destructive">*</span>
        ) : (
          <span className="font-normal text-muted-foreground">(optional)</span>
        )}
      </Label>
      {children}
      {hint && !error && (
        <p id={`${name}-hint`} className="text-xs text-muted-foreground">
          {hint}
        </p>
      )}
      {error && (
        <p id={`${name}-error`} className="text-sm text-destructive">
          {error}
        </p>
      )}
    </div>
  );
}

export function InquiryForm({ defaultProduct = "" }: { defaultProduct?: string }) {
  const [state, formAction, pending] = useActionState<InquiryState, FormData>(submitInquiry, { status: "idle" });
  const [clientErrors, setClientErrors] = useState<InquiryFieldErrors>({});
  const formRef = useRef<HTMLFormElement>(null);
  const successRef = useRef<HTMLDivElement>(null);

  const errors: InquiryFieldErrors = state.status === "error" ? { ...state.errors, ...clientErrors } : clientErrors;

  useEffect(() => {
    if (state.status === "success") successRef.current?.focus();
  }, [state]);

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    const data = Object.fromEntries(new FormData(e.currentTarget));
    const result = inquirySchema.safeParse(data);
    if (!result.success) {
      e.preventDefault();
      const errs = fieldErrors(result.error);
      setClientErrors(errs);
      const first = Object.keys(errs)[0];
      if (first) formRef.current?.querySelector<HTMLElement>(`[name="${first}"]`)?.focus();
      return;
    }
    setClientErrors({});
  }

  const a11y = (name: keyof Inquiry, hint = false) => ({
    id: name,
    name,
    "aria-invalid": errors[name] ? true : undefined,
    "aria-describedby": errors[name] ? `${name}-error` : hint ? `${name}-hint` : undefined,
  });

  if (state.status === "success") {
    return (
      <div
        ref={successRef}
        tabIndex={-1}
        role="status"
        className="rounded-xl border border-primary/30 bg-accent p-8 outline-none"
        data-testid="inquiry-success"
      >
        <CheckCircle2Icon aria-hidden="true" className="size-8 text-primary" />
        <h2 className="mt-4 text-xl font-semibold">Thank you — your inquiry has been received.</h2>
        <p className="mt-2 text-muted-foreground">
          Reference <strong className="font-mono text-foreground">{state.reference}</strong>. Our team typically
          responds within two business days.
        </p>
        <p className="mt-4 text-xs text-muted-foreground">
          Demo site: inquiries are validated but not yet stored or emailed.
        </p>
      </div>
    );
  }

  return (
    <form ref={formRef} action={formAction} onSubmit={onSubmit} noValidate className="space-y-6" aria-describedby="form-note">
      <p id="form-note" className="text-sm text-muted-foreground">
        Fields marked <span aria-hidden="true" className="text-destructive">*</span>
        <span className="sr-only">with an asterisk</span> are required.
      </p>

      {state.status === "error" && (
        <div role="alert" className="rounded-lg border border-destructive/40 bg-destructive/5 px-4 py-3 text-sm text-destructive">
          {state.message}
        </div>
      )}

      <div className="grid gap-6 sm:grid-cols-2">
        <Field name="name" label="Full name" required error={errors.name}>
          <Input {...a11y("name")} autoComplete="name" required className="h-10" />
        </Field>
        <Field name="company" label="Company" error={errors.company}>
          <Input {...a11y("company")} autoComplete="organization" className="h-10" />
        </Field>
        <Field name="email" label="Email" required error={errors.email}>
          <Input {...a11y("email")} type="email" autoComplete="email" required className="h-10" />
        </Field>
        <Field name="phone" label="Phone" error={errors.phone} hint="Include country code, e.g. +91">
          <Input {...a11y("phone", true)} type="tel" autoComplete="tel" className="h-10" />
        </Field>
        <Field name="country" label="Country" required error={errors.country}>
          <Input {...a11y("country")} autoComplete="country-name" required className="h-10" />
        </Field>
        <Field name="inquiryType" label="Inquiry type" required error={errors.inquiryType}>
          <select {...a11y("inquiryType")} required defaultValue={defaultProduct ? "Quote request" : ""} className={selectClass}>
            <option value="" disabled>
              Select…
            </option>
            {inquiryTypes.map((t) => (
              <option key={t} value={t}>
                {t}
              </option>
            ))}
          </select>
        </Field>
        <Field name="product" label="Product(s) of interest" error={errors.product}>
          <Input {...a11y("product")} defaultValue={defaultProduct} className="h-10" />
        </Field>
        <Field name="quantity" label="Estimated quantity" error={errors.quantity} hint="e.g. 50,000 strips / month">
          <Input {...a11y("quantity", true)} className="h-10" />
        </Field>
        <Field name="message" label="Message" required error={errors.message} className="sm:col-span-2">
          <Textarea {...a11y("message")} rows={6} required maxLength={2000} />
        </Field>
      </div>

      {/* Honeypot — hidden from people and assistive tech. */}
      <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
        <label htmlFor="website">Website</label>
        <input id="website" name="website" type="text" tabIndex={-1} autoComplete="off" />
      </div>

      <p className="text-xs text-muted-foreground">
        Please don&apos;t include personal health information. We respond to trade and business inquiries only and
        cannot provide medical advice.
      </p>

      <Button type="submit" size="lg" disabled={pending} className="h-11 px-6 text-base">
        {pending && <Loader2Icon aria-hidden="true" className="animate-spin" />}
        {pending ? "Sending…" : "Send inquiry"}
      </Button>
    </form>
  );
}

/** Reads ?product=<slug> and pre-fills the form. Must render inside <Suspense>. */
export function InquiryFormWithProduct({ productLabels }: { productLabels: Record<string, string> }) {
  const slug = useSearchParams().get("product") ?? "";
  const defaultProduct = productLabels[slug] ?? "";
  return <InquiryForm key={defaultProduct} defaultProduct={defaultProduct} />;
}
