import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Molt — Track where your money flies",
  description:
    "Molt is your intelligent companion in the subscription jungle. Scan a receipt and it reads itself, track every subscription, and see your monthly fixed costs at a glance.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full antialiased">
      <head>
        {/* Must be a real <script> in the served HTML: Cookiebot's
            data-blockingmode="auto" can only block trackers it sees before
            they execute. next/script defers it past hydration. */}
        {/* Kept as a real <script> so data-blockingmode="auto" runs during
            parse and can block trackers before they execute; next/script
            defers it past hydration. Cookiebot injects a sibling script into
            <head>, which React's dev-only hydration check flags — production
            builds are clean. */}
        <script
          id="Cookiebot"
          src="https://consent.cookiebot.com/uc.js"
          data-cbid="5f59ab40-cf64-4a5c-a805-508f3562411d"
          data-blockingmode="auto"
          type="text/javascript"
        />
        <link rel="preconnect" href="https://api.fontshare.com" />
        <link rel="preconnect" href="https://cdn.fontshare.com" />
        <link
          href="https://api.fontshare.com/v2/css?f[]=satoshi@900,700,500,400&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="min-h-full flex flex-col bg-bg text-foreground">
        {children}
      </body>
    </html>
  );
}
