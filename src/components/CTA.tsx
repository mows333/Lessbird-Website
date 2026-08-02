const APP_STORE_URL =
  "https://apps.apple.com/de/app/lessbird/id6756632556?l=en-GB";

export default function CTA() {
  return (
    <section className="relative overflow-hidden bg-bg py-24 sm:py-32">
      <div className="bg-radial-glow absolute inset-x-0 bottom-0 h-full opacity-80" />

      <div className="relative mx-auto max-w-2xl px-6 text-center sm:px-8">
        <h2 className="font-black-tight text-balance text-3xl sm:text-5xl md:leading-[102.9%] md:tracking-[-0.06em]">
          Stop losing track
          <br />
          of your subscriptions.
        </h2>
        <p className="mt-5 text-[15px] leading-relaxed text-muted">
          Lessbird is free to start. Add every subscription you have in
          minutes and see exactly where your money flies each month.
        </p>

        <div className="mt-8 flex items-center justify-center gap-2">
          <a
            href={APP_STORE_URL}
            className="rounded-[11px] bg-white px-3 py-2.5 text-[12px] font-semibold leading-[15px] text-black transition hover:bg-white/90"
          >
            Download App
          </a>
          <a
            href="#pricing"
            className="rounded-[11px] bg-[#2b2b2b] px-3 py-2.5 text-[12px] font-semibold leading-[15px] text-white transition hover:bg-[#3a3a3a]"
          >
            See Pricing
          </a>
        </div>
      </div>
    </section>
  );
}
