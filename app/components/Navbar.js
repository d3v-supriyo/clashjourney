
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
            <nav className="
                sticky top-0 z-50 w-full
                border-b border-amber-400/20
                bg-[#171D2A]/95 text-white
                shadow-lg shadow-black/20
                backdrop-blur-md
            ">
                <div className="
                    mx-auto flex max-w-7xl
                    items-center justify-between
                    px-4 py-2.5 sm:px-6 lg:px-8
                ">

                    {/* Logo */}
                    <Link
                        href="/"
                        onClick={() => setMenuOpen(false)}
                        className="
                            flex items-center gap-2.5
                            font-supercell text-base font-bold
                            tracking-wide text-amber-400
                            transition hover:text-amber-300
                            sm:text-lg
                        "
                    >
                        <Image
                            src="/icon-192x192.png"
                            width={192}
                            height={192}
                            alt="Clash Journey logo"
                            priority
                            className="h-10 w-10 shrink-0 object-contain sm:h-11 sm:w-11"
                        />

                        <span>Clash Journey</span>
                    </Link>

                    {/* Desktop Navigation */}
                    <div className="
                        hidden items-center gap-2
                        font-bold md:flex
                    ">
                        {navLinks.map((link) => (
                            <Link
                                key={link.href}
                                href={link.href}
                                aria-current={
                                    isActive(link.href) ? "page" : undefined
                                }
                                className={`
                                    rounded-xl px-5 py-2.5
                                    transition-all duration-200
                                    ${isActive(link.href)
                                        ? "border border-amber-400/30 bg-amber-400/15 text-amber-400 shadow-inner"
                                        : "text-slate-300 hover:bg-white/5 hover:text-amber-300"
                                    }
                                `}
                            >
                                {link.name}
                            </Link>
                        ))}
                    </div>

                    {/* Mobile Menu Button */}
                    <button
                        type="button"
                        onClick={() => setMenuOpen(!menuOpen)}
                        className="
                            rounded-lg border border-white/10
                            bg-white/5 p-2 text-amber-400
                            transition hover:bg-amber-400/10
                            md:hidden
                        "
                        aria-label={
                            menuOpen ? "Close navigation menu" : "Open navigation menu"
                        }
                        aria-expanded={menuOpen}
                        aria-controls="mobile-sidebar"
                    >
                        {menuOpen ? (
                            <svg
                                className="h-6 w-6"
                                fill="none"
                                viewBox="0 0 24 24"
                                stroke="currentColor"
                                strokeWidth={2}
                            >
                                <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    d="M6 18L18 6M6 6l12 12"
                                />
                            </svg>
                        ) : (
                            <svg
                                className="h-6 w-6"
                                fill="none"
                                viewBox="0 0 24 24"
                                stroke="currentColor"
                                strokeWidth={2}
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
            </nav>

            {/* Mobile Overlay */}
            <button
                type="button"
                aria-label="Close navigation menu"
                onClick={() => setMenuOpen(false)}
                tabIndex={menuOpen ? 0 : -1}
                className={`
                    fixed inset-0 z-[60] bg-black/60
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
                    fixed inset-y-0 left-0 z-[70]
                    flex w-72 max-w-[85vw] flex-col
                    border-r border-amber-400/20
                    bg-[#171D2A] shadow-2xl
                    transition-transform duration-300 ease-in-out
                    md:hidden
                    ${menuOpen
                        ? "translate-x-0"
                        : "-translate-x-full"
                    }
                `}
            >
                {/* Sidebar Header */}
                <div className="
                    flex items-center justify-between
                    border-b border-amber-400/20
                    px-4 py-4
                ">
                    <Link
                        href="/"
                        onClick={() => setMenuOpen(false)}
                        className="flex items-center gap-2"
                    >
                        <Image
                            src="/icon-192x192.png"
                            width={192}
                            height={192}
                            alt="Clash Journey logo"
                            className="h-10 w-10 object-contain"
                        />

                        <span className="
                            font-supercell text-sm font-bold
                            text-amber-400
                        ">
                            Clash Journey
                        </span>
                    </Link>

                    <button
                        type="button"
                        onClick={() => setMenuOpen(false)}
                        aria-label="Close sidebar"
                        className="
                            rounded-lg p-2 text-slate-400
                            transition hover:bg-white/10
                            hover:text-amber-400
                        "
                    >
                        <svg
                            className="h-5 w-5"
                            fill="none"
                            viewBox="0 0 24 24"
                            stroke="currentColor"
                            strokeWidth={2}
                        >
                            <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                d="M6 18L18 6M6 6l12 12"
                            />
                        </svg>
                    </button>
                </div>

                {/* Sidebar Navigation */}
                <div className="flex-1 px-3 py-5">
                    <p className="
                        mb-3 px-3 text-xs font-bold
                        uppercase tracking-widest text-slate-500
                    ">
                        Navigation
                    </p>

                    <div className="flex flex-col gap-2">
                        {navLinks.map((link) => (
                            <Link
                                key={link.href}
                                href={link.href}
                                onClick={() => setMenuOpen(false)}
                                aria-current={
                                    isActive(link.href) ? "page" : undefined
                                }
                                tabIndex={menuOpen ? 0 : -1}
                                className={`
                                    flex items-center justify-between
                                    rounded-xl px-4 py-3
                                    font-bold transition-all duration-200
                                    ${isActive(link.href)
                                        ? "border border-amber-400/20 bg-amber-400/10 text-amber-400"
                                        : "text-slate-300 hover:bg-white/5 hover:text-amber-300"
                                    }
                                `}
                            >
                                {link.name}

                                {isActive(link.href) && (
                                    <span className="text-amber-400">
                                        ✓
                                    </span>
                                )}
                            </Link>
                        ))}
                    </div>
                </div>

                {/* Sidebar Footer */}
                <div className="
                    border-t border-amber-400/10
                    px-5 py-4 text-center
                ">
                    <p className="text-xs text-slate-500">
                        Clash Journey
                    </p>
                    <p className="mt-1 text-[10px] text-slate-600">
                        Your Clash of Clans journey starts here.
                    </p>
                </div>
            </aside>
        </>
    );
}
