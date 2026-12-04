import type { Metadata } from "next";
import "../globals.css";
import Document from "@/components/Document";
import { isPrefixedLocale, prefixedLocales, SITE_URL } from "@/i18n/config";
import { notFound } from "next/navigation";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
};

/** Englisch fehlt hier bewusst: es lebt ohne Präfix im (en)-Layout. */
export function generateStaticParams() {
  return prefixedLocales.map((lang) => ({ lang }));
}

/** Static Export verträgt kein `dynamicParams: true`. */
export const dynamicParams = false;

export default async function LocalisedRootLayout({
  children,
  params,
}: Readonly<{
  children: React.ReactNode;
  params: Promise<{ lang: string }>;
}>) {
  const { lang } = await params;
  if (!isPrefixedLocale(lang)) notFound();

  return <Document lang={lang}>{children}</Document>;
}
