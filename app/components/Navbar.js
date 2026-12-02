
"use client";

import Link from "next/link";
import { useState } from "react";
import { usePathname } from "next/navigation";

export default function Navbar() {
    const [menuOpen, setMenuOpen] = useState(false);
    const pathname = usePathname();

    const navLinks = [
        { name: "Players", href: "/" },
        { name: "Clans", href: "/clans" },
        { name: "Events", href: "/events" },
        { name: "About", href: "/about" },
    ];

    const isActive = (href) => pathname === href;

    return (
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
                px-4 py-3 sm:px-6 lg:px-8
            ">

                {/* Logo */}
                <Link
                    href="/"
                    onClick={() => setMenuOpen(false)}
                    className="
                        font-supercell text-lg font-bold
                        tracking-wide text-amber-400
                        transition hover:text-amber-300
                        sm:text-xl
                    "
                >
                    Clash Journey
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
                    onClick={() => setMenuOpen(!menuOpen)}
                    className="
                        rounded-lg border border-white/10
                        bg-white/5 p-2 text-amber-400
                        transition hover:bg-amber-400/10
                        md:hidden
                    "
                    aria-label="Toggle navigation menu"
                    aria-expanded={menuOpen}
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

            {/* Mobile Navigation */}
            <div
                className={`
                    overflow-hidden border-t border-amber-400/10
                    bg-[#171D2A]
                    transition-all duration-300 md:hidden
                    ${menuOpen
                        ? "max-h-40 opacity-100"
                        : "max-h-0 opacity-0"
                    }
                `}
            >
                <div className="flex flex-col gap-1 px-4 py-3 font-bold">
                    {navLinks.map((link) => (
                        <Link
                            key={link.href}
                            href={link.href}
                            onClick={() => setMenuOpen(false)}
                            aria-current={
                                isActive(link.href) ? "page" : undefined
                            }
                            className={`
                                rounded-lg px-4 py-3
                                transition
                                ${isActive(link.href)
                                    ? "border-l-4 border-amber-400 bg-amber-400/10 text-amber-400"
                                    : "text-slate-300 hover:bg-white/5 hover:text-amber-300"
                                }
                            `}
                        >
                            {link.name}

                            {isActive(link.href) && (
                                <span className="float-right text-amber-400">
                                    ✓
                                </span>
                            )}
                        </Link>
                    ))}
                </div>
            </div>

        </nav>
    );
}
