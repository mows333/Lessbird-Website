import Reveal from "../Reveal";
import Lines from "../ui/Lines";
import Shot from "../ui/Shot";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries/en";

/** Keine Kacheln mehr, sondern redaktionelle Zeilen: Haarlinie, große
 *  Ziffer, Text — und das Bild wechselt die Seite. Der Rhythmus entsteht
 *  durch den Wechsel, nicht durch Farbe. */
export default function Features({
  dict,
  locale,
}: {
  dict: Dictionary;
  locale: Locale;
}) {
  return (
    <section id="features" className="border-b border-line">
      <div className="mx-auto max-w-[1400px] px-5 pt-20 sm:px-10 sm:pt-28">
        <Reveal>
          <p className="text-[11px] font-semibold uppercase tracking-[0.28em] text-muted-2">
            {dict.features.eyebrow}
          </p>
          <h2 className="font-black-tight mt-5 max-w-[16ch] text-balance text-[2.25rem] sm:text-[4rem]">
            <Lines text={dict.features.title} />
          </h2>
        </Reveal>
      </div>

      <div className="mx-auto mt-16 max-w-[1400px] px-5 sm:mt-24 sm:px-10">
        {dict.features.cards.map((card, i) => (
          <Reveal key={card.shot}>
            <article
              className={`grid items-center gap-10 border-t border-line py-14 sm:py-20 lg:grid-cols-12 lg:gap-16 ${
                i % 2 === 1 ? "lg:[&>*:first-child]:order-2" : ""
              }`}
            >
              <div className="lg:col-span-6">
                <div className="flex items-baseline gap-4">
                  <span className="font-black-tight text-[2.5rem] text-muted-2 sm:text-[3.5rem]">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span className="text-[11px] font-semibold uppercase tracking-[0.22em] text-muted-2">
                    {card.label}
                  </span>
                </div>

                <h3 className="font-black-tight mt-5 max-w-[18ch] text-balance text-[1.75rem] sm:text-[2.5rem]">
                  {card.title}
                </h3>
                <p className="mt-5 max-w-sm text-pretty text-[16px] leading-relaxed text-muted">
                  {card.blurb}
                </p>
              </div>

              <div className="lg:col-span-5 lg:col-start-8">
                <div className="mx-auto h-[300px] w-full max-w-[260px] overflow-hidden sm:h-[360px] sm:max-w-[300px]">
                  <Shot
                    locale={locale}
                    name={card.shot}
                    alt={card.alt}
                    className="rounded-t-[1.75rem] shadow-[0_24px_70px_-28px_rgba(0,0,0,0.4)]"
                  />
                </div>
              </div>
            </article>
          </Reveal>
        ))}
      </div>

      <div className="mx-auto max-w-[1400px] border-t border-line px-5 py-16 sm:px-10 sm:py-20">
        <dl className="grid gap-10 sm:grid-cols-3 sm:gap-8">
          {dict.features.traits.map((trait) => (
            <div key={trait.title}>
              <dt className="font-black-tight text-[1.1rem]">{trait.title}</dt>
              <dd className="mt-2 text-[15px] leading-relaxed text-muted">
                {trait.detail}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
