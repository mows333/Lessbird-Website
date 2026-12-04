import Header from "./Header";
import Footer from "./Footer";
import Hero from "./sections/Hero";
import Marquee from "./sections/Marquee";
import Alerts from "./sections/Alerts";
import Features from "./sections/Features";
import Numbers from "./sections/Numbers";
import Details from "./sections/Details";
import Trust from "./sections/Trust";
import FinalCTA from "./sections/FinalCTA";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries/en";

/** Die Reihenfolge ist ein Verkaufsgespräch: erst das Versprechen samt
 *  Produkt, dann der Grund (die Mitteilungen), dann die vier großen
 *  Funktionen, dann das Kleingedruckte, das überzeugt — und zum Schluss
 *  das Vertrauen. Preise stehen bewusst nicht auf der Seite; die stehen
 *  im App Store, wo sie hingehören. */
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
        <Hero dict={dict} locale={locale} />
        <Marquee dict={dict} />
        <Alerts dict={dict} />
        <Features dict={dict} locale={locale} />
        <Numbers dict={dict} />
        <Details dict={dict} />
        <Trust dict={dict} />
        <FinalCTA dict={dict} />
      </main>
      <Footer locale={locale} dict={dict} path="/" />
    </>
  );
}
