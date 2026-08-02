const spaces = [
  {
    name: "Privat",
    emoji: "🏠",
    spent: "96,40",
    limit: "120",
    pct: 80,
    tone: "#3f42ff",
  },
  {
    name: "Arbeit",
    emoji: "💼",
    spent: "41,99",
    limit: "60",
    pct: 70,
    tone: "#34e08a",
  },
  {
    name: "Familie",
    emoji: "👨‍👩‍👧",
    spent: "35,41",
    limit: "80",
    pct: 44,
    tone: "#ff9f43",
  },
];

export default function SpacesMockup() {
  return (
    <div className="relative w-full">
      <div
        className="pointer-events-none absolute -inset-x-8 -inset-y-6 opacity-70"
        style={{
          background:
            "radial-gradient(ellipse 60% 55% at 50% 50%, rgba(52,224,138,0.22), transparent 72%)",
        }}
      />

      <div className="relative flex flex-col gap-2.5">
        {spaces.map((space) => (
          <div
            key={space.name}
            className="mock-card relative rounded-[20px] px-4 py-3.5"
          >
            <div className="flex items-center gap-3">
              <span
                className="mock-inset flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-base"
                style={{ boxShadow: `0 8px 20px -10px ${space.tone}` }}
              >
                {space.emoji}
              </span>

              <div className="min-w-0 flex-1">
                <p className="text-[14px] font-bold leading-tight text-white">
                  {space.name}
                </p>
                <p className="mt-0.5 text-[11px] leading-tight text-white/40">
                  Limit {space.limit} €
                </p>
              </div>

              <p className="shrink-0 text-[15px] font-black text-white">
                {space.spent} €
              </p>
            </div>

            <div className="mock-inset mt-3 h-1.5 w-full overflow-hidden rounded-full">
              <div
                className="h-full rounded-full"
                style={{
                  width: `${space.pct}%`,
                  background: `linear-gradient(90deg, ${space.tone}66, ${space.tone})`,
                  boxShadow: `0 0 14px -2px ${space.tone}`,
                }}
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
