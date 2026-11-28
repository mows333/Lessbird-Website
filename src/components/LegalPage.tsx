import Link from "next/link";
import Footer from "./Footer";

type Props = {
  title: string;
  updated: string;
  children: React.ReactNode;
};

/** Gemeinsames Gerüst für Impressum, Datenschutz, AGB und Support. */
export default function LegalPage({ title, updated, children }: Props) {
  return (
    <>
      <main className="flex-1 bg-bg">
        <div className="relative overflow-hidden px-6 pb-10 pt-10 sm:px-8 sm:pt-14">
          <div className="bg-radial-glow pointer-events-none absolute inset-0 opacity-60" />
          <div className="relative mx-auto max-w-3xl">
            <Link
              href="/"
              className="text-[13px] font-semibold text-muted transition hover:text-foreground"
            >
              ← Molt
            </Link>
            <h1 className="font-black-tight mt-6 text-[2rem] uppercase sm:text-[2.75rem] md:tracking-[-0.05em]">
              {title}
            </h1>
            <p className="mt-3 text-[13px] text-muted-2">Stand: {updated}</p>
          </div>
        </div>

        <div className="mx-auto max-w-3xl px-6 pb-24 sm:px-8">
          <div className="legal-prose space-y-7 text-[15px] leading-relaxed text-muted">
            {children}
          </div>

          <nav className="mt-16 flex flex-wrap gap-x-5 gap-y-2 border-t border-surface-border pt-6 text-[13px]">
            <Link href="/legal" className="text-muted transition hover:text-foreground">
              Impressum
            </Link>
            <Link href="/legal/privacy" className="text-muted transition hover:text-foreground">
              Datenschutz
            </Link>
            <Link href="/legal/terms" className="text-muted transition hover:text-foreground">
              Nutzungsbedingungen
            </Link>
            <Link href="/support" className="text-muted transition hover:text-foreground">
              Support
            </Link>
          </nav>
        </div>
      </main>
      <Footer />
    </>
  );
}

/** Abschnitt mit Überschrift — hält die Rechtstexte lesbar gegliedert. */
export function Section({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section className="space-y-3">
      <h2 className="font-black-tight text-[1.1rem] text-foreground">{title}</h2>
      {children}
    </section>
  );
}
