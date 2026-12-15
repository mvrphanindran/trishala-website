"use client";

import Link from "next/link";
import { useMemo, useState, type FormEvent } from "react";
import { v1 } from "@/lib/v1-tokens";
import styles from "./FitChecker.module.css";

/**
 * "Can Trishala make your packaging?" checker.
 *
 * One fill-in-the-blanks sentence with sensible defaults; the answer updates
 * live underneath. Limits mirror the published capabilities (infrastructure
 * page): MOQ from 350 kg, pouches 80 to 300 mm wide and 100 to 450 mm long,
 * film up to 1300 mm, up to 9 print colours. Weight estimates use typical
 * industry laminate thickness and an average laminate density, so they are
 * approximate and labelled as such.
 */
const EMAIL = "naman@trishalalaminates.in";
const MOQ_KG = 350;
const LIMITS = { pouchW: [80, 300], pouchL: [100, 450], rollW: [100, 1300], colours: 9 } as const;
/** Grams of laminate per m² per micron (average of PET ~1.39 and PE ~0.92 layers). */
const G_PER_M2_PER_MICRON = 1.05;

type FormatKey = "rolls" | "standup" | "zipper" | "pillow" | "centre" | "gusset" | "spout";
const FORMATS: Record<FormatKey, { label: string; microns: number; pouch: boolean }> = {
  rolls: { label: "printed laminate rolls", microns: 70, pouch: false },
  standup: { label: "stand-up pouches", microns: 100, pouch: true },
  zipper: { label: "zipper pouches", microns: 110, pouch: true },
  pillow: { label: "pillow pouches", microns: 60, pouch: true },
  centre: { label: "centre-seal pouches", microns: 70, pouch: true },
  gusset: { label: "gusset pouches", microns: 100, pouch: true },
  spout: { label: "spout pouches", microns: 120, pouch: true },
};

type ProductKey = "spices" | "snacks" | "foods" | "frozen" | "agri" | "tea" | "pet" | "household" | "other";
const PRODUCTS: Record<ProductKey, { label: string; structure: string; href: string }> = {
  spices: { label: "spices & masalas", structure: "PET / MET PET / PE", href: "/industries/spices-and-seasonings" },
  snacks: { label: "snacks & namkeen", structure: "BOPP / MET BOPP / PE", href: "/industries/snacks" },
  foods: { label: "foods & staples", structure: "PET / PE", href: "/industries/fmcg" },
  frozen: { label: "frozen foods", structure: "PET / PE (cold-crack resistant)", href: "/applications/frozen-peas" },
  agri: { label: "fertilizers, seeds & agrochemicals", structure: "PET / PE (heavy duty)", href: "/industries/agriculture" },
  tea: { label: "tea & coffee", structure: "PET / MET PET / PE or PET / ALU foil / PE", href: "/industries/tea-and-coffee" },
  pet: { label: "pet food", structure: "PET / MET PET / PE", href: "/industries/pet-food" },
  household: { label: "household & cleaning", structure: "PET / PE (chemical resistant)", href: "/industries/household-and-cleaning" },
  other: { label: "another product", structure: "to be recommended by our team", href: "/packaging-solutions" },
};

const SIZES = [
  { key: "50", label: "50 g", w: 100, l: 150 },
  { key: "100", label: "100 g", w: 120, l: 180 },
  { key: "250", label: "250 g", w: 150, l: 230 },
  { key: "500", label: "500 g", w: 190, l: 280 },
  { key: "1000", label: "1 kg", w: 230, l: 330 },
  { key: "custom", label: "custom size", w: 0, l: 0 },
] as const;

const ROLL_WIDTHS = [300, 450, 600, 800, 1000, 1300] as const;
const FREQ = ["one time", "every month", "every quarter"] as const;

const fmt = (n: number) => Math.round(n).toLocaleString("en-IN");

type Verdict = { level: "yes" | "almost" | "no"; title: string; lines: string[] };

