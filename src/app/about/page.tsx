import type { Metadata } from "next";
import Link from "next/link";
import { siteConfig } from "@/config/site";
import { Container, PageHeader } from "@/components/page-header";

export const metadata: Metadata = {
  title: "About us",
  description: `Learn about ${siteConfig.name}: our history, manufacturing capabilities and commitment to quality.`,
  alternates: { canonical: "/about" },
};

const milestones = [
  { year: siteConfig.foundedYear, text: "Company founded with a single tablet manufacturing line." },
  { year: siteConfig.foundedYear + 4, text: "Added capsule and oral liquid production blocks." },
  { year: siteConfig.foundedYear + 8, text: "Commissioned a sterile injectables facility and analytical QC laboratory." },
  { year: siteConfig.foundedYear + 12, text: "Began supplying distribution partners in export markets." },
];

const values = [
  { title: "Quality first", text: "Every batch is tested and released by our QC team against pharmacopoeial specifications." },
  { title: "Transparency", text: "Clear documentation, honest lead times and responsive communication with every partner." },
  { title: "Accessibility", text: "A focus on affordable generic formulations that widen access to essential medicines." },
];

export default function AboutPage() {
  return (
    <>
      <PageHeader eyebrow="About us" title={`${siteConfig.shortName} at a glance`}>
        <p>
          {siteConfig.name} is a manufacturer of generic pharmaceutical formulations, partnering with distributors,
          hospitals and institutional buyers since {siteConfig.foundedYear}.
        </p>
      </PageHeader>

      <Container className="grid gap-12 py-16 lg:grid-cols-2">
        <section aria-labelledby="story-heading" className="space-y-4 text-pretty">
          <h2 id="story-heading" className="text-2xl font-bold tracking-tight">
            Our story
          </h2>
          <p className="text-muted-foreground">
            What started as a small tablet line has grown into a multi-dosage-form facility producing tablets,
            capsules, oral liquids, sterile injectables, ophthalmic drops and topical preparations. Our focus has stayed
            the same: consistent quality at a fair price.
          </p>
          <p className="text-muted-foreground">
            We work closely with our partners on product selection, private labelling and regulatory documentation, so
            they can bring dependable products to their markets with confidence.
          </p>
        </section>

        <section aria-labelledby="timeline-heading">
          <h2 id="timeline-heading" className="text-2xl font-bold tracking-tight">
            Milestones
          </h2>
          <ol className="mt-6 space-y-6 border-l-2 border-primary/30 pl-6">
            {milestones.map((m) => (
              <li key={m.year} className="relative">
                <span aria-hidden="true" className="absolute top-1.5 -left-[1.95rem] size-3 rounded-full bg-primary" />
                <p className="font-semibold text-primary">{m.year}</p>
                <p className="text-muted-foreground">{m.text}</p>
              </li>
            ))}
          </ol>
        </section>
      </Container>

      <section aria-labelledby="values-heading" className="border-y bg-secondary/50 py-16">
        <Container>
          <h2 id="values-heading" className="text-2xl font-bold tracking-tight">
            What we stand for
          </h2>
          <ul className="mt-8 grid gap-6 md:grid-cols-3">
            {values.map((v) => (
              <li key={v.title} className="rounded-xl border bg-card p-6">
                <h3 className="font-semibold">{v.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{v.text}</p>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <Container className="pt-16">
        <p className="text-lg">
          Want to know more about our capabilities?{" "}
          <Link href="/certifications" className="font-medium text-primary underline-offset-4 hover:underline">
            See our quality certifications
          </Link>{" "}
          or{" "}
          <Link href="/contact" className="font-medium text-primary underline-offset-4 hover:underline">
            get in touch
          </Link>
          .
        </p>
      </Container>
    </>
  );
}
