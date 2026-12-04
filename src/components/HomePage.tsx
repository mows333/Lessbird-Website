import Footer from "./Footer";
import Hero from "./sections/Hero";
import Features from "./sections/Features";
import FinalCTA from "./sections/FinalCTA";
import Pricing from "./sections/Pricing";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries/en";

/** Der gemeinsame Körper der Startseite — die Routen liefern nur Sprache
 *  und Wörterbuch, damit es die Seite nicht viermal gibt. Die Reihenfolge ist
 *  die der ursprünglichen Seite: der Abschluss steht vor den Preisen und
 *  schickt von dort nach unten. */
export default function HomePage({
  locale,
  dict,
}: {
  locale: Locale;
  dict: Dictionary;
}) {
  return (
    <>
      <main className="flex-1">
        <Hero dict={dict} locale={locale} />
        <Features dict={dict} locale={locale} />
        <FinalCTA dict={dict} />
        <Pricing dict={dict} />
      </main>
      <Footer locale={locale} dict={dict} path="/" />
    </>
  );
}
