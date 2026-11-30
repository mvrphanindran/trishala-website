import type { Metadata } from "next";
import Link from "next/link";
import JsonLd from "@/components/site/JsonLd";
import PageIntro from "@/components/site/PageIntro";
import PageShell from "@/components/site/PageShell";
import { guides } from "@/lib/guides";
import { breadcrumbJsonLd, pageMetadata } from "@/lib/seo";
import { v1 } from "@/lib/v1-tokens";

export const metadata: Metadata = pageMetadata({
  title: "Flexible Packaging Buyer Guides",
  description:
    "Practical guides from Trishala Laminates on choosing packaging: spice packaging, stand-up vs pillow pouches, and how to pick the right laminate structure.",
  path: "/guides",
});

export default function GuidesPage() {
  return (
    <PageShell warm>
      <JsonLd data={breadcrumbJsonLd([["Home", "/"], ["Guides", "/guides"]])} />
      <PageIntro
        label="Guides"
        title="Packaging Buyer Guides"
        description="Straightforward advice on choosing materials and formats for your product, from the team at Trishala Laminates."
      />
      <div className="mx-auto grid max-w-[1380px] gap-5 px-5 pb-24 md:grid-cols-3 md:px-8">
        {guides.map((g) => (
          <Link
            key={g.slug}
            href={`/guides/${g.slug}`}
            className="group flex flex-col rounded-2xl bg-white p-6 transition-shadow hover:shadow-lg"
            style={{ boxShadow: v1.shadow.soft }}
          >
            <p className="text-[11px] font-bold uppercase tracking-[0.22em]" style={{ color: v1.green.primary }}>
              Buyer guide
            </p>
            <h2 className="mt-3 text-lg font-extrabold leading-snug" style={{ color: v1.ink.navy }}>
              {g.title}
            </h2>
            <p className="mt-3 flex-1 text-sm leading-relaxed" style={{ color: v1.ink.body }}>
              {g.description}
            </p>
            <span className="mt-5 text-sm font-bold group-hover:underline" style={{ color: v1.green.primary }}>
              Read the guide →
            </span>
          </Link>
        ))}
      </div>
    </PageShell>
  );
}
