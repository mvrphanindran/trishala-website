"use client";

import Link from "next/link";
import { useEffect, useId, useMemo, useRef, useState, type CSSProperties, type FormEvent, type KeyboardEvent } from "react";
import { v1 } from "@/lib/v1-tokens";
import styles from "./FitChecker.module.css";

/**
 * "Can Trishala make your packaging?" checker.
 *
 * One fill-in-the-blanks sentence; every blank starts empty and the answer
 * updates live underneath. Limits mirror the published capabilities (infrastructure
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

/** Our rotogravure lines print up to 9 colours; 0 means plain, unprinted film. */
const colourLabel = (n: number) => (n === 0 ? "plain (unprinted)" : `printed in ${n} colour${n === 1 ? "" : "s"}`);
const COLOUR_OPTIONS = Array.from({ length: 10 }, (_, n) => [String(n), colourLabel(n)] as [string, string]);

const ROLL_WIDTHS = [300, 450, 600, 800, 1000, 1300] as const;
const FREQ = ["one time", "every month", "every quarter"] as const;
type Unit = "pieces" | "kg";

const fmt = (n: number) => Math.round(n).toLocaleString("en-IN");

/** Estimated grams of laminate in one pouch: two faces plus about 15% for seals, gussets and trim. */
const gramsPerPouch = (format: FormatKey, w: number, l: number) =>
  ((2 * w * l) / 1e6) * FORMATS[format].microns * G_PER_M2_PER_MICRON * 1.15;

/** Smallest order (in the chosen unit) that reaches the 350 kg MOQ, pieces rounded up to the next 1,000. */
const minQtyFor = (format: FormatKey, w: number, l: number, unit: Unit) => {
  if (unit === "kg" || !FORMATS[format].pouch) return MOQ_KG;
  const g = gramsPerPouch(format, w, l);
  return g > 0 ? Math.ceil((MOQ_KG * 1000) / g / 1000) * 1000 : 0;
};

type Verdict = { level: "yes" | "pending" | "no"; title: string; lines: string[] };

