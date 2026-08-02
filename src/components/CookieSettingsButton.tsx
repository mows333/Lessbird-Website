"use client";

declare global {
  interface Window {
    Cookiebot?: { renew: () => void };
  }
}

export default function CookieSettingsButton() {
  return (
    <button
      type="button"
      onClick={() => window.Cookiebot?.renew()}
      className="text-left text-sm text-white/70 transition hover:text-white"
    >
      Cookie settings
    </button>
  );
}
