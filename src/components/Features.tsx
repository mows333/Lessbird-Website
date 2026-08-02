import Reveal from "./Reveal";
import UpcomingMockup from "./mockups/UpcomingMockup";
import TrialDialogMockup from "./mockups/TrialDialogMockup";
import SpacesMockup from "./mockups/SpacesMockup";
import AnalyticsMockup from "./mockups/AnalyticsMockup";

type Card = {
  index: string;
  label: string;
  title: string;
  blurb: string;
  span: string;
  accent: string;
  visual: React.ReactNode;
};

const cards: Card[] = [
  {
    index: "01",
    label: "Overview",
    title: "Every subscription, one dashboard.",
    blurb: "Your monthly total, live against your own limit.",
    span: "lg:col-span-7",
    accent: "63, 66, 255",
    visual: <UpcomingMockup />,
  },
  {
    index: "02",
    label: "Reminders",
    title: "Never miss a renewal.",
    blurb: "Alerts land before a trial turns into a charge.",
    span: "lg:col-span-5",
    accent: "236, 72, 153",
    visual: <TrialDialogMockup />,
  },
  {
    index: "03",
    label: "Spaces",
    title: "Private, Work, Family.",
    blurb: "Group subscriptions and cap each space separately.",
    span: "lg:col-span-5",
    accent: "52, 224, 138",
    visual: <SpacesMockup />,
  },
  {
    index: "04",
    label: "Lessbird Pro",
    title: "Analytics, projections, export.",
    blurb: "Weekly and yearly plans folded into one monthly number.",
    span: "lg:col-span-7",
    accent: "124, 107, 255",
    visual: <AnalyticsMockup />,
  },
];

const traits = [
  { title: "No bank connection", detail: "Every entry stays manual and yours." },
  {
    title: "Logos fill themselves in",
    detail: "Services are recognised as you type.",
  },
  { title: "Synced everywhere", detail: "Sign in with Apple, on all devices." },
];

export default function Features() {
  return (
    <section
      id="features"
      className="relative bg-bg px-3 py-24 sm:px-5 sm:py-32 lg:px-8"
    >
      <div className="mx-auto max-w-[1600px]">
        <Reveal className="max-w-3xl">
          <p className="text-[11px] font-semibold uppercase tracking-[0.28em] text-white/40">
            Features
          </p>
          <h2 className="font-black-tight mt-5 text-balance text-4xl uppercase sm:text-5xl lg:text-6xl">
            Built for the
            <br />
            subscription jungle.
          </h2>
        </Reveal>

        <div className="mt-16 grid gap-3 sm:mt-20 lg:grid-cols-12">
          {cards.map((card, i) => (
            <Reveal key={card.index} delay={i * 90} className={card.span}>
              <article className="group relative flex h-full flex-col overflow-hidden rounded-[1.75rem] bg-[#08080a] ring-1 ring-white/[0.07] transition duration-500 hover:ring-white/[0.16]">
                <div
                  className="pointer-events-none absolute inset-x-0 top-0 h-[420px] opacity-70 transition-opacity duration-700 group-hover:opacity-100"
                  style={{
                    background: `radial-gradient(ellipse 70% 100% at 50% 0%, rgba(${card.accent}, 0.22) 0%, rgba(${card.accent}, 0) 70%)`,
                  }}
                />
                <div
                  className="pointer-events-none absolute left-10 top-0 h-px w-48 opacity-60"
                  style={{
                    background: `linear-gradient(90deg, transparent, rgba(${card.accent}, 0.9), transparent)`,
                  }}
                />

                <div className="relative p-8 sm:p-10">
                  <div className="flex items-center gap-3">
                    <span
                      className="font-black-tight text-[13px]"
                      style={{ color: `rgb(${card.accent})` }}
                    >
                      {card.index}
                    </span>
                    <span className="text-[11px] font-semibold uppercase tracking-[0.22em] text-white/45">
                      {card.label}
                    </span>
                  </div>

                  <h3 className="font-black-tight mt-5 max-w-md text-balance text-2xl sm:text-[2rem]">
                    {card.title}
                  </h3>
                  <p className="mt-3 max-w-sm text-sm leading-relaxed text-muted">
                    {card.blurb}
                  </p>
                </div>

                <div className="relative mt-auto flex justify-center px-8 pb-12 pt-6 sm:px-10 sm:pb-14">
                  <div className="w-full max-w-[400px] transition-transform duration-700 ease-out group-hover:-translate-y-1.5">
                    {card.visual}
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>

        <div className="mt-3 grid gap-3 sm:grid-cols-3">
          {traits.map((trait, i) => (
            <Reveal key={trait.title} delay={i * 90}>
              <div className="h-full rounded-[1.75rem] bg-[#08080a] p-8 ring-1 ring-white/[0.07] transition duration-500 hover:ring-white/[0.14]">
                <p className="font-black-tight text-lg">{trait.title}</p>
                <p className="mt-2 text-sm leading-relaxed text-muted">
                  {trait.detail}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
