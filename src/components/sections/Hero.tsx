import Lines from "../ui/Lines";
import Shot from "../ui/Shot";
import { APP_STORE_URL } from "@/lib/site";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries/en";

/** Der Hero trägt die Seite allein: eine große Behauptung, zwei Knöpfe —
 *  und direkt darunter das Produkt als Fächer aus drei Geräten, der unten
 *  aus dem Bild läuft. Kein zweiter Produktblock mehr, keine Fläche,
 *  keine Farbe. Der Schnitt unten macht die Spannung. */
export default function Hero({
  dict,
  locale,
}: {
  dict: Dictionary;
  locale: Locale;
}) {
  const shots = dict.features.cards.slice(0, 3);

  return (
    <section className="relative overflow-hidden border-b border-line">
      <div className="mx-auto max-w-[1100px] px-5 pt-16 text-center sm:px-10 sm:pt-28">
        <p className="text-[11px] font-semibold uppercase tracking-[0.28em] text-muted-2">
          {dict.showcase.eyebrow}
        </p>

        <h1 className="font-black-tight mx-auto mt-7 max-w-[12ch] text-balance text-[3.25rem] sm:mt-9 sm:text-[6rem] lg:text-[8rem]">
          <Lines text={dict.hero.headline} />
        </h1>

        <p className="mx-auto mt-7 max-w-md text-pretty text-[16px] leading-relaxed text-muted sm:text-[18px]">
          {dict.hero.body}
        </p>

        <div className="mt-8 flex items-center justify-center gap-2">
          <a
            href={APP_STORE_URL}
            className="rounded-[11px] bg-foreground px-3 py-2.5 text-[12px] font-semibold leading-[15px] text-white transition hover:bg-[#262626]"
          >
            {dict.hero.primary}
          </a>
          <a
            href="#features"
            className="rounded-[11px] bg-[#ededed] px-3 py-2.5 text-[12px] font-semibold leading-[15px] text-foreground transition hover:bg-[#e2e2e2]"
          >
            {dict.hero.secondary}
          </a>
        </div>
      </div>

      {/* Der Fächer. Die feste Höhe schneidet die Geräte unten ab — sie
          laufen aus dem Bild heraus, statt brav in einem Kasten zu stehen. */}
      <div className="mt-14 h-[330px] overflow-hidden sm:mt-20 sm:h-[400px] lg:h-[460px]">
        <div className="mx-auto flex max-w-[980px] items-start justify-center px-5">
          <div className="hidden w-[30%] max-w-[250px] -rotate-[7deg] translate-y-12 sm:block">
            <Shot
              locale={locale}
              name={shots[0].shot}
              alt={shots[0].alt}
              sizes="250px"
              className="rounded-[2.25rem] shadow-[0_30px_80px_-34px_rgba(0,0,0,0.45)]"
            />
          </div>

          <div className="z-10 -mx-[5%] w-[62%] max-w-[300px] sm:w-[34%]">
            <Shot
              locale={locale}
              name={shots[1].shot}
              alt={shots[1].alt}
              priority
              sizes="(max-width: 640px) 62vw, 300px"
              className="rounded-[2.5rem] shadow-[0_40px_100px_-38px_rgba(0,0,0,0.5)]"
            />
          </div>

          <div className="hidden w-[30%] max-w-[250px] translate-y-12 rotate-[7deg] sm:block">
            <Shot
              locale={locale}
              name={shots[2].shot}
              alt={shots[2].alt}
              sizes="250px"
              className="rounded-[2.25rem] shadow-[0_30px_80px_-34px_rgba(0,0,0,0.45)]"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
