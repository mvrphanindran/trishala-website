import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import PageShell from "@/components/site/PageShell";
import CompanyHighlights from "@/sections/home/CompanyHighlights";
import Hero from "@/sections/home/Hero";
import TrustedBy from "@/sections/home/TrustedBy";
import PackagingSolutionsCarousel from "@/sections/home/PackagingSolutionsCarousel";
import IndustriesWeServe from "@/sections/home/IndustriesWeServe";
import MaterialDiscipline from "@/sections/home/MaterialDiscipline";

export const metadata: Metadata = pageMetadata({
  title: "South India's Flexible Packaging & Pouch Manufacturer | Trishala Laminates",
  absoluteTitle: true,
  description:
    "South India's flexible packaging manufacturer, Hyderabad. Printed laminate rolls and pouches for spices, snacks, foods, frozen foods and agriculture brands.",
  path: "/",
});

export default function HomePage() {
  return (
    <PageShell>
      <Hero />
      <CompanyHighlights />
      <MaterialDiscipline />
      <IndustriesWeServe />
      <PackagingSolutionsCarousel />
      <TrustedBy />
    </PageShell>
  );
}
