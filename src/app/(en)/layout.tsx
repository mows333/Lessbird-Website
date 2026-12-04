import type { Metadata } from "next";
import "../globals.css";
import Document from "@/components/Document";
import { SITE_URL } from "@/i18n/config";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
};

export default function EnglishRootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return <Document lang="en">{children}</Document>;
}
