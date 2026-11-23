// Reusable section wrapper
export default function Section({
  title,
  description,
  children,
  className = "",
}) {
  return (
    <section
      className={`
        overflow-hidden rounded-2xl
        border border-amber-400/20
        bg-linear-to-br from-[#293244] to-[#1D2432]
        shadow-lg shadow-black/20
        ${className}
      `}
    >
      <div className="border-b border-amber-400/20 bg-black/10 px-5 py-4">
        <h2 className="text-lg font-black tracking-wide text-amber-400">
          {title}
        </h2>

        {description && (
          <p className="mt-1 text-xs text-slate-400">{description}</p>
        )}
      </div>

      <div className="p-4 sm:p-6">{children}</div>
    </section>
  );
}
