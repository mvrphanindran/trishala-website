import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import PageShell from "@/components/site/PageShell";
import PackagingSolutionsPageContent from "@/sections/packaging/PackagingSolutionsPageContent";

export const metadata: Metadata = pageMetadata({
  title: "Flexible Packaging Solutions: Pouches & Laminate Rolls by Industry",
  description:
    "Printed pouches and laminate rolls for spices, snacks, foods, frozen foods and agri brands. Made in Hyderabad for South India. MOQ from 350 kg. Get a quote.",
  path: "/packaging-solutions",
  keywords: ["printed laminate rolls", "stand up pouches", "zipper pouches", "spout pouches", "food packaging pouches", "packaging covers"],
});

export default function PackagingSolutionsPage() {
  return (
    <PageShell warm>
      <PackagingSolutionsPageContent />
    </PageShell>
  );
}
