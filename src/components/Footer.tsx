import CookieSettingsButton from "./CookieSettingsButton";

const APP_STORE_URL =
  "https://apps.apple.com/de/app/id6756632556?l=en-GB";

const columns = [
  {
    title: "Product",
    links: [
      { label: "Features", href: "#features" },
      { label: "Pricing", href: "#pricing" },
      { label: "Download", href: APP_STORE_URL },
    ],
  },
  {
    title: "Legal",
    links: [
      { label: "Impressum", href: "https://dotiy.de/legal" },
      { label: "Datenschutz", href: "https://dotiy.de/datenschutz" },
    ],
  },
  {
    title: "Support",
    links: [
      {
        label: "Help centre",
        href: "https://legal.dotiy.de/lessbird/support.html",
      },
      { label: "hello@dotiy.de", href: "mailto:hello@dotiy.de" },
    ],
  },
];

export default function Footer() {
  return (
    <footer className="relative border-t border-white/10 bg-bg py-16">
      <div className="mx-auto max-w-6xl px-6 sm:px-8">
        <div className="flex flex-col gap-12 sm:flex-row sm:justify-between">
          <div className="max-w-xs">
            <span className="font-black-tight text-lg">Molt</span>
            <p className="mt-3 text-sm leading-relaxed text-muted">
              Your intelligent companion in the subscription jungle.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-10 sm:grid-cols-3">
            {columns.map((col) => (
              <div key={col.title}>
                <p className="text-xs font-semibold uppercase tracking-[0.15em] text-white/40">
                  {col.title}
                </p>
                <ul className="mt-4 flex flex-col gap-3">
                  {col.links.map((link) => (
                    <li key={link.label}>
                      <a
                        href={link.href}
                        className="text-sm text-white/70 transition hover:text-white"
                      >
                        {link.label}
                      </a>
                    </li>
                  ))}
                  {col.title === "Legal" && (
                    <li>
                      <CookieSettingsButton />
                    </li>
                  )}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-2 border-t border-white/10 pt-8 text-xs text-white/35 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} Molt — a Dotiy product. All rights reserved.</p>
          <p>Dotiy · Düsseldorf, Germany</p>
        </div>
      </div>
    </footer>
  );
}
