import type { Locale } from "@/i18n/config";

/**
 * Das gemeinsame Grundgerüst beider Root-Layouts: einmal für Englisch ohne
 * Präfix, einmal für /de, /fr und /it. So steht <html lang> nur an einer
 * Stelle im Code.
 */
export default function Document({
  lang,
  children,
}: {
  lang: Locale;
  children: React.ReactNode;
}) {
  return (
    <html lang={lang} className="h-full antialiased">
      {/* eslint-disable-next-line @next/next/no-head-element --
          Beide Root-Layouts brauchen ein echtes <head>; next/head gilt nur
          für den Pages Router. */}
      <head>
        {/* Muss ein echtes <script> im ausgelieferten HTML sein: Cookiebot
            kann mit data-blockingmode="auto" nur blockieren, was es vor der
            Ausführung sieht. next/script würde es hinter die Hydration
            schieben. */}
        {/* eslint-disable-next-line @next/next/no-sync-scripts --
            Absichtlich synchron: nur so sieht Cookiebot die Tracker vor
            ihrer Ausführung und kann sie blockieren. */}
        <script
          id="Cookiebot"
          src="https://consent.cookiebot.com/uc.js"
          data-cbid="5f59ab40-cf64-4a5c-a805-508f3562411d"
          data-blockingmode="auto"
          type="text/javascript"
        />
      </head>
      <body className="min-h-full flex flex-col bg-bg text-foreground">
        {children}
      </body>
    </html>
  );
}
