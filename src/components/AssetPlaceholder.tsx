type AssetPlaceholderProps = {
  label: string;
  dimensions?: string;
  className?: string;
};

export default function AssetPlaceholder({
  label,
  dimensions,
  className = "",
}: AssetPlaceholderProps) {
  return (
    <div
      className={`flex flex-col items-center justify-center gap-2 border border-dashed border-white/[0.12] bg-white/[0.02] text-center ${className}`}
    >
      <svg
        width="26"
        height="26"
        viewBox="0 0 24 24"
        fill="none"
        className="text-white/20"
      >
        <rect
          x="2.5"
          y="4.5"
          width="19"
          height="15"
          rx="2"
          stroke="currentColor"
          strokeWidth="1.4"
        />
        <circle cx="8" cy="10" r="1.6" stroke="currentColor" strokeWidth="1.4" />
        <path
          d="M4 17.5L9 12.8C9.6 12.2 10.5 12.2 11.1 12.8L14 15.5M16 13.5L17.2 12.3C17.8 11.7 18.7 11.7 19.3 12.3L21 14"
          stroke="currentColor"
          strokeWidth="1.4"
        />
      </svg>
      <p className="max-w-[80%] text-[11px] font-medium leading-snug text-white/30">
        {label}
      </p>
      {dimensions && <p className="text-[10px] text-white/20">{dimensions}</p>}
    </div>
  );
}
