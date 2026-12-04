import Reveal from "../Reveal";
import type { Dictionary } from "@/i18n/dictionaries/en";

/** Die Zahlen-Tabelle: Bezeichnung links, Wert rechts, dazwischen eine
 *  Haarlinie. Bei adamperlis.com steht sie unten rechts und trägt die ganze
 *  Seite — hier macht sie dasselbe. */
export default function Numbers({ dict }: { dict: Dictionary }) {
  return (
    <section className="border-b border-line px-5 py-20 sm:px-10 sm:py-28">
      <div className="mx-auto grid max-w-[1400px] gap-10 lg:grid-cols-12">
        <p className="text-[11px] font-semibold uppercase tracking-[0.28em] text-muted-2 lg:col-span-4">
          {dict.numbers.eyebrow}
        </p>

        <dl className="lg:col-span-8 lg:col-start-5">
          {dict.numbers.rows.map((row, i) => (
            <Reveal key={row.label} delay={i * 55}>
              <div className="flex items-baseline justify-between gap-6 border-t border-line py-5">
                <dt className="text-[15px] text-muted">{row.label}</dt>
                <dd className="font-black-tight text-[1.5rem] sm:text-[2rem]">
                  {row.value}
                </dd>
              </div>
            </Reveal>
          ))}
        </dl>
      </div>
    </section>
  );
}
