"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { href, locales, type Locale } from "@/i18n/config";

const names: Record<Locale, string> = {
  en: "English",
  de: "Deutsch",
  fr: "Français",
  it: "Italiano",
};

type Props = {
  locale: Locale;
  /** Der sprachlose Pfad der aktuellen Seite, z. B. "/legal/privacy". */
  path: string;
  label: string;
};

export default function LanguageSwitcher({ locale, path, label }: Props) {
  const [open, setOpen] = useState(false);
  const box = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;

    const onPointer = (e: PointerEvent) => {
      if (!box.current?.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };

    document.addEventListener("pointerdown", onPointer);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onPointer);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <div ref={box} className="relative">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        aria-haspopup="menu"
        aria-label={label}
        className="inline-flex min-h-[44px] items-center gap-1.5 rounded-xl px-3 text-[14px] font-semibold text-muted transition hover:text-foreground"
      >
        <svg
          width="16"
          height="16"
          viewBox="0 0 24 24"
          fill="none"
          aria-hidden="true"
        >
          <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="1.6" />
          <path
            d="M3 12h18M12 3c2.5 2.7 2.5 15.3 0 18M12 3c-2.5 2.7-2.5 15.3 0 18"
            stroke="currentColor"
            strokeWidth="1.6"
          />
        </svg>
        <span className="uppercase">{locale}</span>
      </button>

      {open && (
        <div
          role="menu"
          className="absolute right-0 top-full z-50 mt-2 min-w-[11rem] overflow-hidden rounded-2xl bg-card-2 p-1.5 ring-1 ring-line-strong shadow-2xl shadow-black/60"
        >
          {locales.map((l) => (
            <Link
              key={l}
              role="menuitem"
              href={href(l, path)}
              hrefLang={l}
              onClick={() => setOpen(false)}
              aria-current={l === locale ? "true" : undefined}
              className={`flex min-h-[44px] items-center justify-between gap-4 rounded-xl px-3 text-[15px] transition ${
                l === locale
                  ? "bg-white/[0.07] font-semibold text-foreground"
                  : "text-muted hover:bg-white/[0.05] hover:text-foreground"
              }`}
            >
              {names[l]}
              <span className="text-[11px] uppercase tracking-wider text-muted-2">
                {l}
              </span>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
