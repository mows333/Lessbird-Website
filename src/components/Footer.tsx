import Link from "next/link";
import CookieSettingsButton from "./CookieSettingsButton";
import { href, locales, type Locale } from "@/i18n/config";
import { APP_STORE_URL, CONTACT_EMAIL } from "@/lib/site";
import type { Dictionary } from "@/i18n/dictionaries/en";

const localeNames: Record<Locale, string> = {
  en: "English",
  de: "Deutsch",
  fr: "Français",
  it: "Italiano",
};

type Props = {
  locale: Locale;
  dict: Dictionary;
  /** Sprachloser Pfad — die Sprachlinks bleiben dann auf derselben Seite. */
  path: string;
};

export default function Footer({ locale, dict, path }: Props) {
  const home = href(locale, "/");

  const columns = [
    {
      title: dict.footer.product,
      links: [
        { label: dict.nav.features, href: `${home}#features` },
        { label: dict.nav.pricing, href: `${home}#pricing` },
        { label: dict.nav.download, href: APP_STORE_URL },
      ],
    },
    {
      title: dict.footer.legalCol,
      links: [
        { label: dict.footer.imprint, href: href(locale, "/legal") },
        { label: dict.footer.privacy, href: href(locale, "/legal/privacy") },
        { label: dict.footer.terms, href: href(locale, "/legal/terms") },
      ],
    },
    {
      title: dict.footer.supportCol,
      links: [
        { label: dict.footer.support, href: href(locale, "/support") },
        { label: CONTACT_EMAIL, href: `mailto:${CONTACT_EMAIL}` },
      ],
    },
  ];

  return (
    <footer className="border-t border-line bg-bg">
      <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-16">
        <div className="flex flex-col gap-10 sm:flex-row sm:justify-between sm:gap-12">
          <div className="max-w-xs">
            <span className="font-black-tight text-[19px]">Molt</span>
            <p className="mt-3 text-[15px] leading-relaxed text-muted">
              {dict.footer.tagline}
            </p>
          </div>

          <div className="grid grid-cols-2 gap-x-8 gap-y-10 sm:grid-cols-3 sm:gap-x-12">
            {columns.map((col) => (
              <div key={col.title}>
                <p className="eyebrow">{col.title}</p>
                <ul className="mt-4 flex flex-col">
                  {col.links.map((link) => (
                    <li key={link.label}>
                      {/^(https?:|mailto:)/.test(link.href) ? (
                        <a
                          href={link.href}
                          className="flex min-h-[40px] items-center text-[15px] break-words text-muted transition hover:text-foreground"
                        >
                          {link.label}
                        </a>
                      ) : (
                        <Link
                          href={link.href}
                          className="flex min-h-[40px] items-center text-[15px] text-muted transition hover:text-foreground"
                        >
                          {link.label}
                        </Link>
                      )}
                    </li>
                  ))}
                  {col.title === dict.footer.legalCol && (
                    <li>
                      <CookieSettingsButton
                        label={dict.footer.cookieSettings}
                      />
                    </li>
                  )}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-12 border-t border-line pt-8">
          <p className="eyebrow">{dict.nav.language}</p>
          <ul className="mt-3 flex flex-wrap gap-x-5 gap-y-1">
            {locales.map((l) => (
              <li key={l}>
                <Link
                  href={href(l, path)}
                  hrefLang={l}
                  aria-current={l === locale ? "true" : undefined}
                  className={`flex min-h-[40px] items-center text-[15px] transition hover:text-foreground ${
                    l === locale ? "font-semibold text-foreground" : "text-muted"
                  }`}
                >
                  {localeNames[l]}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-8 flex flex-col gap-1.5 border-t border-line pt-8 text-[13px] text-muted-2 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} {dict.footer.rights}
          </p>
          <p>{dict.footer.location}</p>
        </div>
      </div>
    </footer>
  );
}
