// Reusable Clash stat pill. Accepts a number (formatted) or a string (shown as-is).
export default function Stat({
  label,
  value,
  fallback = 0,
  variant = "cream",
}) {
  const display =
    typeof value === "number" ? value.toLocaleString() : value ?? fallback;

  if (variant === "wood") {
    return (
      <div className="coc-tray-wood rounded-xl px-3 py-2.5 text-center transition hover:brightness-110">
        <p className="text-[10px] font-bold uppercase tracking-wider text-[#e8cfa9]">
          {label}
        </p>
        <p className="coc-text-sm mt-1 font-supercell text-base text-[#ffe26b] sm:text-lg">
          {display}
        </p>
      </div>
    );
  }

  return (
    <div className="coc-stat-pill rounded-xl px-3 py-2.5 text-center transition hover:brightness-98">
      <p className="text-[10px] font-extrabold uppercase tracking-wider text-[#5d5548]">
        {label}
      </p>
      <p className="mt-1 font-supercell text-base text-[#2b241c] sm:text-lg">
        {display}
      </p>
    </div>
  );
}