export default function FitChecker() {
  const [format, setFormat] = useState<FormatKey>("standup");
  const [product, setProduct] = useState<ProductKey>("spices");
  const [size, setSize] = useState<string>("250");
  const [customW, setCustomW] = useState(160);
  const [customL, setCustomL] = useState(240);
  const [rollW, setRollW] = useState<number>(600);
  const [colours, setColours] = useState<number>(6);
  const [qty, setQty] = useState<string>("50000");
  const [unit, setUnit] = useState<"pieces" | "kg">("pieces");
  const [freq, setFreq] = useState<(typeof FREQ)[number]>("every month");

  const isPouch = FORMATS[format].pouch;
  const effUnit = isPouch ? unit : "kg";
  const preset = SIZES.find((s) => s.key === size) ?? SIZES[2];
  const w = size === "custom" ? customW : preset.w;
  const l = size === "custom" ? customL : preset.l;
  const qtyNum = Math.max(0, Number(qty.replace(/[^\d.]/g, "")) || 0);

  const result = useMemo(() => {
    const microns = FORMATS[format].microns;
    // Pouch: two faces plus about 15% for seals, gussets and trim.
    const gramsPerPouch = ((2 * w * l) / 1e6) * microns * G_PER_M2_PER_MICRON * 1.15;
    const kg = effUnit === "kg" ? qtyNum : (qtyNum * gramsPerPouch) / 1000;

    const issues: string[] = [];
    let hardNo = false;
    if (isPouch && (w < LIMITS.pouchW[0] || w > LIMITS.pouchW[1])) {
      hardNo = true;
      issues.push(
        w > LIMITS.pouchW[1]
          ? `A ${w} mm wide pouch is wider than our pouch line (up to ${LIMITS.pouchW[1]} mm). Printed laminate rolls go up to 1300 mm wide.`
          : `A ${w} mm wide pouch is narrower than our pouch line (from ${LIMITS.pouchW[0]} mm).`,
      );
    }
    if (isPouch && (l < LIMITS.pouchL[0] || l > LIMITS.pouchL[1])) {
      hardNo = true;
      issues.push(`Pouch length ${l} mm is outside our range of ${LIMITS.pouchL[0]} to ${LIMITS.pouchL[1]} mm.`);
    }
    if (colours > LIMITS.colours) {
      hardNo = true;
      issues.push(`We print up to ${LIMITS.colours} colours.`);
    }

    let v: Verdict;
    if (qtyNum <= 0) {
      v = { level: "almost", title: "Add your quantity to see the answer.", lines: [] };
    } else if (hardNo) {
      v = { level: "no", title: "This size or spec is outside what we make.", lines: issues };
    } else if (kg >= MOQ_KG) {
      v = {
        level: "yes",
        title: "Yes, we can make this.",
        lines: [
          `${effUnit === "pieces" ? `About ${fmt(kg)} kg per order (estimate), ` : `${fmt(kg)} kg per order, `}above our ${MOQ_KG} kg minimum.`,
          `Suggested laminate: ${PRODUCTS[product].structure}${isPouch ? `, around ${FORMATS[format].microns} microns` : ""}.`,
          `${colours}-colour rotogravure printing is within our ${LIMITS.colours}-colour capability.`,
        ],
      };
    } else {
      const shortBy = MOQ_KG - kg;
      const extra =
        freq === "one time"
          ? `Add another product or size to the same order to reach ${MOQ_KG} kg.`
          : `Combine ${Math.ceil(MOQ_KG / Math.max(kg, 1))} ${freq === "every month" ? "months" : "quarters"} into one order, or add another product or size, to reach ${MOQ_KG} kg.`;
      v = {
        level: "almost",
        title: `Almost: about ${fmt(kg)} kg, ${fmt(shortBy)} kg below our minimum.`,
        lines: [`Our minimum order is ${MOQ_KG} kg.`, extra, "Send it anyway and our team will suggest the best option."],
      };
    }
    return { v, kg };
  }, [format, product, w, l, colours, qtyNum, effUnit, isPouch, freq]);

  const sentence = `I need ${FORMATS[format].label} for ${PRODUCTS[product].label}, ${
    isPouch ? `size ${size === "custom" ? "" : `${preset.label} (`}${w} x ${l} mm${size === "custom" ? "" : ")"}` : `roll width ${rollW} mm`
  }, printed in ${colours} colours, about ${fmt(qtyNum)} ${effUnit} per order, ${freq}.`;

  const [name, setName] = useState("");
  const [company, setCompany] = useState("");
  const [phone, setPhone] = useState("");
  const [sent, setSent] = useState(false);
  const phoneOk = phone.replace(/\D/g, "").length >= 10;

  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!phoneOk) return;
    const body = [
      "Hello Trishala team,",
      "",
      sentence,
      "",
      `Website check result: ${result.v.title}`,
      ...result.v.lines.map((x) => `- ${x}`),
      "",
      `Name: ${name || "-"}`,
      `Company: ${company || "-"}`,
      `Phone: ${phone}`,
      "",
      "Sent from trishalalaminates.in/check-fit",
    ].join("\n");
    const subject = `Packaging requirement: ${FORMATS[format].label} for ${PRODUCTS[product].label}`;
    window.location.href = `mailto:${EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setSent(true);
  };

  const tone =
    result.v.level === "yes"
      ? { bg: "#ECF9F0", border: "#00B140", icon: "✓" }
      : result.v.level === "almost"
        ? { bg: "#FFF8E6", border: "#E0A800", icon: "!" }
        : { bg: "#FDEEEE", border: "#D64545", icon: "×" };

  return (
    <div className="mx-auto max-w-[980px]">
      {/* The sentence */}
      <div className={styles.sentenceCard}>
        <p className={styles.sentence}>
          I need{" "}
          <Blank label="Packaging format" value={format} onChange={(x) => setFormat(x as FormatKey)} options={Object.entries(FORMATS).map(([k, f]) => [k, f.label])} />{" "}
          for{" "}
          <Blank label="Product" value={product} onChange={(x) => setProduct(x as ProductKey)} options={Object.entries(PRODUCTS).map(([k, p]) => [k, p.label])} />
          ,{" "}
          {isPouch ? (
            <>
              size{" "}
              <Blank
                label="Pouch size"
                value={size}
                onChange={setSize}
                options={SIZES.map((s) => [s.key, s.key === "custom" ? "custom size" : `${s.label} (${s.w} x ${s.l} mm)`])}
              />
              {size === "custom" ? (
                <>
                  {" "}
                  <NumberBlank label="Width in mm" value={customW} onChange={setCustomW} width="4.2ch" /> x{" "}
                  <NumberBlank label="Length in mm" value={customL} onChange={setCustomL} width="4.2ch" /> mm
                </>
              ) : null}
            </>
          ) : (
            <>
              roll width{" "}
              <Blank label="Roll width" value={String(rollW)} onChange={(x) => setRollW(Number(x))} options={ROLL_WIDTHS.map((r) => [String(r), `${r} mm`])} />
            </>
          )}
          , printed in{" "}
          <Blank
            label="Print colours"
            value={String(colours)}
            onChange={(x) => setColours(Number(x))}
            options={[...Array.from({ length: 9 }, (_, i) => [String(i + 1), `${i + 1} colour${i ? "s" : ""}`] as [string, string]), ["10", "10 or more colours"]]}
          />
          , about{" "}
          <span className={styles.qtyWrap}>
            <input
              aria-label="Quantity per order"
              inputMode="numeric"
              className={styles.qty}
              value={qty}
              onChange={(e) => setQty(e.target.value.replace(/[^\d]/g, ""))}
              style={{ width: `${Math.max(3, qty.length + 1)}ch` }}
            />
          </span>{" "}
          {isPouch ? (
            <Blank label="Unit" value={unit} onChange={(x) => setUnit(x as "pieces" | "kg")} options={[["pieces", "pieces"], ["kg", "kg"]]} />
          ) : (
            <span className={styles.fixed}>kg</span>
          )}{" "}
          per order,{" "}
          <Blank label="How often" value={freq} onChange={(x) => setFreq(x as (typeof FREQ)[number])} options={FREQ.map((f) => [f, f])} />.
        </p>
        <p className={styles.hint}>Tap any green word to change it. The answer below updates instantly.</p>
      </div>

      {/* Live answer */}
      <div className={styles.result} style={{ background: tone.bg, borderColor: tone.border }} aria-live="polite">
        <span className={styles.icon} style={{ background: tone.border }} aria-hidden>
          {tone.icon}
        </span>
        <div>
          <p className={styles.resultTitle}>{result.v.title}</p>
          {result.v.lines.length ? (
            <ul className={styles.resultList}>
              {result.v.lines.map((x) => (
                <li key={x}>{x}</li>
              ))}
            </ul>
          ) : null}
          {result.v.level === "yes" ? (
            <Link href={PRODUCTS[product].href} className={styles.resultLink}>
              See our {PRODUCTS[product].label} packaging →
            </Link>
          ) : null}
        </div>
      </div>

      {/* Hand-off */}
      <form id="fit-check" className={styles.sendCard} onSubmit={onSubmit}>
        <p className={styles.sendTitle}>Send this requirement to Trishala</p>
        <p className={styles.sendSub}>Our team replies with a quote or the best alternative. Only your phone number is required.</p>
        <div className={styles.fields}>
          <label className={styles.field}>
            <span>Phone number *</span>
            <input type="tel" inputMode="tel" autoComplete="tel" required placeholder="+91 98xxx xxxxx" value={phone} onChange={(e) => setPhone(e.target.value)} />
          </label>
          <label className={styles.field}>
            <span>Your name</span>
            <input autoComplete="name" value={name} onChange={(e) => setName(e.target.value)} />
          </label>
          <label className={styles.field}>
            <span>Company</span>
            <input autoComplete="organization" value={company} onChange={(e) => setCompany(e.target.value)} />
          </label>
        </div>
        <button type="submit" className={styles.send} disabled={!phoneOk} style={{ background: v1.green.primary }}>
          {phoneOk ? "Send requirement by email" : "Enter your phone number to send"}
        </button>
        {sent ? (
          <p className={styles.sentNote}>
            Your email app should open with everything filled in. Just press Send. If it didn&apos;t open, email us at{" "}
            <a href={`mailto:${EMAIL}`}>{EMAIL}</a>.
          </p>
        ) : null}
      </form>
    </div>
  );
}

function Blank({
  label,
  value,
  onChange,
  options,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  options: readonly (readonly [string, string])[];
}) {
  const current = options.find(([k]) => k === value)?.[1] ?? value;
  return (
    <span className={styles.blank}>
      <span className={styles.blankText} aria-hidden>
        {current}
        <svg viewBox="0 0 12 12" className={styles.caret}>
          <path d="M2.5 4.5 6 8l3.5-3.5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </span>
      <select aria-label={label} className={styles.select} value={value} onChange={(e) => onChange(e.target.value)}>
        {options.map(([k, t]) => (
          <option key={k} value={k}>
            {t}
          </option>
        ))}
      </select>
    </span>
  );
}

function NumberBlank({ label, value, onChange, width }: { label: string; value: number; onChange: (n: number) => void; width: string }) {
  return (
    <input
      aria-label={label}
      inputMode="numeric"
      className={styles.qty}
      style={{ width }}
      value={value || ""}
      onChange={(e) => onChange(Number(e.target.value.replace(/[^\d]/g, "")) || 0)}
    />
  );
}
