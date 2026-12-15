import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import JsonLd from "@/components/site/JsonLd";
import PageIntro from "@/components/site/PageIntro";
import PageShell from "@/components/site/PageShell";
import { getGuide, guides } from "@/lib/guides";
import { articleJsonLd, breadcrumbJsonLd, pageMetadata } from "@/lib/seo";
import { v1 } from "@/lib/v1-tokens";

type GuidePageProps = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return guides.map((g) => ({ slug: g.slug }));
}

export async function generateMetadata({ params }: GuidePageProps): Promise<Metadata> {
  const { slug } = await params;
  const guide = getGuide(slug);
  if (!guide) return {};
  return pageMetadata({ title: guide.title, description: guide.description, path: `/guides/${guide.slug}` });
}

const pill =
  "inline-flex rounded-full border px-4 py-2 text-sm font-semibold transition-colors hover:border-[#00B140] hover:text-[#00B140]";

export default async function GuidePage({ params }: GuidePageProps) {
  const { slug } = await params;
  const guide = getGuide(slug);
  if (!guide) notFound();
  const path = `/guides/${guide.slug}`;
  const published = new Date(guide.published).toLocaleDateString("en-IN", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });

  return (
    <PageShell warm>
      <JsonLd
        data={articleJsonLd({ title: guide.title, description: guide.description, path, published: guide.published })}
      />
      <JsonLd data={breadcrumbJsonLd([["Home", "/"], ["Guides", "/guides"], [guide.title, path]])} />
      <PageIntro label="Buyer Guide" title={guide.title} description={guide.intro} />

      <article className="mx-auto max-w-[860px] px-5 pb-20 md:px-8 md:pb-28">
        <p className="mb-8 text-xs font-semibold uppercase tracking-[0.16em]" style={{ color: v1.ink.muted }}>
          Trishala Laminates · {published}
        </p>

        {guide.sections.map((s) => (
          <section key={s.heading} className="mb-9">
            <h2
              className="text-[clamp(1.25rem,2.2vw,1.6rem)] font-extrabold tracking-[-0.02em]"
              style={{ color: v1.ink.navy }}
            >
              {s.heading}
            </h2>
            {s.paragraphs?.map((p) => (
              <p key={p} className="mt-3 text-[15px] leading-relaxed md:text-base" style={{ color: v1.ink.body }}>
                {p}
              </p>
            ))}
            {s.bullets ? (
              <ul className="mt-3 space-y-2.5">
                {s.bullets.map((b) => (
                  <li key={b} className="flex gap-3 text-[15px] leading-relaxed md:text-base" style={{ color: v1.ink.body }}>
                    <span
                      aria-hidden
                      className="mt-[0.6em] h-1.5 w-1.5 flex-none rounded-full"
                      style={{ background: v1.green.primary }}
                    />
                    <span>{b}</span>
                  </li>
                ))}
              </ul>
            ) : null}
            {s.table ? (
              <div className="mt-4 overflow-x-auto rounded-xl" style={{ boxShadow: v1.shadow.soft }}>
                <table className="w-full min-w-[520px] border-collapse bg-white text-left text-sm">
                  <thead>
                    <tr style={{ background: v1.ink.navy }}>
                      {s.table.headers.map((h, i) => (
                        <th key={`${h}-${i}`} className="px-4 py-3 font-bold text-white">
                          {h}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {s.table.rows.map((row, i) => (
                      <tr key={row.join("|")} style={{ background: i % 2 ? "#F6F8F7" : "#FFFFFF" }}>
                        {row.map((cell, j) => (
                          <td
                            key={`${j}-${cell}`}
                            className={`px-4 py-3 align-top ${j === 0 ? "font-semibold" : ""}`}
                            style={{ color: j === 0 ? v1.ink.navy : v1.ink.body }}
                          >
                            {cell}
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            ) : null}
            {s.note ? (
              <p className="mt-3 text-xs leading-relaxed md:text-[13px]" style={{ color: v1.ink.muted }}>
                {s.note}
              </p>
            ) : null}
          </section>
        ))}

        <div className="mt-10 rounded-2xl p-6 md:p-8" style={{ background: v1.ink.navy }}>
          <p className="text-lg font-bold text-white">Need help choosing?</p>
          <p className="mt-2 text-sm text-white/80">
            Share your product, pack size and shelf-life target and we&apos;ll recommend a structure and format.
          </p>
          <div className="mt-5 flex flex-wrap gap-3">
            <Link
              href="/contact"
              className="inline-flex rounded-full px-5 py-2.5 text-sm font-bold text-white"
              style={{ background: v1.green.primary }}
            >
              Request a quote
            </Link>
            <Link href="/check-moq" className="inline-flex rounded-full border border-white/30 px-5 py-2.5 text-sm font-bold text-white">
              Check your minimum order
            </Link>
          </div>
        </div>

        <nav aria-label="Related pages" className="mt-10">
          <p className="text-[11px] font-bold uppercase tracking-[0.22em]" style={{ color: v1.green.primary }}>
            Related
          </p>
          <ul className="mt-3 flex flex-wrap gap-2.5">
            {guide.related.map((r) => (
              <li key={r.href}>
                <Link href={r.href} className={pill} style={{ borderColor: v1.silver.hairline, color: v1.ink.navy, background: v1.canvas }}>
                  {r.label}
                </Link>
              </li>
            ))}
            {guides
              .filter((g) => g.slug !== guide.slug)
              .map((g) => (
                <li key={g.slug}>
                  <Link
                    href={`/guides/${g.slug}`}
                    className={pill}
                    style={{ borderColor: v1.silver.hairline, color: v1.ink.navy, background: v1.canvas }}
                  >
                    {g.title}
                  </Link>
                </li>
              ))}
          </ul>
        </nav>
      </article>
    </PageShell>
  );
}
