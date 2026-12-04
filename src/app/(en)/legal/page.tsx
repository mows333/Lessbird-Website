import type { Metadata } from "next";
import LegalPage from "@/components/LegalPage";
import { getDictionary } from "@/i18n/getDictionary";
import { getLegalDoc } from "@/content/legal";
import { absoluteUrl, languageAlternates } from "@/i18n/config";

const PATH = "/legal";

export async function generateMetadata(): Promise<Metadata> {
  const dict = await getDictionary("en");
  return {
    title: dict.meta.imprint.title,
    description: dict.meta.imprint.description,
    alternates: {
      canonical: absoluteUrl("en", PATH),
      languages: languageAlternates(PATH),
    },
  };
}

export default async function Page() {
  const dict = await getDictionary("en");
  const doc = await getLegalDoc("imprint", "en");
  return (
    <LegalPage
      locale="en"
      dict={dict}
      path={PATH}
      title={dict.legal.imprintTitle}
      doc={doc}
    />
  );
}
