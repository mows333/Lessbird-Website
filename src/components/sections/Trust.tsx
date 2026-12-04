import Lines from "../ui/Lines";
import Reveal from "../Reveal";
import type { Dictionary } from "@/i18n/dictionaries/en";

/** Für eine Finanz-App ist das kein Kleingedrucktes, sondern ein
 *  Kaufgrund: keine Bankverbindung, Server in Deutschland. Deshalb steht
 *  es als eigener Abschnitt und nicht in einer Fußnote. */
export default function Trust({ dict }: { dict: Dictionary }) {
  return (
    <section
      id="trust"
      className="border-b border-line px-5 py-20 sm:px-10 sm:py-28"
    >
      <div className="mx-auto grid max-w-[1400px] gap-12 lg:grid-cols-12 lg:gap-16">
        <Reveal className="lg:col-span-6">
          <p className="text-[11px] font-semibold uppercase tracking-[0.28em] text-muted-2">
            {dict.trust.eyebrow}
          </p>
          <h2 className="font-black-tight mt-5 max-w-[14ch] text-balance text-[2.25rem] sm:text-[4rem]">
            <Lines text={dict.trust.title} />
          </h2>
          <p className="mt-7 max-w-md text-pretty text-[16px] leading-relaxed text-muted sm:text-[17px]">
            {dict.trust.body}
          </p>
        </Reveal>

        <dl className="lg:col-span-5 lg:col-start-8">
          {dict.trust.points.map((point, i) => (
            <Reveal key={point.title} delay={i * 60}>
              <div className="border-t border-line py-6">
                <dt className="text-[16px] font-semibold">{point.title}</dt>
                <dd className="mt-2 text-pretty text-[15px] leading-relaxed text-muted">
                  {point.detail}
                </dd>
              </div>
            </Reveal>
          ))}
        </dl>
      </div>
    </section>
  );
}
