import Link from "next/link";
import Footer from "./Footer";
import LanguageSwitcher from "./LanguageSwitcher";
import { href, type Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries/en";
import type { LegalDoc } from "@/content/legal/types";

type Props = {
  locale: Locale;
  dict: Dictionary;
  /** Sprachloser Pfad dieser Seite, z. B. "/legal/privacy". */
  path: string;
  title: string;
  doc: LegalDoc;
};

/** Gemeinsames Gerüst für Impressum, Datenschutz, AGB und Support. */
export default function LegalPage({ locale, dict, path, title, doc }: Props) {
  // Deutsch ist die maßgebliche Fassung — die anderen Sprachen sagen das und
  // verlinken dorthin.
  const isAuthoritative = locale === "de";

  const crossLinks = [
    { label: dict.footer.imprint, path: "/legal" },
    { label: dict.footer.privacy, path: "/legal/privacy" },
    { label: dict.footer.terms, path: "/legal/terms" },
    { label: dict.legal.supportTitle, path: "/support" },
  ];

  return (
    <>
      <main className="flex-1 bg-bg">
        <div className="relative overflow-hidden px-5 pb-10 pt-5 sm:px-8 sm:pt-7">
          <div className="bg-radial-glow pointer-events-none absolute inset-0 opacity-60" />

          <div className="relative mx-auto flex max-w-3xl items-center justify-between">
            <Link
              href={href(locale, "/")}
              className="flex min-h-[44px] items-center text-[13px] font-semibold text-muted transition hover:text-foreground"
            >
              ← {dict.legal.back}
            </Link>
            <LanguageSwitcher
              locale={locale}
              path={path}
              label={dict.nav.language}
            />
          </div>

          <div className="relative mx-auto mt-6 max-w-3xl">
            <h1 className="font-black-tight text-balance text-[2rem] uppercase sm:text-[2.75rem] md:tracking-[-0.05em]">
              {title}
            </h1>
            <p className="mt-3 text-[13px] text-muted-2">
              {dict.legal.updated}: {doc.updated}
            </p>
          </div>
        </div>

        <div className="mx-auto max-w-3xl px-5 pb-24 sm:px-8">
          {!isAuthoritative && (
            <p className="rounded-[1.25rem] bg-[#08080a] p-5 text-[14px] leading-relaxed text-muted ring-1 ring-white/[0.07]">
              {dict.legal.authoritative}{" "}
              <Link
                href={href("de", path)}
                hrefLang="de"
                className="font-semibold text-foreground underline underline-offset-[3px]"
              >
                {dict.legal.authoritativeLink}
              </Link>
            </p>
          )}

          {doc.intro && (
            <div className="legal-prose mt-8 space-y-4 text-[15px] leading-relaxed text-muted">
              {doc.intro}
            </div>
          )}

          {/* Inhaltsverzeichnis: bei dieser Textlänge auf dem Handy der
              Unterschied zwischen lesbar und unlesbar. */}
          <nav
            aria-label={dict.legal.contents}
            className="mt-10 rounded-[1.25rem] bg-[#08080a] p-6 ring-1 ring-white/[0.07]"
          >
            <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-white/45">
              {dict.legal.contents}
            </p>
            <ol className="mt-3 flex flex-col">
              {doc.sections.map((s) => (
                <li key={s.id}>
                  <a
                    href={`#${s.id}`}
                    className="flex min-h-[40px] items-center text-pretty text-[15px] text-muted transition hover:text-foreground"
                  >
                    {s.title}
                  </a>
                </li>
              ))}
            </ol>
          </nav>

          <div className="mt-12 space-y-11">
            {doc.sections.map((s) => (
              <section key={s.id} id={s.id} className="scroll-mt-8">
                <h2 className="font-black-tight text-[1.2rem] text-foreground sm:text-[1.35rem]">
                  {s.title}
                </h2>
                <div className="legal-prose mt-4 space-y-4 text-[15px] leading-relaxed text-muted">
                  {s.body}
                </div>
              </section>
            ))}
          </div>

          <nav className="mt-16 flex flex-wrap gap-x-6 gap-y-1 border-t border-white/10 pt-6">
            {crossLinks
              .filter((l) => l.path !== path)
              .map((l) => (
                <Link
                  key={l.path}
                  href={href(locale, l.path)}
                  className="flex min-h-[40px] items-center text-[15px] text-muted transition hover:text-foreground"
                >
                  {l.label}
                </Link>
              ))}
          </nav>
        </div>
      </main>

      <Footer locale={locale} dict={dict} path={path} />
    </>
  );
}
