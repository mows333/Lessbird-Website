import Lines from "../ui/Lines";
import { APP_STORE_URL } from "@/lib/site";
import type { Dictionary } from "@/i18n/dictionaries/en";

/** Ein flaches graues Band — der einzige Farbwechsel der Seite. */
export default function FinalCTA({ dict }: { dict: Dictionary }) {
  return (
    <section className="bg-bg px-3 pb-3 sm:px-5 sm:pb-5 lg:px-8">
      <div className="mx-auto max-w-[1600px] rounded-[2rem] bg-bg-elevated px-6 py-24 text-center sm:px-8 sm:py-32">
        <h2 className="font-black-tight mx-auto max-w-3xl text-balance text-[2rem] sm:text-[3.25rem]">
          <Lines text={dict.cta.title} />
        </h2>
        <p className="mx-auto mt-6 max-w-xl text-pretty text-[16px] leading-relaxed text-muted">
          {dict.cta.body}
        </p>

        <div className="mt-8 flex items-center justify-center gap-2">
          <a
            href={APP_STORE_URL}
            className="rounded-[11px] bg-foreground px-3 py-2.5 text-[12px] font-semibold leading-[15px] text-white transition hover:bg-[#262626]"
          >
            {dict.cta.primary}
          </a>
          <a
            href="#pricing"
            className="rounded-[11px] bg-white px-3 py-2.5 text-[12px] font-semibold leading-[15px] text-foreground transition hover:bg-[#f0f0f0]"
          >
            {dict.cta.secondary}
          </a>
        </div>
      </div>
    </section>
  );
}
