// Reusable Clash of Clans panel wrapper
export default function Section({
  title,
  description,
  icon = null,
  meta = null,
  variant = "wood",
  children,
  className = "",
}) {
  const styles = {
    wood: {
      outer: "coc-window-wood rounded-2xl p-1.5 sm:p-2",
      inner: "coc-surface-wood rounded-xl overflow-hidden",
      header:
        "border-b-2 border-[#301f13] bg-gradient-to-b from-[#6b472e]/90 to-[#523522]/90 px-4 py-3 sm:px-5",
      title: "coc-text font-supercell text-sm leading-tight tracking-wide sm:text-lg",
      desc: "mt-0.5 text-xs font-semibold text-[#f1dec8]/85",
      meta: "coc-level-badge rounded-lg px-2.5 py-1 font-supercell text-[11px] tracking-wide",
      body: "p-2.5 sm:p-3 lg:p-5",
    },
    cream: {
      outer: "coc-window-stone rounded-2xl p-1.5 sm:p-2",
      inner: "coc-surface-cream rounded-xl overflow-hidden",
      header:
        "border-b-2 border-[#8c8575] bg-gradient-to-b from-[#dfdacc] to-[#cfcab9] px-4 py-3 sm:px-5",
      title: "coc-text font-supercell text-sm leading-tight tracking-wide sm:text-lg",
      desc: "mt-0.5 text-xs font-bold text-[#4e463c]",
      meta: "coc-subtab-active rounded-lg px-2.5 py-1 font-supercell text-[11px]",
      body: "p-2.5 sm:p-3 lg:p-5",
    },
    lab: {
      outer: "coc-window-stone rounded-2xl p-1.5 sm:p-2",
      inner: "coc-surface-cream rounded-xl overflow-hidden",
      header: "coc-lab-banner-green px-4 py-3 sm:px-5",
      title: "coc-text font-supercell text-sm leading-tight tracking-wide sm:text-lg",
      desc: "mt-0.5 text-xs font-extrabold text-[#2f4512]",
      meta: "coc-btn-blue rounded-lg px-2.5 py-1 font-supercell text-[11px]",
      body: "bg-[#f3f1e5] p-2.5 sm:p-3 lg:p-5",
    },
    metal: {
      outer: "coc-window-metal rounded-2xl p-1.5 sm:p-2",
      inner: "coc-surface-stone-tray rounded-xl overflow-hidden",
      header:
        "border-b-2 border-[#595550] bg-gradient-to-b from-[#443e3a] to-[#2e2a27] px-4 py-3 sm:px-5",
      title: "coc-text font-supercell text-sm leading-tight tracking-wide sm:text-lg",
      desc: "mt-0.5 text-xs font-semibold text-[#e6e3dc]/85",
      meta: "coc-ore-pill rounded-lg px-2.5 py-1 font-supercell text-[11px] text-[#ffe066]",
      body: "p-2.5 sm:p-3 lg:p-5",
    },
  };

  const s = styles[variant] ?? styles.wood;

  return (
    <section className={`${s.outer} ${className}`}>
      <div className={s.inner}>
        <div
          className={`flex items-start justify-between gap-2 sm:items-center ${s.header}`}
        >
          <div className="relative z-10 min-w-0 flex-1">
            <div className="flex items-center gap-2">
              {icon && (
                <span className="flex h-6 w-6 shrink-0 items-center justify-center">
                  {icon}
                </span>
              )}
              <h2 className={s.title}>{title}</h2>
            </div>

            {description && <p className={s.desc}>{description}</p>}
          </div>

          {meta && <div className={`relative z-10 shrink-0 ${s.meta}`}>{meta}</div>}
        </div>

        <div className={s.body}>{children}</div>
      </div>
    </section>
  );
}
