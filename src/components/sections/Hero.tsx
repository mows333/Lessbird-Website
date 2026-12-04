import Lines from "../ui/Lines";
import { APP_STORE_URL } from "@/lib/site";
import type { Dictionary } from "@/i18n/dictionaries/en";

/** Nur Schrift. Kein Bild, kein Kasten, keine Fläche — das Produkt kommt
 *  danach, im eigenen Block. So machen es alle vier Vorbilder. */
export default function Hero({ dict }: { dict: Dictionary }) {
  return (
    <section className="border-b border-line">
      <div className="mx-auto max-w-[1400px] px-5 pb-10 pt-16 sm:px-10 sm:pb-16 sm:pt-28">
        <h1 className="font-black-tight max-w-[14ch] text-balance text-[3rem] sm:text-[5.5rem] lg:text-[7.5rem]">
          <Lines text={dict.hero.headline} />
        </h1>

        <div className="mt-10 flex flex-col gap-8 sm:mt-14 sm:flex-row sm:items-end sm:justify-between">
          <p className="max-w-sm text-pretty text-[16px] leading-relaxed text-muted sm:text-[17px]">
            {dict.hero.body}
          </p>

          <div className="flex shrink-0 items-center gap-2">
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
      </div>

      {/* Die kleine Meta-Zeile unter dem Hero — bei midu.design der Ort,
          an dem Studio, Uhrzeit und „scroll to explore" stehen. */}
      <div className="mx-auto flex max-w-[1400px] flex-col gap-2 border-t border-line px-5 py-4 text-[11px] font-semibold uppercase tracking-[0.18em] text-muted-2 sm:flex-row sm:items-center sm:justify-between sm:px-10">
        {dict.hero.meta.map((item) => (
          <span key={item}>{item}</span>
        ))}
      </div>
    </section>
  );
}
