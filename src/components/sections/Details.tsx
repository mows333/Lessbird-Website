import Lines from "../ui/Lines";
import Reveal from "../Reveal";
import type { Dictionary } from "@/i18n/dictionaries/en";

/** Die Sachen, die niemand in eine Schlagzeile schreibt, die aber den
 *  Ausschlag geben, wenn jemand zwischen zwei Apps schwankt. Als Raster
 *  mit Haarlinien — lesbar im Überfliegen, ohne Kästen. */
export default function Details({ dict }: { dict: Dictionary }) {
  return (
    <section className="border-b border-line px-5 py-20 sm:px-10 sm:py-28">
      <div className="mx-auto max-w-[1400px]">
        <Reveal>
          <p className="text-[11px] font-semibold uppercase tracking-[0.28em] text-muted-2">
            {dict.details.eyebrow}
          </p>
          <h2 className="font-black-tight mt-5 max-w-[20ch] text-balance text-[2rem] sm:text-[3.25rem]">
            <Lines text={dict.details.title} />
          </h2>
        </Reveal>

        <dl className="mt-12 grid gap-x-12 sm:mt-16 sm:grid-cols-2 lg:grid-cols-3">
          {dict.details.items.map((item, i) => (
            <Reveal key={item.title} delay={(i % 3) * 60}>
              <div className="border-t border-line py-6">
                <dt className="text-[16px] font-semibold">{item.title}</dt>
                <dd className="mt-2 text-pretty text-[15px] leading-relaxed text-muted">
                  {item.detail}
                </dd>
              </div>
            </Reveal>
          ))}
        </dl>
      </div>
    </section>
  );
}
