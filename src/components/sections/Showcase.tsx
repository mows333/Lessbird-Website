import Lines from "../ui/Lines";
import Shot from "../ui/Shot";
import Reveal from "../Reveal";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries/en";

/** Ein großer heller Block, in dem das Produkt steht — wie der graue Kasten
 *  unter dem Hero bei mobbin. Drei Aufnahmen, die mittlere vorn. */
export default function Showcase({
  dict,
  locale,
}: {
  dict: Dictionary;
  locale: Locale;
}) {
  const shots = dict.features.cards.slice(0, 3);

  return (
    <section className="border-b border-line px-3 py-16 sm:px-5 sm:py-24 lg:px-8">
      <div className="mx-auto max-w-[1600px] overflow-hidden rounded-[2rem] bg-bg-elevated px-5 pt-14 sm:px-10 sm:pt-20">
        <Reveal className="mx-auto max-w-2xl text-center">
          <p className="text-[11px] font-semibold uppercase tracking-[0.28em] text-muted-2">
            {dict.showcase.eyebrow}
          </p>
          <h2 className="font-black-tight mt-5 text-balance text-[2rem] sm:text-[3rem]">
            <Lines text={dict.showcase.title} />
          </h2>
        </Reveal>

        <div className="mt-14 flex items-end justify-center gap-3 sm:mt-20 sm:gap-6">
          {shots.map((card, i) => (
            <Reveal
              key={card.shot}
              delay={i * 70}
              className={
                i === 1
                  ? "h-[380px] w-[48%] max-w-[320px] overflow-hidden sm:h-[460px]"
                  : "hidden h-[320px] w-[30%] max-w-[250px] overflow-hidden sm:block sm:h-[380px]"
              }
            >
              <Shot
                locale={locale}
                name={card.shot}
                alt={card.alt}
                priority={i === 1}
                sizes="(max-width: 640px) 60vw, 320px"
                className="rounded-t-[1.5rem] shadow-[0_30px_80px_-30px_rgba(0,0,0,0.45)]"
              />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
