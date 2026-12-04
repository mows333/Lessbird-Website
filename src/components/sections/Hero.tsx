import Image from "next/image";
import Lines from "../ui/Lines";
import LanguageSwitcher from "../LanguageSwitcher";
import { APP_STORE_URL } from "@/lib/site";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries/en";

/**
 * Höhe bewusst in `svh` statt der früheren `120vh`: die alte Fassung ließ auf
 * dem Handy zwei leere schwarze Bildschirme unter dem Bild stehen. Die Optik
 * bleibt dieselbe, nur der Block endet dort, wo er aufhört.
 */
export default function Hero({
  dict,
  locale,
}: {
  dict: Dictionary;
  locale: Locale;
}) {
  return (
    <section className="bg-bg p-2 sm:p-3">
      <div className="relative mx-auto flex h-[92svh] min-h-[600px] w-full max-w-[1600px] flex-col overflow-hidden rounded-[1.75rem] bg-bg sm:h-[108vh] sm:min-h-[760px] sm:rounded-[2rem]">
        <div className="bg-radial-glow pointer-events-none absolute inset-0" />
        <div className="bg-grain pointer-events-none absolute inset-0" />

        <div className="relative z-20 flex items-center justify-between px-5 pt-5 sm:px-10 sm:pt-7">
          <span className="font-black-tight text-lg tracking-[-0.03em]">
            Molt
          </span>

          <div className="flex items-center gap-1">
            <LanguageSwitcher
              locale={locale}
              path="/"
              label={dict.nav.language}
            />
            <a
              href={APP_STORE_URL}
              className="inline-flex min-h-[44px] items-center rounded-[11px] bg-white px-3.5 text-[12px] font-semibold leading-[15px] text-black transition hover:bg-white/90"
            >
              {dict.nav.download}
            </a>
          </div>
        </div>

        <div className="relative z-10 px-5 pt-8 text-center sm:px-6 sm:pt-14">
          <h1 className="font-black-tight text-balance text-[2.5rem] uppercase sm:text-[3.25rem] md:text-[60px] md:leading-[102.9%] md:tracking-[-0.06em]">
            <Lines text={dict.hero.headline} />
          </h1>

          <p className="mx-auto mt-5 max-w-md text-pretty text-[15px] leading-relaxed text-muted sm:text-[16px]">
            {dict.hero.body}
          </p>

          <div className="mt-7 flex items-center justify-center gap-2">
            <a
              href={APP_STORE_URL}
              className="inline-flex min-h-[44px] items-center rounded-[11px] bg-white px-4 text-[12px] font-semibold leading-[15px] text-black transition hover:bg-white/90"
            >
              {dict.hero.primary}
            </a>
            <a
              href="#features"
              className="inline-flex min-h-[44px] items-center rounded-[11px] bg-[#2b2b2b] px-4 text-[12px] font-semibold leading-[15px] text-white transition hover:bg-[#3a3a3a]"
            >
              {dict.hero.secondary}
            </a>
          </div>
        </div>

        <Image
          src="/Hero-Hand.png"
          alt={dict.hero.imageAlt}
          width={1260}
          height={811}
          priority
          sizes="(max-width: 1024px) 120vw, 1260px"
          className="absolute bottom-0 left-1/2 h-[52%] w-auto max-w-none -translate-x-1/2 object-contain object-bottom sm:h-[64%] lg:h-[72%]"
        />
      </div>
    </section>
  );
}
