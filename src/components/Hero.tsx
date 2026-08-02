import Image from "next/image";

const APP_STORE_URL =
  "https://apps.apple.com/de/app/lessbird/id6756632556?l=en-GB";

export default function Hero() {
  return (
    <section className="bg-bg p-2 sm:p-3">
      <div className="relative mx-auto flex h-[120vh] min-h-[760px] w-full max-w-[1600px] flex-col overflow-hidden rounded-[1.75rem] bg-bg sm:rounded-[2rem]">
        <div className="bg-radial-glow pointer-events-none absolute inset-0" />
        <div className="bg-grain pointer-events-none absolute inset-0" />

        <div className="relative flex items-center justify-between px-6 pt-6 sm:px-10 sm:pt-7">
          <span className="font-black-tight text-lg tracking-[-0.03em]">
            Lessbird
          </span>
          <a
            href={APP_STORE_URL}
            className="rounded-[11px] bg-white px-3 py-2.5 text-[12px] font-semibold leading-[15px] text-black transition hover:bg-white/90"
          >
            Download
          </a>
        </div>

        <div className="relative z-10 px-6 pt-10 text-center sm:pt-14">
          <h1 className="font-black-tight text-balance text-[2.5rem] uppercase sm:text-[3.25rem] md:text-[60px] md:leading-[102.9%] md:tracking-[-0.06em]">
            Track where your
            <br />
            money fly 💸
          </h1>

          <div className="mt-7 flex items-center justify-center gap-2">
            <a
              href={APP_STORE_URL}
              className="rounded-[11px] bg-white px-3 py-2.5 text-[12px] font-semibold leading-[15px] text-black transition hover:bg-white/90"
            >
              Download App
            </a>
            <a
              href="#features"
              className="rounded-[11px] bg-[#2b2b2b] px-3 py-2.5 text-[12px] font-semibold leading-[15px] text-white transition hover:bg-[#3a3a3a]"
            >
              See Features
            </a>
          </div>
        </div>

        <Image
          src="/Hero-Hand.png"
          alt="Hand holding a phone showing the Lessbird app logo"
          width={1260}
          height={811}
          priority
          className="absolute bottom-0 left-1/2 h-[64%] w-auto max-w-none -translate-x-1/2 object-contain object-bottom sm:h-[68%] lg:h-[72%]"
        />
      </div>
    </section>
  );
}
