"use client";

declare global {
  interface Window {
    Cookiebot?: { renew: () => void };
  }
}

export default function CookieSettingsButton({ label }: { label: string }) {
  return (
    <button
      type="button"
      onClick={() => window.Cookiebot?.renew()}
      className="flex min-h-[40px] items-center text-left text-[15px] text-muted transition hover:text-foreground"
    >
      {label}
    </button>
  );
}
