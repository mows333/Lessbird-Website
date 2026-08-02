"use client";

import { useState } from "react";
import Reveal from "./Reveal";

const APP_STORE_URL =
  "https://apps.apple.com/de/app/lessbird/id6756632556?l=en-GB";

type Plan = {
  id: string;
  name: string;
  price: string;
  cadence: string;
  perMonth: string;
  angle: string;
  badge?: string;
};

const plans: Plan[] = [
  {
    id: "quarter",
    name: "3 Months",
    price: "6,99 €",
    cadence: "every 3 months",
    perMonth: "2,33 € / month",
    angle: "Shortest commitment — good for trying Pro out.",
  },
  {
    id: "year",
    name: "1 Year",
    price: "14,99 €",
    cadence: "per year",
    perMonth: "1,25 € / month",
    angle: "Costs 46% less per month than the 3-month plan.",
    badge: "Best value",
  },
  {
    id: "lifetime",
    name: "Lifetime",
    price: "24,99 €",
    cadence: "one-time",
    perMonth: "pays off after 20 months",
    angle: "Cheaper than yearly from month 20 onward.",
  },
];

const included = [
  "Detailed statistics & spending analytics",
  "Weekly and yearly plans as one monthly number",
  "CSV export for Excel or your accountant",
  "Unlimited subscriptions & Spaces",
];

export default function Pricing() {
  const [selected, setSelected] = useState("year");
  const active = plans.find((p) => p.id === selected) ?? plans[1];

  return (
    <section
      id="pricing"
      className="relative bg-bg px-3 py-24 sm:px-5 sm:py-32 lg:px-8"
    >
      <div className="mx-auto max-w-[1600px]">
        <Reveal className="max-w-3xl">
          <p className="text-[11px] font-semibold uppercase tracking-[0.28em] text-white/40">
            Pricing
          </p>
          <h2 className="font-black-tight mt-5 text-balance text-4xl uppercase sm:text-5xl lg:text-6xl">
            One Pro.
            <br />
            Three ways to pay.
          </h2>
        </Reveal>

        <div className="mt-16 grid gap-3 sm:mt-20 lg:grid-cols-12">
          <Reveal className="lg:col-span-5">
            <div className="relative h-full overflow-hidden rounded-[1.75rem] bg-[#08080a] p-8 ring-1 ring-white/[0.07] sm:p-10">
              <div className="bg-radial-glow pointer-events-none absolute inset-x-0 -bottom-40 h-80 opacity-40" />

              <div className="relative">
                <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-white/45">
                  Every plan includes
                </p>
                <ul className="mt-7 flex flex-col gap-5">
                  {included.map((item) => (
                    <li key={item} className="flex items-start gap-3.5">
                      <span className="mt-[7px] h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                      <span className="text-[15px] leading-snug text-white/85">
                        {item}
                      </span>
                    </li>
                  ))}
                </ul>

                <p className="mt-10 border-t border-white/[0.07] pt-6 text-sm leading-relaxed text-muted">
                  The plans differ only in how long you commit. Lessbird itself
                  is free to start, and every purchase runs through the App
                  Store.
                </p>
              </div>
            </div>
          </Reveal>

          <Reveal delay={120} className="lg:col-span-7">
            <div className="flex h-full flex-col rounded-[1.75rem] bg-[#08080a] p-8 ring-1 ring-white/[0.07] sm:p-10">
              <div
                role="radiogroup"
                aria-label="Choose a Lessbird Pro plan"
                className="flex flex-col gap-2.5"
              >
                {plans.map((plan) => {
                  const isActive = plan.id === selected;
                  return (
                    <button
                      key={plan.id}
                      type="button"
                      role="radio"
                      aria-checked={isActive}
                      onClick={() => setSelected(plan.id)}
                      className={`group relative flex items-center gap-5 rounded-[1.25rem] px-6 py-5 text-left transition duration-300 ${
                        isActive
                          ? "bg-accent-soft ring-1 ring-accent/60"
                          : "bg-white/[0.03] ring-1 ring-white/[0.07] hover:bg-white/[0.05] hover:ring-white/[0.14]"
                      }`}
                    >
                      <span
                        className={`mt-0.5 flex h-[18px] w-[18px] shrink-0 items-center justify-center rounded-full transition ${
                          isActive
                            ? "bg-accent"
                            : "ring-1 ring-white/25 group-hover:ring-white/40"
                        }`}
                      >
                        {isActive && (
                          <span className="h-1.5 w-1.5 rounded-full bg-white" />
                        )}
                      </span>

                      <span className="min-w-0 flex-1">
                        <span className="flex flex-wrap items-center gap-2.5">
                          <span className="font-black-tight text-[17px]">
                            {plan.name}
                          </span>
                          {plan.badge && (
                            <span className="rounded-full bg-white px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-black">
                              {plan.badge}
                            </span>
                          )}
                        </span>
                        <span className="mt-1.5 block text-[13px] leading-snug text-muted">
                          {plan.angle}
                        </span>
                      </span>

                      <span className="shrink-0 text-right">
                        <span className="font-black-tight block text-[22px]">
                          {plan.price}
                        </span>
                        <span className="mt-0.5 block text-[11px] text-white/40">
                          {plan.cadence}
                        </span>
                      </span>
                    </button>
                  );
                })}
              </div>

              <div className="mt-auto pt-8">
                <div className="flex items-end justify-between gap-4 border-t border-white/[0.07] pt-6">
                  <div>
                    <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-white/45">
                      You pay
                    </p>
                    <p className="font-black-tight mt-2 text-4xl sm:text-5xl">
                      {active.price}
                    </p>
                    <p className="mt-1.5 text-[13px] text-muted">
                      {active.perMonth} · {active.cadence}
                    </p>
                  </div>

                  <a
                    href={APP_STORE_URL}
                    className="shrink-0 rounded-[11px] bg-white px-3 py-2.5 text-[12px] font-semibold leading-[15px] text-black transition hover:bg-white/90"
                  >
                    Get {active.name}
                  </a>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
