import type { Metadata } from "next";
import { notFound } from "next/navigation";
import LegalPage from "@/components/LegalPage";
import { getDictionary } from "@/i18n/getDictionary";
import { getLegalDoc } from "@/content/legal";
import { absoluteUrl, isPrefixedLocale, languageAlternates } from "@/i18n/config";

const PATH = "/legal/privacy";

type Params = { params: Promise<{ lang: string }> };

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { lang } = await params;
  if (!isPrefixedLocale(lang)) return {};
  const dict = await getDictionary(lang);
  return {
    title: dict.meta.privacy.title,
    description: dict.meta.privacy.description,
    alternates: {
      canonical: absoluteUrl(lang, PATH),
      languages: languageAlternates(PATH),
    },
  };
}

export default async function Page({ params }: Params) {
  const { lang } = await params;
  if (!isPrefixedLocale(lang)) notFound();
  const dict = await getDictionary(lang);
  const doc = await getLegalDoc("privacy", lang);
  return (
    <LegalPage
      locale={lang}
      dict={dict}
      path={PATH}
      title={dict.legal.privacyTitle}
      doc={doc}
    />
  );
}
