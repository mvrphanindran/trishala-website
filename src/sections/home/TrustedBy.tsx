import Image from "next/image";
import Link from "next/link";
import { v1 } from "@/lib/v1-tokens";
import styles from "./TrustedBy.module.css";

/** Client logos, taken from the company brochure (Haldiram's excluded on request; six more added from the Dec 2026 brochure). */
const clients = [
  ["itc", "ITC Limited"],
  ["wipro", "Wipro"],
  ["awl-agri-business", "AWL Agri Business"],
  ["coromandel", "Coromandel International"],
  ["rallis-india", "Rallis India (A Tata Enterprise)"],
  ["kaveri-seeds", "Kaveri Seeds"],
  ["nagarjuna-nacl", "Nagarjuna NACL"],
  ["id-fresh", "iD Fresh"],
  ["24-mantra-organic", "24 Mantra Organic"],
  ["heera", "Heera"],
  ["pran", "PRAN"],
  ["nirapara", "Nirapara"],
  ["g-pulla-reddy", "G. Pulla Reddy"],
  ["bharat-masala", "Bharat Masala"],
  ["modern-kitchens", "Modern Kitchens"],
  ["prabhuji", "Prabhuji Pure Food"],
  ["roxy", "Roxy Roller Flour Mills"],
  ["supreme-harvest", "Supreme Harvest"],
  ["tasty-gold", "Tasty Gold"],
  ["vijetha", "Vijetha"],
  ["noice", "NO!CE"],
  ["myk-laticrete", "MYK Laticrete"],
  ["1-africa-industries", "1 Africa Industries Limited"],
] as const;

/** Shown above the footer on every page: trust signal wherever a visitor lands. */
export default function TrustedBy() {
  return (
    <section className={`${styles.band} py-14 md:py-20`} aria-labelledby="trusted-by-title">
      <div className="mx-auto max-w-[1380px] px-5 md:px-8">
        <div className="mb-8 flex flex-col gap-3 md:mb-10 md:flex-row md:items-end md:justify-between">
          <div>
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
          </div>
          <p className="max-w-md text-sm leading-relaxed md:text-right md:text-[15px]" style={{ color: v1.ink.body }}>
            Food, spice, agriculture and FMCG brands across India rely on Trishala for printed laminates and pouches.
          </p>
        </div>

        <ul className={styles.grid}>
          {clients.map(([slug, name]) => (
            <li key={slug} className={styles.cell}>
              <span className={styles.logo}>
                <Image src={`/images/clients/${slug}.png`} alt={name} title={name} fill sizes="(max-width: 768px) 30vw, 200px" className="object-contain" />
              </span>
            </li>
          ))}
          <li className={styles.cell}>
            <Link href="/contact" className={`${styles.cta} absolute inset-0 flex items-center justify-center`}>
              <span className={styles.ctaTitle}>Your brand next?</span>
              <span className={styles.ctaLink}>Request a quote →</span>
            </Link>
          </li>
        </ul>
      </div>
    </section>
  );
}
