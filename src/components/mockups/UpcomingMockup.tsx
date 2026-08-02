type Row = {
  name: string;
  note: string;
  noteTone: string;
  amount: string;
  after?: string;
  initial: string;
  tint: string;
  trial?: boolean;
};

const rows: Row[] = [
  {
    name: "O2.de",
    note: "Heute fällig",
    noteTone: "#ff7a7a",
    amount: "36,00 €",
    initial: "O",
    tint: "#2b6fff",
  },
  {
    name: "Netflix",
    note: "Endet HEUTE",
    noteTone: "#ffa657",
    amount: "0,00",
    after: "Danach: 12,99 €",
    initial: "N",
    tint: "#ff4d4d",
    trial: true,
  },
  {
    name: "Adobe",
    note: "In 3 Tagen",
    noteTone: "#ff8f8f",
    amount: "15,47 €",
    initial: "A",
    tint: "#ff5f45",
  },
];

// Fanned stack: the imminent charge sits in front, later ones recede and are
// partly covered. Offsets stay below the ~70px row height so they overlap.
const layers = [
  { top: 0, inset: "0%", z: 30, opacity: 1 },
  { top: 50, inset: "5%", z: 20, opacity: 0.9 },
  { top: 100, inset: "10%", z: 10, opacity: 0.72 },
];

export default function UpcomingMockup() {
  return (
    <div className="relative h-[170px] w-full">
      <div
        className="pointer-events-none absolute -inset-x-8 -inset-y-6 opacity-70"
        style={{
          background:
            "radial-gradient(ellipse 60% 55% at 50% 45%, rgba(63,66,255,0.28), transparent 70%)",
        }}
      />

      {rows.map((row, i) => {
        const layer = layers[i];
        return (
          <div
            key={row.name}
            className="mock-card absolute rounded-[20px] px-4 py-3.5"
            style={{
              top: layer.top,
              left: layer.inset,
              right: layer.inset,
              zIndex: layer.z,
              opacity: layer.opacity,
            }}
          >
            <div className="flex items-center gap-3">
              <span
                className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-[15px] font-black text-white"
                style={{
                  background: `linear-gradient(150deg, ${row.tint}, ${row.tint}55)`,
                  boxShadow: `0 8px 20px -8px ${row.tint}cc, inset 0 1px 0 rgba(255,255,255,0.35)`,
                }}
              >
                {row.initial}
              </span>

              <div className="min-w-0 flex-1">
                <div className="flex items-center gap-2">
                  <p className="truncate text-[14px] font-bold leading-tight text-white">
                    {row.name}
                  </p>
                  {row.trial && (
                    <span
                      className="rounded-full px-1.5 py-0.5 text-[8px] font-black uppercase tracking-wider text-white"
                      style={{
                        background:
                          "linear-gradient(180deg, #ffa657, #ff7a3d)",
                        boxShadow: "0 4px 10px -4px rgba(255,140,70,0.9)",
                      }}
                    >
                      Trial
                    </span>
                  )}
                </div>
                <p
                  className="mt-0.5 text-[11px] font-semibold leading-tight"
                  style={{ color: row.noteTone }}
                >
                  {row.note}
                </p>
              </div>

              <div className="shrink-0 text-right">
                <p className="text-[15px] font-black leading-tight text-white">
                  {row.amount}
                </p>
                {row.after && (
                  <p className="mt-0.5 text-[10px] leading-tight text-white/45">
                    {row.after}
                  </p>
                )}
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
