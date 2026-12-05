import Lines from "../ui/Lines";
import Reveal from "../Reveal";
import type { Dictionary } from "@/i18n/dictionaries/en";

/** Der eigentliche Verkaufsabschnitt. Keine Funktionsliste, sondern vier
 *  Mitteilungen, so wie sie auf dem Sperrbildschirm ankommen — Wort für
 *  Wort die aus NotificationManager.swift. Das ist überzeugender als jede
 *  Beschreibung: man sieht sofort, was die App für einen tut. */
export default function Alerts({ dict }: { dict: Dictionary }) {
  return (
    <section id="alerts" className="border-b border-line px-5 py-20 sm:px-10 sm:py-28">
      <div className="mx-auto max-w-[1400px]">
        <Reveal className="grid gap-8 lg:grid-cols-12">
          <p className="text-[11px] font-semibold uppercase tracking-[0.28em] text-muted-2 lg:col-span-3">
            {dict.alerts.eyebrow}
          </p>
          <div className="lg:col-span-9">
            <h2 className="font-black-tight max-w-[16ch] text-balance text-[2.25rem] sm:text-[4rem]">
              <Lines text={dict.alerts.title} />
            </h2>
            <p className="mt-7 max-w-xl text-pretty text-[16px] leading-relaxed text-muted sm:text-[17px]">
              {dict.alerts.body}
            </p>
          </div>
        </Reveal>

        <div className="mt-14 grid gap-4 sm:mt-20 sm:grid-cols-2 sm:gap-5">
          {dict.alerts.items.map((item, i) => (
            <Reveal key={item.title} delay={i * 70}>
              <div className="flex h-full flex-col">
                <div className="flex items-center gap-3">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-muted-2">
                    {item.when}
                  </p>
                  {item.premium && (
                    <span className="rounded-full bg-foreground px-2 py-0.5 text-[10px] font-bold uppercase tracking-[0.1em] text-white">
                      {dict.alerts.premiumLabel}
                    </span>
                  )}
                </div>

                {/* Die Karte ist bewusst eine iOS-Mitteilung, kein Werbekasten. */}
                <div className="mt-3 flex flex-1 items-start gap-3.5 rounded-[1.25rem] bg-bg-elevated p-4 sm:p-5">
                  <span
                    aria-hidden
                    className="font-black-tight mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-[9px] bg-foreground text-[15px] text-white"
                  >
                    M
                  </span>
                  <div>
                    <p className="text-[15px] font-semibold leading-snug">
                      {item.title}
                    </p>
                    <p className="mt-1 text-pretty text-[15px] leading-relaxed text-muted">
                      {item.body}
                    </p>
                  </div>
                </div>
              </div>
            </Reveal>
          ))}
        </div>

        {/* Welche davon Premium sind, gehört hierhin und nicht ins
            Kleingedruckte — sonst steht es erst in der App. */}
        <Reveal>
          <p className="mt-10 max-w-xl text-pretty text-[14px] leading-relaxed text-muted-2">
            {dict.alerts.note}
          </p>
        </Reveal>
      </div>
    </section>
  );
}
