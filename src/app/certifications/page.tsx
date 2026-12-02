import type { Metadata } from "next";
import Link from "next/link";
import { AwardIcon, ClipboardCheckIcon, FileCheck2Icon, LeafIcon } from "lucide-react";
import { siteConfig } from "@/config/site";
import { Container, PageHeader } from "@/components/page-header";

export const metadata: Metadata = {
  title: "Certifications & quality",
  description: `Quality certifications and manufacturing standards at ${siteConfig.name}.`,
  alternates: { canonical: "/certifications" },
};

// PLACEHOLDER certificates — replace with the real company's certificates, numbers and validity dates.
const certifications = [
  {
    icon: AwardIcon,
    name: "WHO-GMP",
    issuer: "State Food & Drug Control Administration (placeholder)",
    scope: "Manufacture of tablets, capsules, oral liquids and external preparations.",
    ref: "GMP/XXXX/0000",
  },
  {
    icon: ClipboardCheckIcon,
    name: "Schedule M (Revised) compliance",
    issuer: "Self-declared, audited by licensing authority (placeholder)",
    scope: "Good manufacturing practices for pharmaceutical products.",
    ref: "—",
  },
  {
    icon: FileCheck2Icon,
    name: "ISO 9001:2015",
    issuer: "Accredited certification body (placeholder)",
    scope: "Quality management system for manufacture and supply of pharmaceutical formulations.",
    ref: "QMS-0000-0000",
  },
  {
    icon: LeafIcon,
    name: "ISO 14001:2015",
    issuer: "Accredited certification body (placeholder)",
    scope: "Environmental management system for manufacturing operations.",
    ref: "EMS-0000-0000",
  },
];

const practices = [
  "Approved vendor programme with incoming raw-material testing",
  "Batch manufacturing records and line clearance for every batch",
  "In-process and finished-product QC against IP / BP / USP specifications",
  "Ongoing stability studies under ICH climatic-zone conditions",
  "Documented change control, deviation and CAPA management",
  "Product recall and complaint-handling procedures",
];

export default function CertificationsPage() {
  return (
    <>
      <PageHeader eyebrow="Quality" title="Certifications & quality standards">
        <p>Quality is built into every step of our process — from vendor qualification to batch release.</p>
      </PageHeader>

      <Container className="py-16">
        <div
          role="note"
          className="mb-10 rounded-lg border border-amber-300 bg-amber-50 px-4 py-3 text-sm text-amber-950"
        >
          <strong>Demo content:</strong> the certificates below are placeholders for a fictional company and do not
          represent real certifications.
        </div>

        <h2 className="sr-only">Certificates</h2>
        <ul className="grid gap-6 md:grid-cols-2">
          {certifications.map(({ icon: Icon, name, issuer, scope, ref }) => (
            <li key={name} className="flex gap-4 rounded-xl border p-6">
              <div className="flex size-12 shrink-0 items-center justify-center rounded-lg bg-accent">
                <Icon aria-hidden="true" className="size-6 text-primary" />
              </div>
              <div>
                <h3 className="text-lg font-semibold">{name}</h3>
                <p className="mt-1 text-sm text-muted-foreground">{scope}</p>
                <dl className="mt-3 grid grid-cols-[auto_1fr] gap-x-3 gap-y-1 text-sm">
                  <dt className="font-medium">Issued by</dt>
                  <dd className="text-muted-foreground">{issuer}</dd>
                  <dt className="font-medium">Reference</dt>
                  <dd className="text-muted-foreground">{ref}</dd>
                </dl>
              </div>
            </li>
          ))}
        </ul>

        <section aria-labelledby="practices-heading" className="mt-16 rounded-2xl border bg-secondary/50 p-8">
          <h2 id="practices-heading" className="text-2xl font-bold tracking-tight">
            Our quality practices
          </h2>
          <ul className="mt-6 grid gap-3 sm:grid-cols-2">
            {practices.map((p) => (
              <li key={p} className="flex gap-3">
                <span aria-hidden="true" className="mt-2 size-2 shrink-0 rounded-full bg-primary" />
                <span>{p}</span>
              </li>
            ))}
          </ul>
          <p className="mt-8 text-muted-foreground">
            Certificates of analysis and regulatory documents are available to qualified partners on request.{" "}
            <Link href="/contact" className="font-medium text-primary underline-offset-4 hover:underline">
              Contact our team
            </Link>
            .
          </p>
        </section>
      </Container>
    </>
  );
}
