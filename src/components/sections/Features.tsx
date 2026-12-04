import Reveal from "../Reveal";
import Lines from "../ui/Lines";
import Shot from "../ui/Shot";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries/en";

/** Die Karten standen früher hier im Code; jetzt kommen Texte und Bildname
 *  aus dem Wörterbuch. Spalte, Akzentfarbe und Reihenfolge bleiben Gestaltung
 *  und gehören deshalb weiter hierhin. */
const layout = [
  { span: "lg:col-span-7", accent: "63, 66, 255" },
  { span: "lg:col-span-5", accent: "236, 72, 153" },
  { span: "lg:col-span-5", accent: "52, 224, 138" },
  { span: "lg:col-span-7", accent: "124, 107, 255" },
  { span: "lg:col-span-12", accent: "255, 176, 64" },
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
          <p className="text-[11px] font-semibold uppercase tracking-[0.28em] text-white/40">
            {dict.features.eyebrow}
          </p>
          <h2 className="font-black-tight mt-5 text-balance text-4xl uppercase sm:text-5xl lg:text-6xl">
            <Lines text={dict.features.title} />
          </h2>
        </Reveal>

        <div className="mt-16 grid gap-3 sm:mt-20 lg:grid-cols-12">
          {dict.features.cards.map((card, i) => {
            const { span, accent } = layout[i] ?? layout[0];
            const wide = span === "lg:col-span-12";
            const index = String(i + 1).padStart(2, "0");

            return (
              <Reveal key={card.shot} delay={i * 55} className={span}>
                <article
                  className={`group relative flex h-full overflow-hidden rounded-[1.75rem] bg-[#08080a] ring-1 ring-white/[0.07] transition duration-500 hover:ring-white/[0.16] ${
                    wide ? "flex-col lg:flex-row lg:items-end" : "flex-col"
                  }`}
                >
                  <div
                    className="pointer-events-none absolute inset-x-0 top-0 h-[420px] opacity-70 transition-opacity duration-700 group-hover:opacity-100"
                    style={{
                      background: `radial-gradient(ellipse 70% 100% at 50% 0%, rgba(${accent}, 0.22) 0%, rgba(${accent}, 0) 70%)`,
                    }}
                  />
                  <div
                    className="pointer-events-none absolute left-10 top-0 h-px w-48 opacity-60"
                    style={{
                      background: `linear-gradient(90deg, transparent, rgba(${accent}, 0.9), transparent)`,
                    }}
                  />

                  <div
                    className={`relative p-8 sm:p-10 ${wide ? "lg:flex-1 lg:pb-14" : ""}`}
                  >
                    <div className="flex items-center gap-3">
                      <span
                        className="font-black-tight text-[13px]"
                        style={{ color: `rgb(${accent})` }}
                      >
                        {index}
                      </span>
                      <span className="text-[11px] font-semibold uppercase tracking-[0.22em] text-white/45">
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
                        className="rounded-t-[1.5rem] transition-transform duration-700 ease-out group-hover:-translate-y-2"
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
              <div className="h-full rounded-[1.75rem] bg-[#08080a] p-8 ring-1 ring-white/[0.07] transition duration-500 hover:ring-white/[0.14]">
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
