import type { Metadata } from "next";
import Link from "next/link";
import JsonLd from "@/components/site/JsonLd";
import PageIntro from "@/components/site/PageIntro";
import PageShell from "@/components/site/PageShell";
import { breadcrumbJsonLd, faqJsonLd, pageMetadata, serviceJsonLd } from "@/lib/seo";
import { v1 } from "@/lib/v1-tokens";

const PATH = "/printed-laminate-rolls";
const TITLE = "Printed Laminate Rolls & Flexible Packaging Laminates";
const DESCRIPTION =
  "Printed laminate rolls and flexible packaging laminates from Hyderabad: up to 9 colour rotogravure, 1300 mm width, PET, BOPP, metallised and foil structures. MOQ from 350 kg.";

export const metadata: Metadata = pageMetadata({
  title: "Printed Laminate Rolls & Flexible Packaging Laminates Manufacturer",
  description: DESCRIPTION,
  path: PATH,
  keywords: [
    "printed laminate rolls",
    "flexible packaging laminates",
    "flexible laminates suppliers",
    "packaging laminates manufacturer",
    "printed laminates",
    "laminate rolls for FFS machines",
    "laminates manufacturer Hyderabad",
    "flexible packaging companies in Hyderabad",
  ],
});

const structures = [
  ["PET / PE", "Transparent, moderate barrier", "Rice, pulses, sugar, frozen foods"],
  ["BOPP / PE", "Economical moisture barrier", "Staples and dry foods with short shelf life"],
  ["PET / MET PET / PE", "High oxygen, light and aroma barrier", "Spices, tea, coffee, nuts, snacks"],
  ["BOPP / MET BOPP / PE", "High light and moisture barrier", "Chips and extruded snacks"],
  ["PET / ALU foil / PE", "Highest barrier", "Premium coffee and long shelf life products"],
] as const;

const specs = [
  ["Printing", "Rotogravure on 3 presses (9, 9 and 8 colours), up to 450 m/min"],
  ["Maximum width", "Up to 1300 mm printed and laminated"],
  ["Lamination", "Solvent-based, solventless, extrusion and combi lamination"],
  ["Sealant film", "In-house PE blown film, 25 to 200 microns, up to 1600 mm wide"],
  ["Typical laminate thickness", "45 to 70 microns for sachets, 80 to 120 microns for retail packs"],
  ["Monthly capacity", "Over 800 metric tonnes across all lines"],
  ["Minimum order", "From 350 kg, depending on size, colours and structure"],
  ["Quality checks", "Tensile, coefficient of friction, vacuum leak, hot air oven and colour matching"],
] as const;

const uses = [
  ["Spices & masalas", "/industries/spices-and-seasonings"],
  ["Snacks & namkeen", "/industries/snacks"],
  ["Foods & FMCG", "/industries/fmcg"],
  ["Tea & coffee", "/industries/tea-and-coffee"],
  ["Agriculture & seeds", "/industries/agriculture"],
  ["Dry fruits & nuts", "/industries/dry-fruits-and-nuts"],
  ["Frozen peas", "/applications/frozen-peas"],
  ["Frozen corn", "/applications/frozen-corn"],
] as const;

const faqs = [
  {
    q: "What are printed laminate rolls?",
    a: "Printed laminate rolls are multilayer packaging films, printed with your brand artwork and wound on a core, that automatic form-fill-seal (FFS) machines form into sachets and pillow packs while filling them.",
  },
  {
    q: "Which laminate structure should I use?",
    a: "It depends on what spoils your product first. Metallised PET or BOPP laminates suit spices, snacks, tea and coffee; foil laminates give the highest barrier; transparent PET/PE suits staples where buyers want to see the product.",
  },
  {
    q: "What is the minimum order for laminate rolls?",
    a: "Our minimum order starts from 350 kg. Beyond that it depends on the roll width, number of print colours and laminate structure.",
  },
  {
    q: "Where are Trishala's laminate rolls made?",
    a: "At our manufacturing unit in Tuniki Bollaram, Telangana, with the corporate office in Nacharam, Hyderabad. We supply brands across South India and the rest of India.",
  },
] as const;

const card = { background: v1.canvas, boxShadow: v1.shadow.soft } as const;

