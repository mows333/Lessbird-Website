import Header from "./Header";
import Footer from "./Footer";
import Hero from "./sections/Hero";
import Showcase from "./sections/Showcase";
import Numbers from "./sections/Numbers";
import Features from "./sections/Features";
import Pricing from "./sections/Pricing";
import FinalCTA from "./sections/FinalCTA";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries/en";

/** Die Reihenfolge folgt den Vorbildern: erst eine Behauptung aus purer
 *  Schrift, dann das Produkt, dann die harten Zahlen, dann die Einzelheiten. */
export default function HomePage({
  locale,
  dict,
}: {
  locale: Locale;
  dict: Dictionary;
}) {
  return (
    <>
      <Header locale={locale} dict={dict} path="/" />
      <main className="flex-1">
        <Hero dict={dict} />
        <Showcase dict={dict} locale={locale} />
        <Numbers dict={dict} />
        <Features dict={dict} locale={locale} />
        <Pricing dict={dict} />
        <FinalCTA dict={dict} />
      </main>
      <Footer locale={locale} dict={dict} path="/" />
    </>
  );
}
