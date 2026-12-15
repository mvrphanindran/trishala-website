import type { Metadata } from "next";
import FitChecker from "@/components/fit/FitChecker";
import PageIntro from "@/components/site/PageIntro";
import PageShell from "@/components/site/PageShell";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Can We Make Your Packaging? Instant Requirement Check",
  description:
    "Tell us your product, pack format, size, colours and quantity and see instantly whether Trishala Laminates can make it. MOQ from 350 kg.",
  path: "/check-fit",
});

export default function CheckFitPage() {
  return (
    <PageShell warm>
      <PageIntro
        label="Requirement Check"
        title="Can Trishala Make Your Packaging?"
        description="Complete the sentence below. You'll see straight away whether it's a fit, then send it to our team in one tap."
      />
      <div className="px-5 pb-20 md:px-8 md:pb-28">
        <FitChecker />
      </div>
    </PageShell>
  );
}
