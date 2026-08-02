export default function TrialDialogMockup() {
  return (
    <div className="relative w-full">
      <div
        className="pointer-events-none absolute -inset-x-10 -inset-y-8 opacity-80"
        style={{
          background:
            "radial-gradient(ellipse 60% 60% at 50% 50%, rgba(236,72,110,0.30), transparent 72%)",
        }}
      />

      <div
        className="relative overflow-hidden rounded-[22px] p-5"
        style={{
          background:
            "linear-gradient(165deg, rgba(60,12,22,0.92) 0%, rgba(28,8,14,0.92) 55%, rgba(16,6,10,0.94) 100%)",
          border: "1px solid rgba(255,90,120,0.42)",
          boxShadow:
            "0 34px 70px -26px rgba(0,0,0,0.95), 0 0 44px -18px rgba(255,70,110,0.55), inset 0 1px 0 rgba(255,255,255,0.10)",
          backdropFilter: "blur(24px) saturate(150%)",
        }}
      >
        <div
          className="pointer-events-none absolute inset-x-[16%] top-0 h-px"
          style={{
            background:
              "linear-gradient(90deg, transparent, rgba(255,140,165,0.85), transparent)",
          }}
        />

        <div className="flex items-center gap-2.5">
          <span
            className="flex h-7 w-7 shrink-0 items-center justify-center rounded-[9px]"
            style={{
              background: "linear-gradient(160deg, #ff5f7a, #e01b46)",
              boxShadow: "0 8px 18px -8px rgba(255,60,100,0.95)",
            }}
          >
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none">
              <path
                d="M12 8.5v4.2M12 16.2h.01M10.3 3.9 2.5 17.4A2 2 0 0 0 4.2 20.4h15.6a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0Z"
                stroke="#fff"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </span>
          <p className="text-[15px] font-black tracking-[-0.02em] text-white">
            Testphase abgelaufen!
          </p>
        </div>

        <p className="mt-3 text-[12px] leading-snug text-white/60">
          Möchtest du das Abo behalten und bezahlen oder kündigen?
        </p>

        <div className="mt-4 grid grid-cols-2 gap-2.5">
          <button
            type="button"
            tabIndex={-1}
            aria-hidden="true"
            className="flex items-center justify-center gap-1.5 rounded-[13px] py-2.5 text-[12px] font-bold text-white"
            style={{
              background: "linear-gradient(180deg, #5a6bff, #3f42ff)",
              boxShadow:
                "0 12px 26px -12px rgba(63,66,255,0.95), inset 0 1px 0 rgba(255,255,255,0.28)",
            }}
          >
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none">
              <circle cx="12" cy="12" r="10" fill="rgba(0,0,0,0.45)" />
              <path
                d="m8 12.3 2.6 2.6L16 9.5"
                stroke="#fff"
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
            Behalten
          </button>

          <button
            type="button"
            tabIndex={-1}
            aria-hidden="true"
            className="flex items-center justify-center gap-1.5 rounded-[13px] py-2.5 text-[12px] font-bold text-white"
            style={{
              background: "linear-gradient(180deg, #f2566f, #d93a55)",
              boxShadow:
                "0 12px 26px -12px rgba(230,60,90,0.95), inset 0 1px 0 rgba(255,255,255,0.28)",
            }}
          >
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none">
              <circle cx="12" cy="12" r="10" fill="rgba(0,0,0,0.35)" />
              <path
                d="m9 9 6 6m0-6-6 6"
                stroke="#fff"
                strokeWidth="2.2"
                strokeLinecap="round"
              />
            </svg>
            Kündigen
          </button>
        </div>
      </div>
    </div>
  );
}
