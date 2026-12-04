import Lines from "../ui/Lines";
import { APP_STORE_URL } from "@/lib/site";
import type { Dictionary } from "@/i18n/dictionaries/en";

export default function FinalCTA({ dict }: { dict: Dictionary }) {
  return (
    <section className="relative overflow-hidden bg-bg py-24 sm:py-32">
      <div className="bg-radial-glow absolute inset-x-0 bottom-0 h-full opacity-80" />

      <div className="relative mx-auto max-w-2xl px-6 text-center sm:px-8">
        <h2 className="font-black-tight text-balance text-3xl sm:text-5xl md:leading-[102.9%] md:tracking-[-0.06em]">
          <Lines text={dict.cta.title} />
        </h2>
        <p className="mt-5 text-[15px] leading-relaxed text-muted">
          {dict.cta.body}
        </p>

        <div className="mt-8 flex items-center justify-center gap-2">
          <a
            href={APP_STORE_URL}
            className="inline-flex min-h-[44px] items-center rounded-[11px] bg-white px-4 text-[12px] font-semibold leading-[15px] text-black transition hover:bg-white/90"
          >
            {dict.cta.primary}
          </a>
          <a
            href="#pricing"
            className="inline-flex min-h-[44px] items-center rounded-[11px] bg-[#2b2b2b] px-4 text-[12px] font-semibold leading-[15px] text-white transition hover:bg-[#3a3a3a]"
          >
            {dict.cta.secondary}
          </a>
        </div>
      </div>
    </section>
  );
}
