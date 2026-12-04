import type { Dictionary } from "@/i18n/dictionaries/en";

/** Ein durchlaufendes Band direkt unter dem Hero. Es ersetzt die statische
 *  Meta-Zeile: dieselben Worte, aber in Bewegung. Zweimal dieselbe Liste,
 *  damit der Umlauf bei -50 % nahtlos wieder vorn beginnt. */
export default function Marquee({ dict }: { dict: Dictionary }) {
  const items = [...dict.hero.meta, ...dict.numbers.rows.map((r) => r.label)];
  const track = [...items, ...items];

  return (
    <div className="overflow-hidden border-b border-line py-4">
      <div className="animate-marquee flex w-max items-center gap-10 whitespace-nowrap pr-10">
        {track.map((item, i) => (
          <span
            key={`${item}-${i}`}
            className="flex items-center gap-10 text-[11px] font-semibold uppercase tracking-[0.22em] text-muted-2"
          >
            {item}
            <span aria-hidden className="text-muted-2">
              ·
            </span>
          </span>
        ))}
      </div>
    </div>
  );
}
