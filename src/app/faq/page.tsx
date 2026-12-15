import type { Metadata } from "next";
import Link from "next/link";
import JsonLd from "@/components/site/JsonLd";
import PageIntro from "@/components/site/PageIntro";
import PageShell from "@/components/site/PageShell";
import { allFaqs, faqGroups } from "@/lib/faq";
import { breadcrumbJsonLd, faqJsonLd, pageMetadata } from "@/lib/seo";
import { v1 } from "@/lib/v1-tokens";

export const metadata: Metadata = pageMetadata({
  title: "FAQ: Flexible Packaging, Pouches & Laminates",
  description:
    "Answers about Trishala Laminates: products, pouch sizes, printing, lamination, film extrusion, capacity, quality checks, industries served and how to request a quote.",
  path: "/faq",
  keywords: ["flexible packaging FAQ", "pouch manufacturer Hyderabad", "laminate roll supplier", "packaging quote"],
});

export default function FaqPage() {
  return (
    <PageShell warm>
      <JsonLd data={faqJsonLd(allFaqs)} />
      <JsonLd data={breadcrumbJsonLd([["Home", "/"], ["FAQ", "/faq"]])} />
      <PageIntro
        label="FAQ"
        title="Frequently Asked Questions"
        description="Everything buyers usually ask about Trishala Laminates: our products, capabilities, quality checks and how to order."
      />

      <div className="mx-auto max-w-[980px] px-5 pb-20 md:px-8 md:pb-28">
        {faqGroups.map((group) => (
          <section key={group.title} className="mb-10 md:mb-12">
            <h2
              className="text-[clamp(1.3rem,2.4vw,1.75rem)] font-extrabold tracking-[-0.03em]"
              style={{ color: v1.ink.navy }}
            >
              {group.title}
            </h2>
            <div className="mt-4 space-y-3">
              {group.items.map((item) => (
                <details
                  key={item.q}
                  className="group rounded-2xl bg-white px-5 py-4 md:px-6"
                  style={{ boxShadow: v1.shadow.soft }}
                >
                  <summary
                    className="flex cursor-pointer list-none items-start justify-between gap-4 text-[15px] font-bold md:text-base [&::-webkit-details-marker]:hidden"
                    style={{ color: v1.ink.navy }}
                  >
                    <h3 className="font-bold">{item.q}</h3>
                    <span
                      aria-hidden
                      className="mt-0.5 flex h-6 w-6 flex-none items-center justify-center rounded-full text-lg leading-none transition-transform group-open:rotate-45"
                      style={{ background: v1.green.soft, color: v1.green.primary }}
                    >
                      +
                    </span>
                  </summary>
                  <p className="mt-3 text-sm leading-relaxed md:text-[15px]" style={{ color: v1.ink.body }}>
                    {item.a}
                  </p>
                </details>
              ))}
            </div>
          </section>
        ))}

        <div className="rounded-2xl p-6 md:p-8" style={{ background: v1.ink.navy }}>
          <p className="text-lg font-bold text-white">Still have a question?</p>
          <p className="mt-2 text-sm text-white/80">
            Tell us about your product and pack size and we&apos;ll recommend a structure and format.
          </p>
          <div className="mt-5 flex flex-wrap gap-3">
            <Link href="/contact" className="rounded-full px-5 py-2.5 text-sm font-bold text-white" style={{ background: v1.green.primary }}>
              Request a quote
            </Link>
            <Link href="/check-moq" className="rounded-full border border-white/30 px-5 py-2.5 text-sm font-bold text-white">
              Check your minimum order
            </Link>
            <Link href="/guides" className="rounded-full border border-white/30 px-5 py-2.5 text-sm font-bold text-white">
              Read our packaging guides
            </Link>
          </div>
        </div>
      </div>
    </PageShell>
  );
}
