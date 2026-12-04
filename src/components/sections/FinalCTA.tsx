import Lines from "../ui/Lines";
import { APP_STORE_URL } from "@/lib/site";
import type { Dictionary } from "@/i18n/dictionaries/en";

/** Nur Schrift, so groß wie der Hero. Der Schluss ist eine Aussage, kein
 *  Kasten. */
export default function FinalCTA({ dict }: { dict: Dictionary }) {
  return (
    <section className="border-b border-line px-5 py-24 sm:px-10 sm:py-36">
      <div className="mx-auto max-w-[1400px]">
        <h2 className="font-black-tight max-w-[16ch] text-balance text-[2.5rem] sm:text-[5rem]">
          <Lines text={dict.cta.title} />
        </h2>

        <div className="mt-12 flex flex-col gap-8 sm:flex-row sm:items-end sm:justify-between">
          <p className="max-w-sm text-pretty text-[16px] leading-relaxed text-muted">
            {dict.cta.body}
          </p>

          <div className="flex shrink-0 items-center gap-2">
            <a
              href={APP_STORE_URL}
              className="rounded-[11px] bg-foreground px-3 py-2.5 text-[12px] font-semibold leading-[15px] text-white transition hover:bg-[#262626]"
            >
              {dict.cta.primary}
            </a>
            <a
              href="#pricing"
              className="rounded-[11px] bg-[#ededed] px-3 py-2.5 text-[12px] font-semibold leading-[15px] text-foreground transition hover:bg-[#e2e2e2]"
            >
              {dict.cta.secondary}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
