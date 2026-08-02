const months = [
  { label: "Jan", pct: 52 },
  { label: "Feb", pct: 61 },
  { label: "Mär", pct: 47 },
  { label: "Apr", pct: 74 },
  { label: "Mai", pct: 66 },
  { label: "Jun", pct: 100, active: true },
];

export default function AnalyticsMockup() {
  return (
    <div className="relative w-full">
      <div
        className="pointer-events-none absolute -inset-x-8 -inset-y-6 opacity-75"
        style={{
          background:
            "radial-gradient(ellipse 60% 55% at 50% 45%, rgba(124,107,255,0.28), transparent 72%)",
        }}
      />

      <div className="relative flex flex-col gap-2.5">
        <div className="mock-card relative rounded-[22px] p-5">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-[11px] leading-tight text-white/45">
                Ø pro Monat
              </p>
              <p className="mt-1 text-[24px] font-black leading-none tracking-[-0.04em] text-white">
                173,80 €
              </p>
            </div>
            <span
              className="rounded-full px-2.5 py-1 text-[10px] font-black text-[#34e08a]"
              style={{
                background:
                  "linear-gradient(180deg, rgba(52,224,138,0.22), rgba(52,224,138,0.10))",
                border: "1px solid rgba(52,224,138,0.30)",
                boxShadow: "0 8px 22px -12px rgba(52,224,138,0.9)",
              }}
            >
              2.086 € / Jahr
            </span>
          </div>

          <div className="mt-5 flex h-24 items-end gap-2">
            {months.map((month) => (
              <div
                key={month.label}
                className="flex flex-1 flex-col items-center gap-2"
              >
                <div className="flex h-20 w-full items-end">
                  <div
                    className="w-full rounded-lg"
                    style={{
                      height: `${month.pct}%`,
                      background: month.active
                        ? "linear-gradient(180deg, #8f92ff, #3f42ff)"
                        : "linear-gradient(180deg, rgba(255,255,255,0.16), rgba(255,255,255,0.05))",
                      boxShadow: month.active
                        ? "0 12px 28px -10px rgba(63,66,255,0.95), inset 0 1px 0 rgba(255,255,255,0.4)"
                        : "inset 0 1px 0 rgba(255,255,255,0.12)",
                    }}
                  />
                </div>
                <span
                  className={`text-[9px] ${
                    month.active ? "font-black text-white" : "text-white/35"
                  }`}
                >
                  {month.label}
                </span>
              </div>
            ))}
          </div>
        </div>

        <div className="mock-card relative flex items-center gap-3 rounded-[20px] px-4 py-3.5">
          <span
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-[12px]"
            style={{
              background:
                "linear-gradient(160deg, rgba(52,224,138,0.28), rgba(52,224,138,0.10))",
              border: "1px solid rgba(52,224,138,0.28)",
              boxShadow: "0 10px 22px -12px rgba(52,224,138,0.9)",
            }}
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
              <path
                d="M12 3v12m0 0 4-4m-4 4-4-4M4 17v2a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-2"
                stroke="#34e08a"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </span>

          <div className="min-w-0 flex-1">
            <p className="text-[14px] font-bold leading-tight text-white">
              Export als CSV
            </p>
            <p className="mt-0.5 text-[11px] leading-tight text-white/40">
              Für Excel oder die Steuer
            </p>
          </div>

          <span
            className="shrink-0 rounded-full bg-white px-2.5 py-1 text-[10px] font-black text-black"
            style={{ boxShadow: "0 8px 20px -10px rgba(255,255,255,0.8)" }}
          >
            PRO
          </span>
        </div>
      </div>
    </div>
  );
}
