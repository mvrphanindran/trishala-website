import type { Metadata } from "next";
import Link from "next/link";
import FitChecker from "@/components/fit/FitChecker";
import JsonLd from "@/components/site/JsonLd";
import PageIntro from "@/components/site/PageIntro";
import PageShell from "@/components/site/PageShell";
import { FORMATS, LIMITS, MOQ_KG, PRESET_SIZES, fmt, minPieces, type FormatKey } from "@/lib/moq";
import { SITE_NAME, SITE_URL, breadcrumbJsonLd, faqJsonLd, pageMetadata } from "@/lib/seo";
import { v1 } from "@/lib/v1-tokens";

const PATH = "/check-moq";

/** Pouch formats shown in the crawlable MOQ table. */
const TABLE_FORMATS: FormatKey[] = ["standup", "zipper", "pillow", "centre"];

const sizeName = (s: (typeof PRESET_SIZES)[number]) => `${s.label} (${s.w} x ${s.l} mm)`;
const standUp = (key: string) => fmt(minPieces("standup", key));

/** Questions buyers type into Google and ask AI assistants about MOQ, answered with our real numbers. */
const MOQ_FAQS = [
  {
    q: "What is Trishala Laminates' minimum order quantity (MOQ)?",
    a: `Our minimum order quantity is ${MOQ_KG} kg per order, for both printed laminate rolls and pouches. In pieces it depends on the pouch size and type: for example about ${standUp("250")} stand-up pouches of 250 g (150 x 230 mm), or about ${standUp("1000")} stand-up pouches of 1 kg (230 x 330 mm).`,
  },
  {
    q: "How many pouches make 350 kg?",
    a: `It depends on the pouch size and laminate thickness. For stand-up pouches, ${MOQ_KG} kg is about ${standUp("50")} pouches of 50 g, ${standUp("100")} of 100 g, ${standUp("250")} of 250 g, ${standUp("500")} of 500 g or ${standUp("1000")} of 1 kg. Use the MOQ calculator on this page for your exact size.`,
  },
  {
    q: "Do you make plain, unprinted pouches?",
    a: `Yes. We make plain, unprinted pouches as well as printed pouches and rolls. Plain pouches need no printing cylinders, and the same ${MOQ_KG} kg minimum order applies.`,
  },
  {
    q: "How many colours can you print on a pouch?",
    a: `Up to ${LIMITS.colours} colours, by rotogravure printing. Our presses have 9, 9 and 8 colour stations and print film up to 1300 mm wide.`,
  },
  {
    q: "What pouch sizes can you make?",
    a: `Pouches from ${LIMITS.pouchW[0]} to ${LIMITS.pouchW[1]} mm wide and ${LIMITS.pouchL[0]} to ${LIMITS.pouchL[1]} mm long, as stand-up, zipper, pillow, centre-seal, gusset and spout pouches. Printed laminate rolls go up to 1300 mm wide.`,
  },
  {
    q: "My requirement is below 350 kg. What can I do?",
    a: `Combine several pack sizes, or a few months of your requirement, into one order to reach ${MOQ_KG} kg. You can also send us your requirement and our team will suggest the best option.`,
  },
] as const;

export const metadata: Metadata = pageMetadata({
  title: "Pouch MOQ Calculator: Minimum Order from 350 kg",
  description: `Check the minimum order for printed or plain pouches and laminate rolls. MOQ from ${MOQ_KG} kg: about ${standUp("250")} stand-up pouches at 250 g. Instant answer, free.`,
  path: PATH,
  keywords: [
    "pouch MOQ",
    "minimum order quantity printed pouches",
    "how many pouches in 350 kg",
    "stand-up pouch minimum order India",
    "laminate roll MOQ",
    "flexible packaging MOQ Hyderabad",
    "plain unprinted pouches manufacturer",
  ],
});

const calculatorJsonLd = {
  "@context": "https://schema.org",
  "@type": "WebApplication",
  name: "Trishala MOQ Calculator",
  url: `${SITE_URL}${PATH}`,
  description: `Free calculator that shows the minimum number of pouches that make up the ${MOQ_KG} kg minimum order at Trishala Laminates, by pouch type and size.`,
  applicationCategory: "BusinessApplication",
  operatingSystem: "Any",
  isAccessibleForFree: true,
  offers: { "@type": "Offer", price: "0", priceCurrency: "INR" },
  provider: { "@type": "Organization", name: SITE_NAME, url: SITE_URL },
};

const h2 = "text-[clamp(1.4rem,2.6vw,2rem)] font-extrabold tracking-[-0.03em]";