export default function PrintedLaminateRollsPage() {
  return (
    <PageShell warm>
      <JsonLd data={breadcrumbJsonLd([["Home", "/"], ["Packaging Solutions", "/packaging-solutions"], ["Printed Laminate Rolls", PATH]])} />
      <JsonLd data={serviceJsonLd({ name: "Printed laminate rolls and flexible packaging laminates", description: DESCRIPTION, path: PATH })} />
      <JsonLd data={faqJsonLd(faqs)} />

      <PageIntro
        label="Core Product"
        title={TITLE}
        description="Rotogravure printed, multilayer laminate rolls for automatic form-fill-seal machines, made in Hyderabad for spice, snack, food, frozen food and agriculture brands across South India."
      />

      <div className="mx-auto max-w-[1380px] space-y-12 px-5 pb-20 md:space-y-16 md:px-8 md:pb-28">
        <section>
          <h2 className="text-[clamp(1.35rem,2.6vw,1.95rem)] font-extrabold tracking-[-0.03em]" style={{ color: v1.ink.navy }}>
            Capabilities at a glance
          </h2>
          <dl className="mt-6 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
            {specs.map(([k, val]) => (
              <div key={k} className="rounded-2xl p-5" style={card}>
                <dt className="text-[11px] font-bold uppercase tracking-[0.22em]" style={{ color: v1.green.primary }}>
                  {k}
                </dt>
                <dd className="mt-2 text-sm leading-relaxed md:text-[15px]" style={{ color: v1.ink.body }}>
                  {val}
                </dd>
              </div>
            ))}
          </dl>
        </section>

        <section>
          <h2 className="text-[clamp(1.35rem,2.6vw,1.95rem)] font-extrabold tracking-[-0.03em]" style={{ color: v1.ink.navy }}>
            Laminate structures we produce
          </h2>
          <div className="mt-6 overflow-x-auto rounded-2xl" style={{ boxShadow: v1.shadow.soft }}>
            <table className="w-full min-w-[560px] border-collapse bg-white text-left text-sm md:text-[15px]">
              <thead>
                <tr style={{ background: v1.ink.navy }}>
                  {["Structure", "Barrier", "Typical uses"].map((h) => (
                    <th key={h} className="px-5 py-3.5 font-bold text-white">
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {structures.map((row, i) => (
                  <tr key={row[0]} style={{ background: i % 2 ? "#F6F8F7" : "#FFFFFF" }}>
                    {row.map((cell, j) => (
                      <td key={cell} className={`px-5 py-3.5 ${j === 0 ? "font-semibold" : ""}`} style={{ color: j === 0 ? v1.ink.navy : v1.ink.body }}>
                        {cell}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-3 text-sm" style={{ color: v1.ink.muted }}>
            Need barrier figures?{" "}
            <Link href="/guides/choosing-laminate-structure" className="font-semibold underline" style={{ color: v1.green.primary }}>
              See typical OTR and WVTR values in our laminate guide
            </Link>
            .
          </p>
        </section>

        <section>
          <h2 className="text-[clamp(1.35rem,2.6vw,1.95rem)] font-extrabold tracking-[-0.03em]" style={{ color: v1.ink.navy }}>
            Laminate rolls for every product
          </h2>
          <ul className="mt-5 flex flex-wrap gap-2.5">
            {uses.map(([label, href]) => (
              <li key={href}>
                <Link
                  href={href}
                  className="inline-flex rounded-full border px-4 py-2 text-sm font-semibold transition-colors hover:border-[#00B140] hover:text-[#00B140]"
                  style={{ borderColor: v1.silver.hairline, color: v1.ink.navy, background: v1.canvas }}
                >
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </section>

        <section>
          <h2 className="text-[clamp(1.35rem,2.6vw,1.95rem)] font-extrabold tracking-[-0.03em]" style={{ color: v1.ink.navy }}>
            Common questions
          </h2>
          <div className="mt-5 grid gap-4 md:grid-cols-2">
            {faqs.map((f) => (
              <article key={f.q} className="rounded-2xl p-6" style={card}>
                <h3 className="text-base font-bold" style={{ color: v1.ink.navy }}>
                  {f.q}
                </h3>
                <p className="mt-2 text-sm leading-relaxed md:text-[15px]" style={{ color: v1.ink.body }}>
                  {f.a}
                </p>
              </article>
            ))}
          </div>
        </section>

        <section className="rounded-2xl p-7 md:p-10" style={{ background: v1.ink.navy }}>
          <h2 className="text-xl font-extrabold text-white md:text-2xl">Get a quote for printed laminate rolls</h2>
          <p className="mt-2 max-w-2xl text-sm text-white/80 md:text-base">
            Share your product, roll width, pack size and artwork colours. We&apos;ll recommend a structure and send a quote.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link href="/contact" className="rounded-full px-6 py-3 text-sm font-bold text-white" style={{ background: v1.green.primary }}>
              Request a quote
            </Link>
            <Link href="/infrastructure" className="rounded-full border border-white/30 px-6 py-3 text-sm font-bold text-white">
              See our machines
            </Link>
          </div>
        </section>
      </div>
    </PageShell>
  );
}
