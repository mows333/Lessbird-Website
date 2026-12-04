import Header from "./Header";
import Footer from "./Footer";
import Hero from "./sections/Hero";
import Marquee from "./sections/Marquee";
import Numbers from "./sections/Numbers";
import Features from "./sections/Features";
import Pricing from "./sections/Pricing";
import FinalCTA from "./sections/FinalCTA";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries/en";

/** Weniger Abschnitte, dafür stärkere: der Hero zeigt das Produkt bereits
 *  selbst, danach nur noch Zahlen, Einzelheiten, Preis, Schluss. */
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
        <Numbers dict={dict} />
        <Features dict={dict} locale={locale} />
        <Pricing dict={dict} />
        <FinalCTA dict={dict} />
      </main>
      <Footer locale={locale} dict={dict} path="/" />
    </>
  );
}
