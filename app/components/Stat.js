// Reusable stat card. Accepts a number (formatted) or a string (shown as-is).
export default function Stat({ label, value, fallback = 0 }) {
  const display =
    typeof value === "number" ? value.toLocaleString() : value ?? fallback;

  return (
    <div
      className="
        rounded-xl border border-white/5
        bg-[#323C50] p-4
        transition duration-200
        hover:border-amber-400/40
        hover:bg-[#39465C]
      "
    >
      <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
        {label}
      </p>

      <p className="mt-2 text-xl font-black text-amber-400 sm:text-2xl">
        {display}
      </p>
    </div>
  );
}