export default function CheckMoqPage() {
  return (
    <PageShell warm>
      <JsonLd data={calculatorJsonLd} />
      <JsonLd data={faqJsonLd(MOQ_FAQS)} />
      <JsonLd data={breadcrumbJsonLd([["Home", "/"], ["MOQ Calculator", PATH]])} />
      <PageIntro
        label="MOQ Calculator"
        title="Check If Your Requirement Meets Our Minimum Order Quantity"
        wide
        description="Choose your pack size in the format below and we show the minimum number of pieces that adds up to 350 kg, then send your requirement to our team in one tap."
      />

      <div className="mx-auto max-w-[1380px] px-5 pb-20 md:px-8 md:pb-28">
        <FitChecker />

        {/* Crawlable answer: search engines and AI assistants can read and quote this table. */}
        <section aria-labelledby="moq-table" className="mt-16 md:mt-20">
          <h2 id="moq-table" className={h2} style={{ color: v1.ink.navy }}>
            Minimum order by pouch size
          </h2>
          <p className="mt-3 max-w-4xl text-[15px] leading-relaxed md:text-base" style={{ color: v1.ink.body }}>
            Our minimum order quantity (MOQ) is <strong>{MOQ_KG} kg per order</strong>. For stand-up pouches that is about{" "}
            {standUp("1000")} pieces at 1 kg up to {standUp("50")} pieces at 50 g. The table shows the approximate minimum number of
            pouches for common pack sizes.
          </p>
          <div className="mt-5 overflow-x-auto rounded-2xl bg-white" style={{ boxShadow: v1.shadow.soft }}>
            <table className="w-full min-w-[640px] text-left text-[14px] md:text-[15px]">
              <caption className="sr-only">Approximate minimum number of pouches for a {MOQ_KG} kg order, by pack size and pouch type</caption>
              <thead>
                <tr style={{ background: v1.ink.navy, color: "#fff" }}>
                  <th scope="col" className="px-4 py-3 font-bold md:px-5">
                    Pack size (W x L)
                  </th>
                  {TABLE_FORMATS.map((f) => (
                    <th key={f} scope="col" className="px-4 py-3 text-right font-bold md:px-5">
                      {FORMATS[f].name}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {PRESET_SIZES.map((s, i) => (
                  <tr key={s.key} style={{ background: i % 2 ? "#F7F9F8" : "#fff", color: v1.ink.navy }}>
                    <th scope="row" className="px-4 py-3 font-semibold md:px-5">
                      {sizeName(s)}
                    </th>
                    {TABLE_FORMATS.map((f) => (
                      <td key={f} className="px-4 py-3 text-right tabular-nums md:px-5">
                        {fmt(minPieces(f, s.key))}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-3 text-xs leading-relaxed md:text-[13px]" style={{ color: v1.ink.muted }}>
            Estimates based on typical laminate thickness for each pouch type, rounded up to the next 1,000. Printed laminate rolls:{" "}
            {MOQ_KG} kg minimum, up to 1300 mm wide. Your quote confirms the exact count.
          </p>
        </section>

        <section aria-labelledby="moq-faq" className="mt-14 md:mt-16">
          <h2 id="moq-faq" className={h2} style={{ color: v1.ink.navy }}>
            Minimum order questions
          </h2>
          <div className="mt-5 space-y-3">
            {MOQ_FAQS.map((item) => (
              <details key={item.q} className="group rounded-2xl bg-white px-5 py-4 md:px-6" style={{ boxShadow: v1.shadow.soft }}>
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

        <nav aria-label="Related pages" className="mt-14 md:mt-16">
          <h2 className={h2} style={{ color: v1.ink.navy }}>
            Plan your packaging
          </h2>
          <div className="mt-5 flex flex-wrap gap-3">
            {[
              ["/packaging-solutions", "Pouch types and applications"],
              ["/printed-laminate-rolls", "Printed laminate rolls"],
              ["/guides/choosing-laminate-structure", "How to choose a laminate structure"],
              ["/guides/stand-up-vs-pillow-pouches", "Stand-up vs pillow pouches"],
              ["/faq", "All FAQs"],
              ["/contact", "Request a quote"],
            ].map(([href, label]) => (
              <Link
                key={href}
                href={href}
                className="rounded-full bg-white px-5 py-2.5 text-sm font-bold transition-colors hover:text-[#00B140]"
                style={{ color: v1.ink.navy, boxShadow: v1.shadow.soft }}
              >
                {label} →
              </Link>
            ))}
          </div>
        </nav>
      </div>
    </PageShell>
  );
}
