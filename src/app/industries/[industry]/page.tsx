import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Image from "next/image";
import IndustryVisual from "@/components/industries/IndustryVisual";
import JsonLd from "@/components/site/JsonLd";
import PageIntro from "@/components/site/PageIntro";
import PageShell from "@/components/site/PageShell";
import { getIndustryDetail } from "@/lib/industry-detail-content";
import { breadcrumbJsonLd, listText, pageMetadata, serviceJsonLd, snippet } from "@/lib/seo";
import { getIndustryApplicationItems } from "@/lib/industry-application-links";
import { getIndustryImage } from "@/lib/industry-images";
import {
  getIndustryBySlug,
  industriesNavigation,
} from "@/lib/industries-navigation";
import { v1 } from "@/lib/v1-tokens";

type IndustryPageProps = {
  params: Promise<{ industry: string }>;
};

export function generateStaticParams() {
  return industriesNavigation.map((item) => ({ industry: item.slug }));
}

function ApplicationGallery({ industrySlug }: { industrySlug: string }) {
  const applications = getIndustryApplicationItems(industrySlug);

  if (!applications.length) {
    return null;
  }

  return (
    <section className="mx-auto max-w-[1380px] px-5 pb-12 md:px-8 md:pb-16">
      <div className="mb-5 md:mb-7">
        <p
          className="text-[11px] font-bold uppercase tracking-[0.32em]"
          style={{ color: v1.green.primary }}
        >
          Packaging Applications
        </p>
        <h2
          className="mt-3 text-[clamp(1.35rem,2.6vw,1.95rem)] font-extrabold tracking-[-0.03em]"
          style={{ color: v1.ink.navy }}
        >
          Relevant Packaging Applications
        </h2>
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {applications.map((item) => (
          <Link key={item.href} href={item.href} className="group block">
            <div className="relative aspect-[4/3] overflow-hidden">
              <Image
                src={item.image}
                alt={item.title}
                fill
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                className="object-contain transition-transform duration-500 ease-out group-hover:scale-[1.03]"
              />
            </div>
            <h3 className="mt-3 text-center text-sm font-semibold leading-snug text-[#0B1B4D] md:text-[15px]">
              {item.title}
            </h3>
          </Link>
        ))}
      </div>
    </section>
  );
}

type IndustryDetailData = NonNullable<ReturnType<typeof getIndustryDetail>>;

function DetailCard({ title, items }: { title: string; items: readonly string[] }) {
  if (!items.length) return null;
  return (
    <article className="rounded-2xl p-6" style={{ background: v1.canvas, boxShadow: v1.shadow.soft }}>
      <h3 className="text-[11px] font-bold uppercase tracking-[0.22em]" style={{ color: v1.green.primary }}>
        {title}
      </h3>
      <ul className="mt-4 space-y-2.5">
        {items.map((item) => (
          <li key={item} className="flex gap-2.5 text-sm leading-relaxed md:text-[15px]" style={{ color: v1.ink.body }}>
            <span aria-hidden className="mt-[0.55em] h-1.5 w-1.5 flex-none rounded-full" style={{ background: v1.green.primary }} />
            <span>{item}</span>
          </li>
        ))}
      </ul>
    </article>
  );
}

/**
 * The industry write-up (requirements, formats, structures, benefits,
 * challenges, why Trishala) plus every product the industry covers, so the
 * industry page carries the search terms its sub-pages used to.
 */
