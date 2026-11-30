import Image from "next/image";
import { v1 } from "@/lib/v1-tokens";
import styles from "./TrustedBy.module.css";

/** Client logos, taken from the company brochure (Haldiram's excluded on request). */
const clients = [
  ["itc", "ITC Limited"],
  ["wipro", "Wipro"],
  ["awl-agri-business", "AWL Agri Business"],
  ["rallis-india", "Rallis India (A Tata Enterprise)"],
  ["kaveri-seeds", "Kaveri Seeds"],
  ["nagarjuna-nacl", "Nagarjuna NACL"],
  ["id-fresh", "iD Fresh"],
  ["pran", "PRAN"],
  ["g-pulla-reddy", "G. Pulla Reddy"],
  ["bharat-masala", "Bharat Masala"],
  ["modern-kitchens", "Modern Kitchens"],
  ["prabhuji", "Prabhuji Pure Food"],
  ["tasty-gold", "Tasty Gold"],
  ["vijetha", "Vijetha"],
  ["noice", "NO!CE"],
  ["myk-laticrete", "MYK Laticrete"],
  ["1-africa-industries", "1 Africa Industries Limited"],
] as const;

const rowA = clients.slice(0, 9);
const rowB = clients.slice(9);

function Row({ items, reverse }: { items: typeof rowA | typeof rowB; reverse?: boolean }) {
  return (
    <ul className={`${styles.track} ${reverse ? styles.reverse : ""}`}>
      {[...items, ...items].map(([slug, name], i) => (
        <li key={`${slug}-${i}`} className={`${styles.tile} ${i >= items.length ? styles.dup : ""}`} aria-hidden={i >= items.length || undefined}>
          <span className={styles.logo}>
            <Image src={`/images/clients/${slug}.png`} alt={i >= items.length ? "" : name} title={name} fill sizes="184px" className="object-contain" />
          </span>
        </li>
      ))}
    </ul>
  );
}

/** Shown above the footer on every page: trust signal wherever a visitor lands. */
export default function TrustedBy() {
  return (
    <section className={`${styles.band} py-14 md:py-20`} aria-labelledby="trusted-by-title">
      <div className="mx-auto max-w-[1380px] px-5 text-center md:px-8">
        <p className="text-[11px] font-bold uppercase tracking-[0.32em]" style={{ color: v1.green.primary }}>
          Our Clients
        </p>
        <h2
          id="trusted-by-title"
          className="mt-3 text-[clamp(1.5rem,3vw,2.25rem)] font-extrabold tracking-[-0.03em]"
          style={{ color: v1.ink.navy }}
        >
          Trusted by Leading Brands
        </h2>
        <p className="mx-auto mt-3 max-w-xl text-sm leading-relaxed md:text-base" style={{ color: v1.ink.body }}>
          Food, spice, agriculture and FMCG brands across India rely on Trishala for printed laminates and pouches.
        </p>
      </div>
      <div className={styles.rows}>
        <Row items={rowA} />
        <Row items={rowB} reverse />
      </div>
    </section>
  );
}
