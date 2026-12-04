"use client";

import { useState } from "react";
import Reveal from "../Reveal";
import Lines from "../ui/Lines";
import { APP_STORE_URL } from "@/lib/site";
import type { Dictionary } from "@/i18n/dictionaries/en";

/** Flach und als Tabelle gesetzt: Haarlinien statt Kartenflächen, der Preis
 *  groß rechts. Ausgewählt wird über die Linie und die Schriftstärke, nicht
 *  über eine Farbfläche. */
export default function Pricing({ dict }: { dict: Dictionary }) {
  const { pricing } = dict;
  const [selected, setSelected] = useState(pricing.plans[1].id);
  const active =
    pricing.plans.find((p) => p.id === selected) ?? pricing.plans[1];

  return (
    <section id="pricing" className="border-b border-line">
      <div className="mx-auto max-w-[1400px] px-5 pt-20 sm:px-10 sm:pt-28">
        <Reveal>
          <p className="text-[11px] font-semibold uppercase tracking-[0.28em] text-muted-2">
            {pricing.eyebrow}
          </p>
          <h2 className="font-black-tight mt-5 max-w-[16ch] text-balance text-[2.25rem] sm:text-[4rem]">
            <Lines text={pricing.title} />
          </h2>
        </Reveal>
      </div>

      <div className="mx-auto mt-16 grid max-w-[1400px] gap-14 px-5 pb-20 sm:mt-24 sm:px-10 sm:pb-28 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-5">
          <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-muted-2">
            {pricing.includedTitle}
          </p>
          <ul className="mt-6">
            {pricing.included.map((item) => (
              <li
                key={item}
                className="border-t border-line py-4 text-[15px] leading-snug"
              >
                {item}
              </li>
            ))}
          </ul>
          <p className="mt-8 max-w-sm text-[14px] leading-relaxed text-muted">
            {pricing.note}
          </p>
        </div>

        <div className="lg:col-span-6 lg:col-start-7">
          <div
            role="radiogroup"
            aria-label={pricing.chooseLabel}
            className="flex flex-col"
          >
            {pricing.plans.map((plan) => {
              const isActive = plan.id === selected;
              return (
                <button
                  key={plan.id}
                  type="button"
                  role="radio"
                  aria-checked={isActive}
                  onClick={() => setSelected(plan.id)}
                  className={`group flex items-start gap-4 border-t py-6 text-left transition ${
                    isActive
                      ? "border-foreground"
                      : "border-line hover:border-line-strong"
                  }`}
                >
                  <span
                    className={`mt-1 flex h-[16px] w-[16px] shrink-0 items-center justify-center rounded-full transition ${
                      isActive
                        ? "bg-foreground"
                        : "ring-1 ring-line-strong group-hover:ring-foreground"
                    }`}
                  >
                    {isActive && (
                      <span className="h-1.5 w-1.5 rounded-full bg-white" />
                    )}
                  </span>

                  <span className="min-w-0 flex-1">
                    <span className="flex flex-wrap items-center gap-2.5">
                      <span
                        className={`font-black-tight text-[18px] ${
                          isActive ? "" : "text-muted"
                        }`}
                      >
                        {plan.name}
                      </span>
                      {plan.badge && (
                        <span className="rounded-full bg-foreground px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-white">
                          {plan.badge}
                        </span>
                      )}
                    </span>
                    <span className="mt-1.5 block max-w-xs text-[14px] leading-snug text-muted">
                      {plan.angle}
                    </span>
                  </span>

                  <span className="shrink-0 text-right">
                    <span className="font-black-tight block text-[22px]">
                      {plan.price}
                    </span>
                    <span className="mt-0.5 block text-[11px] text-muted-2">
                      {plan.cadence}
                    </span>
                  </span>
                </button>
              );
            })}
          </div>

          <div className="flex flex-col gap-6 border-t border-foreground pt-8 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-muted-2">
                {pricing.youPay}
              </p>
              <p className="font-black-tight mt-3 text-[3rem] sm:text-[4.5rem]">
                {active.price}
              </p>
              <p className="mt-2 text-[14px] text-muted">
                {active.perMonth} · {active.cadence}
              </p>
            </div>

            <a
              href={APP_STORE_URL}
              className="shrink-0 self-start rounded-[11px] bg-foreground px-3 py-2.5 text-[12px] font-semibold leading-[15px] text-white transition hover:bg-[#262626] sm:self-auto"
            >
              {pricing.cta} {active.name}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
