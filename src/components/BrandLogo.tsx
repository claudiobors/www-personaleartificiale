type BrandLogoProps = {
  compact?: boolean;
  className?: string;
  markClassName?: string;
  textClassName?: string;
};

export function BrandLogo({
  compact = false,
  className = "",
  markClassName = "",
  textClassName = "",
}: BrandLogoProps) {
  return (
    <span className={`inline-flex items-center gap-3 ${className}`}>
      <span
        className={`grid shrink-0 place-items-center overflow-hidden rounded-xl bg-white p-1.5 shadow-[0_10px_35px_rgba(15,76,255,0.22)] ring-1 ring-white/20 ${markClassName || "h-10 w-10"}`}
      >
        <img
          src="/logo-pa.png"
          alt=""
          width={858}
          height={805}
          className="h-full w-full object-contain"
          aria-hidden="true"
        />
      </span>
      {!compact && (
        <span
          className={`text-left text-lg font-extrabold tracking-[-0.035em] text-white ${textClassName}`}
        >
          Personale <span className="text-brand-400">Artificiale</span>
        </span>
      )}
    </span>
  );
}
