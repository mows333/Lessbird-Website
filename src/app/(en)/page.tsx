import type { Metadata } from "next";
import HomePage from "@/components/HomePage";
import { getDictionary } from "@/i18n/getDictionary";
import { absoluteUrl, languageAlternates } from "@/i18n/config";

export async function generateMetadata(): Promise<Metadata> {
  const dict = await getDictionary("en");
  return {
    title: dict.meta.home.title,
    description: dict.meta.home.description,
    alternates: {
      canonical: absoluteUrl("en", "/"),
      languages: languageAlternates("/"),
    },
  };
}

export default async function Page() {
  const dict = await getDictionary("en");
  return <HomePage locale="en" dict={dict} />;
}
