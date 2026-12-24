import Link from "next/link";
import Image from "next/image";
import Section from "@/components/Section";

export const metadata = {
    title: "About",
};

// Warm Stone / Cream Parchment window matching Screenshot 1
export default function About() {
    return (
        <main className="flex-1 px-2 pb-6 pt-0 sm:px-4">
            <div className="coc-window-stone mx-auto max-w-7xl rounded-b-2xl border-t-0 p-2 sm:p-3">
                <div className="coc-surface-cream mx-auto flex flex-col gap-5 rounded-xl p-3 sm:p-6">
                    {/* Hero Banner */}
                    <section className="coc-row-green rounded-2xl p-6 text-center sm:p-10">
                        <span className="coc-subtab-active inline-block rounded-full px-3 py-0.5 text-[10px] font-extrabold uppercase tracking-[0.2em]">
                            A Fan-Made Project
                        </span>

                        <h1 className="coc-text mt-3 font-supercell text-2xl tracking-wide sm:text-4xl">
                            About Clash Journey
                        </h1>

                        <p className="mx-auto mt-3 max-w-2xl text-sm font-bold leading-7 text-[#2f3d16] sm:text-base">
                            Every village has a story. Every Chief has a journey.
                            This is a place to explore yours.
                        </p>

                        <div className="mt-6 flex justify-center">
                            <div className="coc-stat-pill rounded-2xl p-4">
                                <Image
                                    src="/images/TownHall/Town Hall 18.png"
                                    width={180}
                                    height={180}
                                    alt="Town Hall"
                                    className="h-28 w-28 object-contain drop-shadow-[0_8px_12px_rgba(0,0,0,0.4)] transition duration-300 hover:scale-110 sm:h-40 sm:w-40"
                                />
                            </div>
                        </div>
                    </section>

                    {/* Story */}
                    <Section
                        variant="cream"
                        title="⚔️ The Story Behind the Journey"
                        description="Why Clash Journey was built."
                    >
                        <div className="space-y-3 text-sm font-semibold leading-7 text-[#3b342b] sm:text-base">
                            <p>Hey Chief! Welcome to Clash Journey!</p>
                            <p>
                                I&apos;m <strong className="text-[#2c251d]">d3v-supriyo</strong>, a Clash of Clans player and a fan of the game.
                                Like many other players, I enjoy building my village,
                                upgrading heroes, collecting equipment, improving my
                                army and making progress with every upgrade.
                            </p>
                            <p>
                                As a fan and developer, I wanted to combine my love
                                for Clash of Clans with my interest in web development.
                                That&apos;s how Clash Journey was born!
                            </p>
                            <p>
                                I created this website as a personal fan project to
                                make exploring player profiles and tracking game
                                progress more enjoyable.
                            </p>
                        </div>
                    </Section>

                    {/* Features */}
                    <Section
                        variant="cream"
                        title="🏰 What is Clash Journey?"
                        description="Everything you can explore in one place."
                    >
                        <p className="text-sm font-semibold leading-7 text-[#3b342b] sm:text-base">
                            Clash Journey is a fan-made Clash of Clans player
                            profile explorer. Enter a player tag and explore
                            different parts of a player&apos;s village and progression
                            in one place.
                        </p>

                        <div className="mt-5 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                            {[
                                ["🏰", "Town Hall", "Explore Town Hall and Builder Hall levels."],
                                ["⚔️", "Heroes", "Check hero levels and upgrade progress."],
                                ["🛡️", "Hero Equipment", "Explore hero equipment and its levels."],
                                ["✨", "Troops & Spells", "View troop and spell upgrade levels."],
                                ["🏆", "Player Stats", "Explore trophies, war stars and experience."],
                                ["🤝", "Clan Details", "Check clan information and donations."],
                            ].map(([icon, title, description]) => (
                                <div
                                    key={title}
                                    className="coc-row-cream flex items-center gap-3 rounded-xl p-3.5 transition hover:brightness-[1.03]"
                                >
                                    <div className="coc-tile-blue flex h-12 w-12 shrink-0 items-center justify-center rounded-xl text-2xl">
                                        {icon}
                                    </div>
                                    <div>
                                        <h3 className="coc-text font-supercell text-xs tracking-wide sm:text-sm">
                                            {title}
                                        </h3>
                                        <p className="mt-0.5 text-xs font-bold leading-5 text-[#524a3e]">
                                            {description}
                                        </p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </Section>

                    {/* Mission */}
                    <section className="coc-window-wood rounded-2xl p-1.5 sm:p-2">
                        <div className="coc-surface-wood rounded-xl p-6 text-center sm:p-9">
                            <h2 className="coc-text font-supercell text-xl tracking-wide sm:text-2xl">
                                🎯 Our Mission
                            </h2>

                            <p className="mx-auto mt-3 max-w-2xl text-sm font-semibold leading-7 text-[#f7e7d3] sm:text-base">
                                To build a fun and useful place where Clash of Clans
                                players can explore their profiles, celebrate their
                                progress and enjoy their journey as a Chief.
                            </p>

                            <p className="coc-text-sm mt-5 font-supercell text-sm text-[#ffe26b]">
                                Keep Clashing, Chief!
                            </p>
                        </div>
                    </section>

                    {/* Disclaimer */}
                    <Section
                        variant="cream"
                        title="📜 Disclaimer"
                        description="Unofficial fan content notice."
                    >
                        <p className="text-sm font-semibold leading-7 text-[#4a4237]">
                            Clash Journey is an unofficial fan-made project and
                            is not affiliated with, endorsed, sponsored or
                            specifically approved by Supercell.
                            Clash of Clans and all related assets are trademarks
                            and property of Supercell.
                        </p>

                        <p className="mt-2 text-xs font-bold text-[#6e6659]">
                            For more information, visit Supercell&apos;s Fan Content Policy.
                        </p>

                        <a
                            href="https://supercell.com/en/fan-content-policy/"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="coc-btn-gold mt-3 inline-block rounded-lg px-4 py-2 font-supercell text-xs"
                        >
                            Supercell Fan Content Policy ↗
                        </a>
                    </Section>

                    {/* Back button */}
                    <div className="py-2 text-center">
                        <Link
                            href="/"
                            className="coc-btn-green inline-block rounded-xl px-8 py-3 font-supercell text-sm tracking-wide"
                        >
                            ← Back to Clash Journey
                        </Link>
                    </div>
                </div>
            </div>
        </main>
    );
}
