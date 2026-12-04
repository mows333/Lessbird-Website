import Reveal from "../Reveal";
import Lines from "../ui/Lines";
import Shot from "../ui/Shot";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries/en";

/** Die Karten standen früher hier im Code; jetzt kommen Texte und Bildname
 *  aus dem Wörterbuch. Nur die Spaltenbreite bleibt Gestaltung und gehört
 *  deshalb weiter hierhin — Farbe tragen die Karten keine mehr. */
const layout = [
  "lg:col-span-7",
  "lg:col-span-5",
  "lg:col-span-5",
  "lg:col-span-7",
  "lg:col-span-12",
];

export default function Features({
  dict,
  locale,
}: {
  dict: Dictionary;
  locale: Locale;
}) {
  return (
    <section
      id="features"
      className="relative bg-bg px-3 py-24 sm:px-5 sm:py-32 lg:px-8"
    >
      <div className="mx-auto max-w-[1600px]">
        <Reveal className="max-w-3xl">
          <p className="text-[11px] font-semibold uppercase tracking-[0.28em] text-muted-2">
            {dict.features.eyebrow}
          </p>
          <h2 className="font-black-tight mt-5 text-balance text-4xl sm:text-5xl lg:text-6xl">
            <Lines text={dict.features.title} />
          </h2>
        </Reveal>

        <div className="mt-16 grid gap-3 sm:mt-20 lg:grid-cols-12">
          {dict.features.cards.map((card, i) => {
            const span = layout[i] ?? layout[0];
            const wide = span === "lg:col-span-12";
            const index = String(i + 1).padStart(2, "0");

            return (
              <Reveal key={card.shot} delay={i * 55} className={span}>
                <article
                  className={`group relative flex h-full overflow-hidden rounded-[1.75rem] bg-surface ring-1 ring-surface-border transition duration-500 hover:ring-line-strong ${
                    wide ? "flex-col lg:flex-row lg:items-end" : "flex-col"
                  }`}
                >

                  <div
                    className={`relative p-8 sm:p-10 ${wide ? "lg:flex-1 lg:pb-14" : ""}`}
                  >
                    <div className="flex items-center gap-3">
                      <span className="font-black-tight text-[13px] text-foreground">
                        {index}
                      </span>
                      <span className="text-[11px] font-semibold uppercase tracking-[0.22em] text-muted-2">
                        {card.label}
                      </span>
                    </div>

                    <h3 className="font-black-tight mt-5 max-w-md text-balance text-2xl sm:text-[2rem]">
                      {card.title}
                    </h3>
                    <p className="mt-3 max-w-sm text-[15px] leading-relaxed text-muted">
                      {card.blurb}
                    </p>
                  </div>

                  {/* Echter App-Screenshot in der Sprache der Seite. Er läuft
                      unten aus der Karte heraus, so wie früher die gebauten
                      Attrappen nur einen Ausschnitt zeigten. */}
                  <div
                    className={`relative mt-auto flex justify-center px-8 pt-6 sm:px-10 ${
                      wide ? "lg:w-[46%] lg:justify-end lg:pt-10" : ""
                    }`}
                  >
                    <div className="h-[230px] w-full max-w-[260px] overflow-hidden sm:h-[270px]">
                      <Shot
                        locale={locale}
                        name={card.shot}
                        alt={card.alt}
                        className="rounded-t-[1.5rem] shadow-[0_18px_50px_-20px_rgba(0,0,0,0.35)] transition-transform duration-700 ease-out group-hover:-translate-y-2"
                      />
                    </div>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>

        <div className="mt-3 grid gap-3 sm:grid-cols-3">
          {dict.features.traits.map((trait, i) => (
            <Reveal key={trait.title} delay={i * 55}>
              <div className="h-full rounded-[1.75rem] bg-surface p-8 ring-1 ring-surface-border transition duration-500 hover:ring-line-strong">
                <p className="font-black-tight text-lg">{trait.title}</p>
                <p className="mt-2 text-[15px] leading-relaxed text-muted">
                  {trait.detail}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
