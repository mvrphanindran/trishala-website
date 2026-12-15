"use client";

import Link from "next/link";
import NavLogo from "@/components/site/NavLogo";
import { useState } from "react";
import AboutUsDropdown, {
  AboutUsMobileAccordion,
} from "@/sections/home/AboutUsDropdown";
import InfrastructureDropdown, {
  InfrastructureMobileAccordion,
} from "@/sections/home/InfrastructureDropdown";
import PackagingSolutionsMegaMenu, {
  PackagingSolutionsMobileAccordion,
} from "@/sections/home/PackagingSolutionsMegaMenu";
import {
  contactHref,
  qualityHref,
  sustainablePracticesHref,
} from "@/lib/site-navigation";
import { v1 } from "@/lib/v1-tokens";

export default function HomeNavbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header
      className="fixed inset-x-0 top-0 z-50"
      style={{
        background: "rgba(255, 255, 255, 0.92)",
        backdropFilter: "blur(10px)",
        WebkitBackdropFilter: "blur(10px)",
        boxShadow: v1.shadow.soft,
      }}
    >
      <div className="mx-auto flex h-[72px] max-w-[1600px] items-center justify-between gap-2 px-4 sm:gap-4 sm:px-6 xl:grid xl:grid-cols-[minmax(140px,1fr)_auto_minmax(140px,1fr)] lg:h-[80px] lg:px-6 xl:px-10">
        <Link
          href="/"
          aria-label="Trishala Laminates home"
          className="relative block h-[40px] w-[8.25rem] flex-none justify-self-start min-[380px]:h-[46px] min-[380px]:w-[9.75rem] sm:h-[52px] sm:w-[11.75rem] lg:h-11 lg:w-[9.5rem] xl:h-14 xl:w-[13.25rem]"
        >
          <NavLogo />
        </Link>

        <nav
          className="hidden items-center justify-center gap-3.5 lg:flex xl:gap-7 2xl:gap-10"
          aria-label="Primary"
        >
          <Link
            href="/"
            className="py-2 text-[13.5px] font-medium tracking-tight xl:text-[15px] transition-colors hover:text-[#00B140]"
            style={{ color: v1.ink.navy }}
          >
            Home
          </Link>
          <AboutUsDropdown />
          <PackagingSolutionsMegaMenu />
          <InfrastructureDropdown />
          <Link
            href={qualityHref}
            className="py-2 text-[13.5px] font-medium tracking-tight xl:text-[15px] transition-colors hover:text-[#00B140]"
            style={{ color: v1.ink.navy }}
          >
            Quality
          </Link>
          <Link
            href={sustainablePracticesHref}
            className="py-2 text-[13.5px] font-medium tracking-tight xl:text-[15px] transition-colors hover:text-[#00B140]"
            style={{ color: v1.ink.navy }}
          >
            Sustainability
          </Link>
          <Link
            href={contactHref}
            className="py-2 text-[13.5px] font-medium tracking-tight xl:text-[15px] transition-colors hover:text-[#00B140]"
            style={{ color: v1.ink.navy }}
          >
            Contact
          </Link>
          <Link
            href="/faq"
            className="py-2 text-[13.5px] font-medium tracking-tight xl:text-[15px] transition-colors hover:text-[#00B140]"
            style={{ color: v1.ink.navy }}
          >
            FAQ
          </Link>
        </nav>

        <div className="flex flex-none items-center justify-self-end gap-1.5 sm:gap-3 lg:justify-self-end">
          <Link
            href="/check-moq"
            className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-full px-3.5 py-2.5 text-[13px] font-bold leading-none text-white shadow-[0_6px_18px_rgba(0,177,64,0.28)] transition-transform hover:-translate-y-px sm:px-4 sm:text-[14px] lg:px-4 xl:gap-2 xl:px-5 xl:py-3 xl:text-[15px]"
            style={{ background: v1.green.primary }}
          >
            <svg aria-hidden width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round">
              <path d="M20 6 9 17l-5-5" />
            </svg>
            Check MOQ
          </Link>
          <button
            type="button"
            className="flex h-10 w-10 items-center justify-center lg:hidden"
            style={{ color: v1.ink.navy }}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            onClick={() => setMobileOpen((value) => !value)}
          >
            <svg
              width="22"
              height="22"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.75"
              aria-hidden
            >
              {mobileOpen ? (
                <path d="M6 14l6-6 6 6" strokeLinecap="round" strokeLinejoin="round" />
              ) : (
                <path d="M6 10l6 6 6-6" strokeLinecap="round" strokeLinejoin="round" />
              )}
            </svg>
          </button>
        </div>
      </div>

      {mobileOpen ? (
        <nav
          className="px-6 py-4 lg:hidden"
          style={{
            background: v1.canvas,
            boxShadow: v1.shadow.nav,
          }}
          aria-label="Mobile"
        >
          <ul className="space-y-2">
            <li>
              <Link
                href="/"
                className="block py-2.5 text-[15px] font-medium transition-colors hover:text-[#00B140]"
                style={{ color: v1.ink.navy }}
                onClick={() => setMobileOpen(false)}
              >
                Home
              </Link>
            </li>
            <li>
              <AboutUsMobileAccordion />
            </li>
            <li>
              <PackagingSolutionsMobileAccordion />
            </li>
            <li>
              <InfrastructureMobileAccordion />
            </li>
            <li>
              <Link
                href={qualityHref}
                className="block py-2.5 text-[15px] font-medium transition-colors hover:text-[#00B140]"
                style={{ color: v1.ink.navy }}
                onClick={() => setMobileOpen(false)}
              >
                Quality
              </Link>
            </li>
            <li>
              <Link
                href={sustainablePracticesHref}
                className="block py-2.5 text-[15px] font-medium transition-colors hover:text-[#00B140]"
                style={{ color: v1.ink.navy }}
                onClick={() => setMobileOpen(false)}
              >
                Sustainability
              </Link>
            </li>
            <li>
              <Link
                href={contactHref}
                className="block py-2.5 text-[15px] font-medium transition-colors hover:text-[#00B140]"
                style={{ color: v1.ink.navy }}
                onClick={() => setMobileOpen(false)}
              >
                Contact
              </Link>
            </li>
            <li>
              <Link
                href="/faq"
                className="block py-2.5 text-[15px] font-medium transition-colors hover:text-[#00B140]"
                style={{ color: v1.ink.navy }}
                onClick={() => setMobileOpen(false)}
              >
                FAQ
              </Link>
            </li>
            <li>
              <Link
                href="/check-moq"
                className="block py-2.5 text-[15px] font-bold transition-colors hover:text-[#00B140]"
                style={{ color: v1.green.primary }}
                onClick={() => setMobileOpen(false)}
              >
                Check MOQ
              </Link>
            </li>
            <li className="pt-2">
              <span
                className="block py-2 text-xs"
                style={{ color: v1.ink.muted }}
              >
                Trishala Laminates
              </span>
            </li>
          </ul>
        </nav>
      ) : null}
    </header>
  );
}
