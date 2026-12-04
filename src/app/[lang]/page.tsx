import type { Metadata } from "next";
import { notFound } from "next/navigation";
import HomePage from "@/components/HomePage";
import { getDictionary } from "@/i18n/getDictionary";
import { absoluteUrl, isPrefixedLocale, languageAlternates } from "@/i18n/config";

type Params = { params: Promise<{ lang: string }> };

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { lang } = await params;
  if (!isPrefixedLocale(lang)) return {};
  const dict = await getDictionary(lang);
  return {
    title: dict.meta.home.title,
    description: dict.meta.home.description,
    alternates: {
      canonical: absoluteUrl(lang, "/"),
      languages: languageAlternates("/"),
    },
  };
}

export default async function Page({ params }: Params) {
  const { lang } = await params;
  if (!isPrefixedLocale(lang)) notFound();
  const dict = await getDictionary(lang);
  return <HomePage locale={lang} dict={dict} />;
}
