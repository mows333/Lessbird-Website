import Link from "next/link";
import LanguageSwitcher from "./LanguageSwitcher";
import MoltLogo from "./ui/MoltLogo";
import { href, type Locale } from "@/i18n/config";
import { APP_STORE_URL } from "@/lib/site";
import type { Dictionary } from "@/i18n/dictionaries/en";

/** Schmale Kopfzeile ohne Trennlinie: die Marke links, zwei Anker in der
 *  Mitte, Sprache und der schwarze Knopf rechts. Der Hero bringt seine
 *  eigene Linie mit, eine zweite darüber wäre eine Linie zu viel. */
export default function Header({
  locale,
  dict,
  path,
}: {
  locale: Locale;
  dict: Dictionary;
  path: string;
}) {
  const home = href(locale, "/");
  const onHome = path === "/";

  return (
    <header>
      <div className="mx-auto flex max-w-[1400px] items-center justify-between gap-6 px-5 py-4 sm:px-10">
        <Link href={home} aria-label="Molt" className="shrink-0">
          <MoltLogo className="h-[22px] w-auto" />
        </Link>

        {onHome && (
          <nav className="hidden items-center gap-7 sm:flex">
            <a
              href="#features"
              className="text-[13px] text-muted transition hover:text-foreground"
            >
              {dict.nav.features}
            </a>
            <a
              href="#trust"
              className="text-[13px] text-muted transition hover:text-foreground"
            >
              {dict.nav.security}
            </a>
            <Link
              href={href(locale, "/support")}
              className="text-[13px] text-muted transition hover:text-foreground"
            >
              {dict.nav.support}
            </Link>
          </nav>
        )}

        <div className="flex items-center gap-1">
          <LanguageSwitcher
            locale={locale}
            path={path}
            label={dict.nav.language}
          />
          <a
            href={APP_STORE_URL}
            className="rounded-[11px] bg-foreground px-3 py-2.5 text-[12px] font-semibold leading-[15px] text-white transition hover:bg-[#262626]"
          >
            {dict.nav.download}
          </a>
        </div>
      </div>
    </header>
  );
}
