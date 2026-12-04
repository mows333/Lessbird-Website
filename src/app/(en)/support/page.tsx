import type { Metadata } from "next";
import LegalPage from "@/components/LegalPage";
import { getDictionary } from "@/i18n/getDictionary";
import { getLegalDoc } from "@/content/legal";
import { absoluteUrl, languageAlternates } from "@/i18n/config";

const PATH = "/support";

export async function generateMetadata(): Promise<Metadata> {
  const dict = await getDictionary("en");
  return {
    title: dict.meta.support.title,
    description: dict.meta.support.description,
    alternates: {
      canonical: absoluteUrl("en", PATH),
      languages: languageAlternates(PATH),
    },
  };
}

export default async function Page() {
  const dict = await getDictionary("en");
  const doc = await getLegalDoc("support", "en");
  return (
    <LegalPage
      locale="en"
      dict={dict}
      path={PATH}
      title={dict.legal.supportTitle}
      doc={doc}
    />
  );
}