export default function FitChecker() {
  // Every blank starts empty: the visitor fills each one in.
  const [format, setFormat] = useState<FormatKey | "">("");
  const [product, setProduct] = useState<ProductKey | "">("");
  const [size, setSize] = useState("");
  const [customW, setCustomW] = useState(0);
  const [customL, setCustomL] = useState(0);
  const [rollW, setRollW] = useState("");
  const [colours, setColours] = useState("");
  const [qty, setQty] = useState("");
  const [qtyFocused, setQtyFocused] = useState(false);
  const [unit, setUnit] = useState<Unit>("pieces");
  const [freq, setFreq] = useState("");

  const isPouch = format ? FORMATS[format].pouch : true;
  const effUnit: Unit = isPouch ? unit : "kg";
  const preset = SIZES.find((s) => s.key === size);
  const w = size === "custom" ? customW : (preset?.w ?? 0);
  const l = size === "custom" ? customL : (preset?.l ?? 0);
  const sizeReady = isPouch ? Boolean(size) && w > 0 && l > 0 : Boolean(rollW);
  const qtyNum = Number(qty) || 0;
  const colourNum = colours === "" ? -1 : Number(colours);

  // The minimum is known once the format (and, for pieces, the size) is chosen.
  const minQty = format && (effUnit === "kg" || sizeReady) ? minQtyFor(format, w, l, effUnit) : null;
  const gpp = format && isPouch && w > 0 && l > 0 ? gramsPerPouch(format, w, l) : 0;
  const belowMin = minQty !== null && qtyNum > 0 && qtyNum < minQty;

  const result = useMemo((): Verdict => {
    const missing = [
      !format && "packaging format",
      !product && "product",
      !sizeReady && (isPouch ? "pouch size" : "roll width"),
      colourNum < 0 && "printing",
      qtyNum <= 0 && "quantity",
    ].filter(Boolean) as string[];

    const issues: string[] = [];
    if (format && isPouch && w > 0 && (w < LIMITS.pouchW[0] || w > LIMITS.pouchW[1])) {
      issues.push(
        w > LIMITS.pouchW[1]
          ? `A ${w} mm wide pouch is wider than our pouch line (up to ${LIMITS.pouchW[1]} mm). Printed laminate rolls go up to 1300 mm wide.`
          : `A ${w} mm wide pouch is narrower than our pouch line (from ${LIMITS.pouchW[0]} mm).`,
      );
    }
    if (format && isPouch && l > 0 && (l < LIMITS.pouchL[0] || l > LIMITS.pouchL[1])) {
      issues.push(`Pouch length ${l} mm is outside our range of ${LIMITS.pouchL[0]} to ${LIMITS.pouchL[1]} mm.`);
    }

    if (issues.length) return { level: "no", title: "No, this size is outside what we make.", lines: issues };
    if (belowMin && minQty !== null) {
      return {
        level: "no",
        title: "No, we can't take this order: it is below our minimum order quantity.",
        lines: [
          effUnit === "pieces"
            ? `${fmt(qtyNum)} pieces make only about ${fmt((qtyNum * gpp) / 1000)} kg. At this size the minimum is ${fmt(minQty)} pieces (${MOQ_KG} kg).`
            : `${fmt(qtyNum)} kg is below our minimum order of ${MOQ_KG} kg.`,
          "Raise the quantity, or combine sizes or months into one order, to continue.",
        ],
      };
    }
    if (missing.length) {
      return { level: "pending", title: "Fill in the blanks to see if we can make it.", lines: [`Still to fill: ${missing.join(", ")}.`] };
    }

    const kg = effUnit === "kg" ? qtyNum : (qtyNum * gpp) / 1000;
    return {
      level: "yes",
      title: "Yes, we can make this.",
      lines: [
        `${effUnit === "pieces" ? `About ${fmt(kg)} kg per order (estimate), ` : `${fmt(kg)} kg per order, `}above our ${MOQ_KG} kg minimum.`,
        `Suggested laminate: ${PRODUCTS[product as ProductKey].structure}${isPouch ? `, around ${FORMATS[format as FormatKey].microns} microns` : ""}.`,
        colourNum === 0
          ? "Plain, unprinted: no printing cylinders needed."
          : `${colourNum}-colour rotogravure printing is within our ${LIMITS.colours}-colour capability.`,
      ],
    };
  }, [format, product, sizeReady, isPouch, colourNum, qtyNum, w, l, belowMin, minQty, effUnit, gpp]);

  const sizeText = isPouch
    ? `size ${size === "custom" ? `${w} x ${l} mm` : preset ? `${preset.label} (${preset.w} x ${preset.l} mm)` : "not given"}`
    : `roll width ${rollW ? `${rollW} mm` : "not given"}`;
  const sentence = `I need ${format ? FORMATS[format].label : "packaging"} for ${product ? PRODUCTS[product].label : "my product"}, ${sizeText}, ${
    colourNum >= 0 ? colourLabel(colourNum) : "printing not given"
  }, about ${fmt(qtyNum)} ${effUnit} per order, ${freq || "frequency not given"}.`;

  const [name, setName] = useState("");
  const [company, setCompany] = useState("");
  const [phone, setPhone] = useState("");
  const [sent, setSent] = useState(false);
  const phoneOk = phone.replace(/\D/g, "").length >= 10;
  const canSend = phoneOk && result.level === "yes";

  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!canSend) return;
    const body = [
      "Hello Trishala team,",
      "",
      sentence,
      "",
      `Website check result: ${result.title}`,
      ...result.lines.map((x) => `- ${x}`),
      "",
      `Name: ${name || "-"}`,
      `Company: ${company || "-"}`,
      `Phone: ${phone}`,
      "",
      "Sent from trishalalaminates.in/check-fit",
    ].join("\n");
    const subject = `Packaging requirement: ${format ? FORMATS[format].label : "packaging"} for ${product ? PRODUCTS[product].label : "a product"}`;
    window.location.href = `mailto:${EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setSent(true);
  };

  const tone =
    result.level === "yes"
      ? { bg: "#ECF9F0", border: "#00B140", icon: "✓" }
      : result.level === "pending"
        ? { bg: "#F5F7FA", border: "#9AA5B8", icon: "?" }
        : { bg: "#FDEEEE", border: "#D64545", icon: "×" };

  const sendLabel =
    result.level === "pending"
      ? "Fill in the blanks above to send"
      : result.level === "no"
        ? belowMin && minQty !== null
          ? `Minimum order is ${fmt(minQty)} ${effUnit}`
          : "This size is outside what we make"
        : phoneOk
          ? "Send requirement by email"
          : "Enter your phone number to send";

  return (
    <div className="mx-auto max-w-[1380px]">
      {/* The sentence */}
      <div className={styles.sentenceCard}>
        <p className={styles.sentence}>
          I need{" "}
          <Blank
            label="Packaging format"
            placeholder="choose format"
            value={format}
            onChange={(x) => {
              const next = x as FormatKey;
              if (format && FORMATS[next].pouch !== isPouch) setQty(""); // pieces and kg are not comparable
              setFormat(next);
            }}
            options={Object.entries(FORMATS).map(([k, f]) => [k, f.label])}
          />{" "}
          for{" "}
          <Blank
            label="Product"
            placeholder="choose product"
            value={product}
            onChange={(x) => setProduct(x as ProductKey)}
            options={Object.entries(PRODUCTS).map(([k, p]) => [k, p.label])}
          />
          ,{" "}
          {isPouch ? (
            <>
              size{" "}
              <Blank
                label="Pouch size"
                placeholder="choose size"
                value={size}
                onChange={setSize}
                options={SIZES.map((s) => [s.key, s.key === "custom" ? "custom size" : `${s.label} (${s.w} x ${s.l} mm)`])}
              />
              {size === "custom" ? (
                <>
                  {" "}
                  <NumberBlank label="Width in mm" placeholder="width" value={customW} onChange={setCustomW} /> x{" "}
                  <NumberBlank label="Length in mm" placeholder="length" value={customL} onChange={setCustomL} /> mm
                </>
              ) : null}
            </>
          ) : (
            <>
              roll width{" "}
              <Blank
                label="Roll width"
                placeholder="choose width"
                value={rollW}
                onChange={setRollW}
                options={ROLL_WIDTHS.map((r) => [String(r), `${r} mm`])}
              />
            </>
          )}
          ,{" "}
          <Blank label="Printing" placeholder="choose printing" value={colours} onChange={setColours} options={COLOUR_OPTIONS} />
          , about{" "}
          <span className={styles.qtyWrap}>
            <input
              aria-label={`Quantity per order${minQty !== null ? `, minimum ${fmt(minQty)} ${effUnit}` : ""}`}
              inputMode="numeric"
              placeholder={minQty !== null ? `min ${fmt(minQty)}` : "quantity"}
              className={`${styles.qty} ${belowMin ? styles.qtyLow : ""}`}
              value={qtyFocused ? qty : qty ? fmt(qtyNum) : ""}
              onFocus={() => setQtyFocused(true)}
              onBlur={() => setQtyFocused(false)}
              onChange={(e) => setQty(e.target.value.replace(/[^\d]/g, "").slice(0, 9))}
              onKeyDown={(e) => {
                if (e.key === "Enter") e.currentTarget.blur();
              }}
              style={{ width: `${Math.max(7, (qty ? fmt(qtyNum) : minQty !== null ? `min ${fmt(minQty)}` : "quantity").length + 1)}ch` }}
            />
          </span>{" "}
          {isPouch ? (
            <Blank
              label="Unit"
              value={unit}
              onChange={(x) => {
                setUnit(x as Unit);
                setQty("");
              }}
              options={[
                ["pieces", "pieces"],
                ["kg", "kg"],
              ]}
            />
          ) : (
            <span className={styles.fixed}>kg</span>
          )}{" "}
          per order,{" "}
          <Blank label="How often" placeholder="how often" value={freq} onChange={setFreq} options={FREQ.map((f) => [f, f])} />.
        </p>

        <p className={`${styles.minNote} ${belowMin ? styles.minNoteLow : ""}`} aria-live="polite">
          {minQty === null ? (
            <>Choose the format and size to see our minimum order for it.</>
          ) : (
            <>
              {belowMin ? "Too low: enter " : "Enter "}
              <strong>
                {fmt(minQty)} {effUnit} or more
              </strong>{" "}
              to meet our minimum order quantity{effUnit === "pieces" ? ` of ${MOQ_KG} kg for this size` : ""}.
              {qtyNum > 0 && effUnit === "pieces" && gpp > 0 ? (
                <span className={styles.minNoteCalc}>
                  {fmt(qtyNum)} pieces make about <strong>{fmt((qtyNum * gpp) / 1000)} kg</strong> per order
                  {belowMin ? ", which is below the minimum." : "."}
                </span>
              ) : null}
              {qtyNum > 0 && effUnit === "kg" && gpp > 0 ? (
                <span className={styles.minNoteCalc}>
                  {fmt(qtyNum)} kg makes about <strong>{fmt(Math.floor((qtyNum * 1000) / gpp / 100) * 100)} pouches</strong> of this size
                  {belowMin ? ", which is below the minimum." : "."}
                </span>
              ) : null}
            </>
          )}
        </p>
        <p className={styles.hint}>Tap the arrow on each blank to choose, and type your quantity.</p>
      </div>

      {/* Live answer */}
      <div className={styles.result} style={{ background: tone.bg, borderColor: tone.border }} aria-live="polite">
        <span className={styles.icon} style={{ background: tone.border }} aria-hidden>
          {tone.icon}
        </span>
        <div>
          <p className={styles.resultTitle}>{result.title}</p>
          {result.lines.length ? (
            <ul className={styles.resultList}>
              {result.lines.map((x) => (
                <li key={x}>{x}</li>
              ))}
            </ul>
          ) : null}
          {result.level === "yes" && product ? (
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
        <button type="submit" className={styles.send} disabled={!canSend} style={{ background: v1.green.primary }}>
          {sendLabel}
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

/**
 * A blank in the sentence: green underlined words that open a small menu in the
 * site's own style (white card, navy text, green selection) instead of the
 * browser's native dropdown. Works with mouse, touch and keyboard.
 */
function Blank({
  label,
  placeholder,
  value,
  onChange,
  options,
}: {
  label: string;
  placeholder?: string;
  value: string;
  onChange: (v: string) => void;
  options: readonly (readonly [string, string])[];
}) {
  const id = useId();
  const wrap = useRef<HTMLSpanElement>(null);
  const button = useRef<HTMLButtonElement>(null);
  const list = useRef<HTMLSpanElement>(null);
  const [pos, setPos] = useState<CSSProperties | null>(null);
  const [active, setActive] = useState(0);
  const open = pos !== null;
  const selected = Math.max(0, options.findIndex(([k]) => k === value));
  const empty = value === "";
  const current = empty ? (placeholder ?? "choose") : (options.find(([k]) => k === value)?.[1] ?? value);

  const openMenu = () => {
    const r = button.current!.getBoundingClientRect();
    const width = Math.min(320, Math.max(220, r.width + 32), window.innerWidth - 32);
    const left = Math.min(Math.max(16, r.left), window.innerWidth - width - 16);
    const room = window.innerHeight - r.bottom;
    setPos(
      room < 260 && r.top > room
        ? { left, width, bottom: window.innerHeight - r.top + 8, maxHeight: Math.min(320, r.top - 24) }
        : { left, width, top: r.bottom + 8, maxHeight: Math.min(320, room - 24) },
    );
    setActive(selected);
  };
  const close = (refocus = false) => {
    setPos(null);
    if (refocus) button.current?.focus();
  };
  const choose = (i: number) => {
    onChange(options[i][0]);
    close(true);
  };

  useEffect(() => {
    if (!open) return;
    const outside = (e: PointerEvent) => {
      if (!wrap.current?.contains(e.target as Node)) setPos(null);
    };
    const dismiss = () => setPos(null);
    document.addEventListener("pointerdown", outside);
    window.addEventListener("scroll", dismiss, { passive: true });
    window.addEventListener("resize", dismiss);
    return () => {
      document.removeEventListener("pointerdown", outside);
      window.removeEventListener("scroll", dismiss);
      window.removeEventListener("resize", dismiss);
    };
  }, [open]);

  useEffect(() => {
    if (open) list.current?.children[active]?.scrollIntoView({ block: "nearest" });
  }, [open, active]);

  const onKeyDown = (e: KeyboardEvent<HTMLButtonElement>) => {
    const last = options.length - 1;
    if (e.key === "ArrowDown" || e.key === "ArrowUp") {
      e.preventDefault();
      if (!open) return openMenu();
      setActive((a) => (e.key === "ArrowDown" ? Math.min(last, a + 1) : Math.max(0, a - 1)));
    } else if (e.key === "Home" && open) {
      e.preventDefault();
      setActive(0);
    } else if (e.key === "End" && open) {
      e.preventDefault();
      setActive(last);
    } else if ((e.key === "Enter" || e.key === " ") && open) {
      e.preventDefault();
      choose(active);
    } else if (e.key === "Escape" && open) {
      e.preventDefault();
      close(true);
    } else if (e.key === "Tab" && open) {
      close();
    }
  };

  return (
    <span className={styles.blank} ref={wrap}>
      <button
        ref={button}
        type="button"
        role="combobox"
        className={`${styles.blankText} ${empty ? styles.blankEmpty : ""} ${open ? styles.blankOpen : ""}`}
        aria-label={`${label}: ${empty ? "not chosen" : current}`}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={open ? id : undefined}
        aria-activedescendant={open ? `${id}-${active}` : undefined}
        onClick={() => (open ? close() : openMenu())}
        onKeyDown={onKeyDown}
      >
        {current}
        <svg viewBox="0 0 12 12" className={styles.caret} aria-hidden>
          <path d="M2.5 4.5 6 8l3.5-3.5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </button>
      {open ? (
        <span ref={list} id={id} role="listbox" aria-label={label} className={styles.menu} style={pos}>
          {options.map(([k, t], i) => (
            <span
              key={k}
              id={`${id}-${i}`}
              role="option"
              aria-selected={k === value}
              className={`${styles.option} ${i === active ? styles.optionActive : ""} ${k === value ? styles.optionSelected : ""}`}
              onPointerEnter={() => setActive(i)}
              onClick={() => choose(i)}
            >
              <span>{t}</span>
              {k === value ? (
                <svg viewBox="0 0 16 16" className={styles.check} aria-hidden>
                  <path d="m3.5 8.5 3 3 6-7" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              ) : null}
            </span>
          ))}
        </span>
      ) : null}
    </span>
  );
}

function NumberBlank({
  label,
  placeholder,
  value,
  onChange,
}: {
  label: string;
  placeholder: string;
  value: number;
  onChange: (n: number) => void;
}) {
  return (
    <input
      aria-label={label}
      inputMode="numeric"
      placeholder={placeholder}
      className={styles.qty}
      style={{ width: "6.5ch" }}
      value={value || ""}
      onChange={(e) => onChange(Number(e.target.value.replace(/[^\d]/g, "").slice(0, 4)) || 0)}
    />
  );
}