function IndustryDetailSections({
  industry,
  detail,
}: {
  industry: NonNullable<ReturnType<typeof getIndustryBySlug>>;
  detail: IndustryDetailData;
}) {
  return (
    <section className="mx-auto max-w-[1380px] px-5 pb-12 md:px-8 md:pb-16">
      <p className="text-[11px] font-bold uppercase tracking-[0.32em]" style={{ color: v1.green.primary }}>
        Products We Pack
      </p>
      <h2
        className="mt-3 text-[clamp(1.35rem,2.6vw,1.95rem)] font-extrabold tracking-[-0.03em]"
        style={{ color: v1.ink.navy }}
      >
        {industry.label} Packaging We Manufacture
      </h2>
      <ul className="mt-5 flex flex-wrap gap-2.5">
        {industry.segments.map((segment) => (
          <li key={segment.slug}>
            <Link
              href={`/industries/${industry.slug}/${segment.slug}`}
              className="inline-flex rounded-full border px-4 py-2 text-sm font-semibold transition-colors hover:border-[#00B140] hover:text-[#00B140]"
              style={{ borderColor: v1.silver.hairline, color: v1.ink.navy, background: v1.canvas }}
            >
              {segment.label} Packaging
            </Link>
          </li>
        ))}
      </ul>

      <div className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
        <DetailCard title="Packaging Requirements" items={detail.packagingRequirements} />
        <DetailCard title="Recommended Formats" items={detail.recommendedPackagingFormats} />
        <DetailCard title="Typical Laminate Structures" items={detail.typicalMaterialStructures} />
        <DetailCard title="Key Benefits" items={detail.benefits} />
        <DetailCard title="Challenges We Solve" items={detail.industrySpecificChallenges} />
        <article className="flex flex-col rounded-2xl p-6" style={{ background: v1.ink.navy, boxShadow: v1.shadow.soft }}>
          <h3 className="text-[11px] font-bold uppercase tracking-[0.22em]" style={{ color: "#7DC900" }}>
            Why Trishala
          </h3>
          <p className="mt-4 text-sm leading-relaxed text-white/90 md:text-[15px]">{detail.whyTrishala}</p>
          <Link
            href="/contact"
            className="mt-6 inline-flex self-start rounded-full px-5 py-2.5 text-sm font-bold text-white transition-opacity hover:opacity-90"
            style={{ background: v1.green.primary }}
          >
            {detail.contactCta}
          </Link>
        </article>
      </div>
    </section>
  );
}

export async function generateMetadata({ params }: IndustryPageProps): Promise<Metadata> {
  const { industry: slug } = await params;
  const industry = getIndustryBySlug(slug);
  if (!industry) return {};
  const detail = getIndustryDetail(slug);
  return pageMetadata({
    title: `${industry.label} Packaging Manufacturer: Pouches & Laminate Rolls`,
    description: snippet(
      `${industry.label} packaging from Trishala Laminates, Hyderabad: printed pouches and laminate rolls for ${listText(industry.segments.map((s) => s.label.toLowerCase()), 3)}. MOQ from 350 kg. Get a quote.`,
    ),
    path: `/industries/${slug}`,
    image: getIndustryImage(slug) ?? undefined,
    keywords: [
      `${industry.label.toLowerCase()} packaging`,
      ...industry.segments.map((s) => `${s.label.toLowerCase()} packaging`),
      ...(detail?.recommendedPackagingFormats ?? []).map((f) => f.toLowerCase()),
    ],
  });
}

export default async function IndustryPage({ params }: IndustryPageProps) {
  const { industry: industrySlug } = await params;
  const industry = getIndustryBySlug(industrySlug);

  if (!industry) {
    notFound();
  }

  const imageSrc = getIndustryImage(industry.slug);
  const detail = getIndustryDetail(industry.slug);
  const path = `/industries/${industry.slug}`;

  return (
    <PageShell warm>
      <JsonLd
        data={breadcrumbJsonLd([
          ["Home", "/"],
          ["Industries", "/industries"],
          [industry.label, path],
        ])}
      />
      {detail ? (
        <JsonLd
          data={serviceJsonLd({ name: `${industry.label} packaging`, description: detail.overview, path })}
        />
      ) : null}
      <PageIntro label="Industries" title={`${industry.label} Packaging`} description={detail?.overview} />
      <section className="mx-auto max-w-[1380px] px-5 pt-10 pb-10 md:px-8 md:pt-12 md:pb-12">
        {imageSrc ? (
          <IndustryVisual
            slug={industry.slug}
            alt={industry.label}
            sizes="(max-width: 1024px) 100vw, 100vw"
            aspectClassName="aspect-[16/9]"
            className="w-full"
            priority
          />
        ) : null}
      </section>

      {detail ? <IndustryDetailSections industry={industry} detail={detail} /> : null}

      <ApplicationGallery industrySlug={industry.slug} />
    </PageShell>
  );
}
