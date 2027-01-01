"use client";

import { track } from "@vercel/analytics/react";

export const STUDIO_HREF = "https://studio.realdigitalworks.com";

function StudioSketch() {
  return (
    <div className="studio-sketch overflow-hidden rounded-[16px] border border-white/10 bg-[#10151d]">
      <div className="flex items-center gap-1.5 border-b border-white/8 px-3 py-2">
        <span className="h-2 w-2 rounded-full bg-[#ff5f57]" />
        <span className="h-2 w-2 rounded-full bg-[#febc2e]" />
        <span className="h-2 w-2 rounded-full bg-[#28c840]" />
        <span className="ml-2 font-mono text-[10px] tracking-[0.14em] text-white/40 uppercase">
          studio / playground
        </span>
      </div>
      <div className="space-y-2.5 p-3.5 sm:p-4">
        <div className="mr-8 rounded-2xl rounded-tl-sm bg-white/8 px-3 py-2 text-[12px] leading-snug text-white/60 sm:text-[13px]">
          Can a customer change a booking within 24 hours?
        </div>
        <div className="sk-reply ml-8 rounded-2xl rounded-tr-sm bg-beam/35 px-3 py-2 text-[12px] leading-snug text-white/85 sm:text-[13px]">
          Same-day changes stay with the team. The published policy is the source.
        </div>
        <p className="font-mono text-[10px] tracking-[0.12em] text-white/30 uppercase">
          Grounded in your documents
        </p>
      </div>
    </div>
  );
}

export function StudioProductCard() {
  return (
    <section
      className="studio-block relative z-10 border-t border-line py-14 md:py-16"
      aria-labelledby="studio-product-title"
    >
      <div className="wrap">
        <a
          href={STUDIO_HREF}
          target="_blank"
          rel="noopener noreferrer"
          className="studio-card glass group grid gap-8 overflow-hidden rounded-[24px] p-6 sm:p-8 md:grid-cols-[1.05fr_0.95fr] md:items-center md:gap-10 md:p-10"
          aria-label="RDW AI Studio. Coming soon, private beta. Explore AI Studio. Opens in a new tab."
          onClick={() => {
            track("Studio outbound click", {
              href: STUDIO_HREF,
              placement: "homepage-card",
            });
          }}
        >
          <div>
            <div className="flex flex-wrap items-center gap-2.5">
              <p className="font-mono text-[11px] tracking-[0.2em] text-tech uppercase">
                Product
              </p>
              <span className="studio-badge inline-flex items-center whitespace-nowrap rounded-full border border-cyan/40 bg-cyan/12 px-2.5 py-1 font-mono text-[10px] tracking-[0.16em] text-cyan uppercase">
                Coming Soon
              </span>
            </div>
            <h2
              id="studio-product-title"
              className="display mt-4 text-[clamp(28px,4vw,44px)] text-fg"
            >
              RDW AI Studio
            </h2>
            <p className="mt-4 max-w-[46ch] text-[15.5px] leading-relaxed text-fg/62">
              Build intelligent AI assistants grounded in your business knowledge.
              Automate customer support, streamline operations and deliver reliable
              answers.
            </p>
            <p className="mt-3 font-mono text-[12px] tracking-[0.08em] text-fg/45">
              Coming Soon · Private Beta
            </p>
            <p className="studio-cta mt-8 inline-flex items-center gap-2 text-[12px] font-semibold tracking-[0.16em] text-cyan uppercase">
              Explore AI Studio
              <span className="studio-cta-arrow" aria-hidden="true">
                →
              </span>
            </p>
          </div>
          <div aria-hidden="true">
            <StudioSketch />
          </div>
        </a>
      </div>
    </section>
  );
}
