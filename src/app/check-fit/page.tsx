import type { Metadata } from "next";
import FitChecker from "@/components/fit/FitChecker";
import PageIntro from "@/components/site/PageIntro";
import PageShell from "@/components/site/PageShell";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Check If Your Requirement Meets Our Minimum Order Quantity (350 kg)",
  description:
    "Enter your pouch or roll size and see the minimum number of pieces that makes up our 350 kg minimum order, then send your requirement to Trishala Laminates.",
  path: "/check-fit",
});

export default function CheckFitPage() {
  return (
    <PageShell warm>
      <PageIntro
        label="Minimum Order Check"
        title="Check If Your Requirement Meets Our Minimum Order Quantity"
        wide
        description="Choose your pack size in the format below and we show the minimum number of pieces that adds up to 350 kg, then send your requirement to our team in one tap."
      />
      <div className="mx-auto max-w-[1380px] px-5 pb-20 md:px-8 md:pb-28">
        <FitChecker />
      </div>
    </PageShell>
  );
}
