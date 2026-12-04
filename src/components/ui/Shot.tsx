import Image from "next/image";
import { SHOT_HEIGHT, SHOT_WIDTH, shot } from "@/lib/site";

type Props = {
  locale: string;
  name: string;
  alt: string;
  priority?: boolean;
  className?: string;
  sizes?: string;
};

/** Ein echter App-Screenshot in der Sprache der Seite. Der Rahmen wird vom
 *  Aufrufer beschnitten, damit das Gerät unten aus der Karte läuft. */
export default function Shot({
  locale,
  name,
  alt,
  priority = false,
  className = "",
  sizes = "(max-width: 640px) 70vw, (max-width: 1024px) 45vw, 320px",
}: Props) {
  return (
    <div
      className={`overflow-hidden rounded-[2.25rem] bg-black ring-1 ring-black/[0.08] ${className}`}
    >
      <Image
        src={shot(locale, name)}
        alt={alt}
        width={SHOT_WIDTH}
        height={SHOT_HEIGHT}
        sizes={sizes}
        priority={priority}
        className="h-auto w-full"
      />
    </div>
  );
}
