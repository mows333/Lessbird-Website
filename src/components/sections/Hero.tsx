import Image from "next/image";
import Lines from "../ui/Lines";
import LanguageSwitcher from "../LanguageSwitcher";
import { APP_STORE_URL } from "@/lib/site";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries/en";

/** Weißer Grund, riesige eng gesetzte Schrift, flache Flächen. Die Hand ist
 *  ein freigestelltes PNG und steht deshalb ohne Kasten auf Weiß. */
export default function Hero({
  dict,
  locale,
}: {
  dict: Dictionary;
  locale: Locale;
}) {
  return (
    <section className="bg-bg">
      <div className="mx-auto flex max-w-[1600px] items-center justify-between px-5 py-5 sm:px-10 sm:py-6">
        <span className="font-black-tight text-lg tracking-[-0.03em]">Molt</span>

        <div className="flex items-center gap-1">
          <LanguageSwitcher locale={locale} path="/" label={dict.nav.language} />
          <a
            href={APP_STORE_URL}
            className="rounded-[11px] bg-foreground px-3 py-2.5 text-[12px] font-semibold leading-[15px] text-white transition hover:bg-[#262626]"
          >
            {dict.nav.download}
          </a>
        </div>
      </div>

      <div className="mx-auto max-w-[1100px] px-5 pt-10 text-center sm:px-6 sm:pt-20">
        <h1 className="font-black-tight text-balance text-[2.75rem] sm:text-[4.5rem] lg:text-[6rem]">
          <Lines text={dict.hero.headline} />
        </h1>

        <p className="mx-auto mt-6 max-w-lg text-pretty text-[16px] leading-relaxed text-muted sm:text-[18px]">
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

      <div className="mx-auto mt-14 max-w-[1100px] px-5 sm:mt-20">
        <Image
          src="/Hero-Hand.png"
          alt={dict.hero.imageAlt}
          width={1260}
          height={811}
          priority
          sizes="(max-width: 1100px) 100vw, 1100px"
          className="mx-auto h-auto w-full max-w-[720px]"
        />
      </div>
    </section>
  );
}
