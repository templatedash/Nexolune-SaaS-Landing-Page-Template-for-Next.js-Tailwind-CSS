"use client";

import { useState } from "react";
import { site } from "@/lib/site";
import { Button } from "./button";
import { Check } from "./icons";

export function Pricing() {
  const [yearly, setYearly] = useState(true);

  return (
    <section id="pricing" className="scroll-mt-24 border-t border-line py-24 md:py-32">
      <div className="mx-auto max-w-6xl px-5">
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
          <h2 className="max-w-xl font-display text-4xl font-extrabold leading-[1.02] tracking-[-0.03em] md:text-6xl">
            Pay for people, not for features.
          </h2>

          <label className="flex shrink-0 cursor-pointer items-center gap-3 whitespace-nowrap text-sm font-medium">
            <span className={yearly ? "text-sage" : ""}>Monthly</span>
            <button
              type="button"
              role="switch"
              aria-checked={yearly}
              aria-label="Bill yearly"
              onClick={() => setYearly((v) => !v)}
              className={`relative h-7 w-12 rounded-full transition ${yearly ? "bg-forest" : "bg-line"}`}
            >
              <span className={`absolute top-1 h-5 w-5 rounded-full transition-all ${yearly ? "left-6 bg-lime" : "left-1 bg-cream"}`} />
            </button>
            <span className={yearly ? "" : "text-sage"}>Yearly</span>
            <span className="rounded-md bg-lilac px-2 py-0.5 text-xs font-bold">Save 20%</span>
          </label>
        </div>

        <div className="mx-auto mt-14 grid max-w-xl grid-cols-1 gap-5 lg:max-w-none lg:grid-cols-3">
          {site.pricing.map((plan) => {
            const price = yearly ? plan.yearly : plan.monthly;
            const featured = plan.featured;
            return (
              <div
                key={plan.name}
                className={`flex flex-col rounded-[32px] p-8 ${featured ? "bg-forest text-cream" : "bg-cream-2"}`}
              >
                <div className="flex items-center justify-between">
                  <h3 className="font-display text-2xl font-bold">{plan.name}</h3>
                  {featured && <span className="rounded-full bg-lime px-3 py-1 text-xs font-bold text-ink">Best value</span>}
                </div>
                <p className={`mt-2 min-h-10 text-sm ${featured ? "text-cream/60" : "text-sage"}`}>{plan.description}</p>

                <p className="mt-8 font-display text-6xl font-extrabold tracking-tight">${price}</p>
                <p className={`mt-1 text-sm ${featured ? "text-cream/60" : "text-sage"}`}>
                  {price === 0 ? "free forever" : "per member / month"}
                </p>

                <Button href="#" variant={featured ? "lime" : "dark"} className="mt-8 w-full">
                  {plan.cta}
                </Button>

                <ul className={`mt-8 space-y-3 border-t pt-8 ${featured ? "border-white/10" : "border-line"}`}>
                  {plan.features.map((f) => (
                    <li key={f} className="flex items-center gap-3 text-sm">
                      <Check className={`h-4 w-4 shrink-0 ${featured ? "text-lime" : "text-forest-2"}`} strokeWidth={2.6} />
                      {f}
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
