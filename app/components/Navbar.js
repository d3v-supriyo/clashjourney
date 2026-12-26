"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

export default function Navbar() {
    const [menuOpen, setMenuOpen] = useState(false);
    const pathname = usePathname();

    const navLinks = [
        { name: "Players", href: "/" },
        { name: "Clans", href: "/clans" },
        { name: "Ores Calc", href: "/ores-calc" },
        { name: "Rewards", href: "/rewards" },
        { name: "About", href: "/about" },
    ];

    const isActive = (href) => pathname === href;

    // Close sidebar after changing pages
    useEffect(() => {
        setMenuOpen(false);
    }, [pathname]);

    // Prevent background scrolling while sidebar is open
    useEffect(() => {
        document.body.style.overflow = menuOpen ? "hidden" : "";

        return () => {
            document.body.style.overflow = "";
        };
    }, [menuOpen]);

    return (
        <>
            <nav className="sticky top-0 z-50 w-full px-2 pt-2 sm:px-4">
                <div className="relative mx-auto max-w-7xl overflow-hidden rounded-t-2xl border-2 border-b-0 border-[#241e19] bg-gradient-to-b from-[#968d82] to-[#6e6459] px-2 pt-2 shadow-[0_6px_18px_rgba(0,0,0,0.45)] sm:px-3">
                    {/* Rounded-rectangle top inner gloss matching Clash window header */}
                    <span
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-x-1 top-1 h-[44%] rounded-[10px] bg-gradient-to-b from-white/25 to-white/8"
                    />
                    <div className="relative z-10 flex items-end justify-between gap-2">
                        {/* Logo badge */}
                        <Link
                            href="/"
                            onClick={() => setMenuOpen(false)}
                            className="mb-1.5 flex shrink-0 items-center gap-1.5 rounded-xl border-2 border-[#2a221c] bg-gradient-to-b from-[#4a372a] to-[#2e2118] px-2 py-1 shadow-[inset_0_1px_0_rgba(255,220,180,0.28),0_2px_0_rgba(0,0,0,0.4)] transition hover:brightness-110 lg:gap-2 lg:px-2.5"
                        >
                            <Image
                                src="/icon.png"
                                width={192}
                                height={192}
                                alt="Clash Journey logo"
                                priority
                                className="h-7 w-7 shrink-0 object-contain drop-shadow-[0_2px_2px_rgba(0,0,0,0.6)] lg:h-9 lg:w-9"
                            />
                            <span className="coc-text whitespace-nowrap font-supercell text-[11px] tracking-wide lg:text-sm">
                                Clash Journey
                            </span>
                        </Link>

                        {/* Desktop Clash Window Tabs */}
                        <div className="hidden flex-1 items-end justify-center gap-1.5 md:flex">
                            {navLinks.map((link) => {
                                const active = isActive(link.href);
                                return (
                                    <Link
                                        key={link.href}
                                        href={link.href}
                                        aria-current={active ? "page" : undefined}
                                        className={`
                                            relative flex shrink-0 items-center justify-center whitespace-nowrap rounded-t-xl px-3 py-2
                                            font-supercell text-xs tracking-wide transition-all duration-150 lg:min-w-[110px] lg:px-5 lg:py-2.5 lg:text-sm
                                            ${active
                                                ? "coc-tab-active-cream coc-text-dark -mb-[2px] z-10 pb-2.5 lg:pb-3"
                                                : "coc-tab-inactive-stone coc-text-sm hover:-translate-y-0.5"
                                            }
                                        `}
                                    >
                                        <span className="relative z-10">{link.name}</span>
                                    </Link>
                                );
                            })}
                        </div>

                        {/* Right decorative spacer on desktop + Mobile menu button */}
                        <div className="mb-1.5 flex shrink-0 items-center justify-end gap-2">
                            <span className="hidden h-9 w-9 items-center justify-center rounded-lg border-2 border-[#2a221c] bg-gradient-to-b from-[#ffe26b] to-[#cf8204] text-base shadow-[inset_0_1px_0_rgba(255,255,255,0.65),0_2px_0_rgba(0,0,0,0.4)] md:flex" aria-hidden="true">
                                ⚔️
                            </span>

                            <button
                                type="button"
                                onClick={() => setMenuOpen(!menuOpen)}
                                className="coc-btn-stone rounded-lg p-2 md:hidden"
                                aria-label={
                                    menuOpen ? "Close navigation menu" : "Open navigation menu"
                                }
                                aria-expanded={menuOpen}
                                aria-controls="mobile-sidebar"
                            >
                                {menuOpen ? (
                                    <svg
                                        className="h-5 w-5"
                                        fill="none"
                                        viewBox="0 0 24 24"
                                        stroke="currentColor"
                                        strokeWidth={3}
                                    >
                                        <path
                                            strokeLinecap="round"
                                            strokeLinejoin="round"
                                            d="M6 18L18 6M6 6l12 12"
                                        />
                                    </svg>
                                ) : (
                                    <svg
                                        className="h-5 w-5"
                                        fill="none"
                                        viewBox="0 0 24 24"
                                        stroke="currentColor"
                                        strokeWidth={3}
                                    >
                                        <path
                                            strokeLinecap="round"
                                            strokeLinejoin="round"
                                            d="M4 6h16M4 12h16M4 18h16"
                                        />
                                    </svg>
                                )}
                            </button>
                        </div>
                    </div>
                    <div className="h-[2px] w-full bg-[#352e27]" />
                </div>
            </nav>

            {/* Mobile Overlay */}
            <button
                type="button"
                aria-label="Close navigation menu"
                onClick={() => setMenuOpen(false)}
                tabIndex={menuOpen ? 0 : -1}
                className={`
                    fixed inset-0 z-60 bg-black/60
                    transition-opacity duration-300 md:hidden
                    ${menuOpen
                        ? "visible opacity-100"
                        : "invisible opacity-0 pointer-events-none"
                    }
                `}
            />

            {/* Mobile Sidebar */}
            <aside
                id="mobile-sidebar"
                aria-label="Mobile navigation"
                aria-hidden={!menuOpen}
                className={`
                    coc-window-stone fixed inset-y-0 left-0 z-70
                    flex w-72 max-w-[85vw] flex-col border-l-0
                    transition-transform duration-300 ease-in-out
                    md:hidden
                    ${menuOpen ? "translate-x-0" : "-translate-x-full"}
                `}
            >
                {/* Sidebar Header */}
                <div className="flex items-center justify-between border-b-2 border-[#352e27] bg-gradient-to-b from-[#8b6040] to-[#63422b] px-4 py-3.5 shadow-[inset_0_1px_0_rgba(255,220,180,0.28)]">
                    <Link
                        href="/"
                        onClick={() => setMenuOpen(false)}
                        className="flex items-center gap-2"
                    >
                        <Image
                            src="/icon.png"
                            width={192}
                            height={192}
                            alt="Clash Journey logo"
                            className="h-9 w-9 object-contain"
                        />
                        <span className="coc-text font-supercell text-sm">
                            Clash Journey
                        </span>
                    </Link>

                    <button
                        type="button"
                        onClick={() => setMenuOpen(false)}
                        aria-label="Close sidebar"
                        className="coc-btn-red flex h-8 w-8 items-center justify-center rounded-lg font-supercell text-sm"
                    >
                        X
                    </button>
                </div>

                {/* Sidebar Navigation */}
                <div className="coc-surface-cream flex-1 rounded-none border-x-0 px-3 py-4">
                    <div className="flex flex-col gap-2.5">
                        {navLinks.map((link) => {
                            const active = isActive(link.href);
                            return (
                                <Link
                                    key={link.href}
                                    href={link.href}
                                    onClick={() => setMenuOpen(false)}
                                    aria-current={active ? "page" : undefined}
                                    tabIndex={menuOpen ? 0 : -1}
                                    className={`
                                        flex items-center justify-between rounded-xl px-4 py-3
                                        font-supercell text-sm transition-all duration-150
                                        ${active
                                            ? "coc-btn-green"
                                            : "coc-btn-stone"
                                        }
                                    `}
                                >
                                    <span>{link.name}</span>
                                    {active && <span>✓</span>}
                                </Link>
                            );
                        })}
                    </div>
                </div>

                {/* Sidebar Footer */}
                <div className="border-t-2 border-[#352e27] bg-gradient-to-b from-[#7c7369] to-[#5e554c] px-5 py-3 text-center">
                    <p className="coc-text-sm font-supercell text-xs">
                        Clash Journey
                    </p>
                    <p className="mt-1 text-[10px] font-semibold text-[#ece9da]/85">
                        Your Clash of Clans journey starts here.
                    </p>
                </div>
            </aside>
        </>
    );
}
