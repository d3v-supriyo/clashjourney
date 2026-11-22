
import Link from "next/link";
import Image from "next/image";

export const metadata = {
    title: "About",
};

export default function About() {
    return (
        <main className="min-h-screen bg-[#fff9e9] px-4 py-10 text-slate-800 sm:px-8">

            <div className="mx-auto max-w-5xl">

                {/* Hero */}
                <section className="overflow-hidden rounded-3xl bg-linear-to-br from-amber-300 via-yellow-400 to-orange-400 p-8 text-center shadow-lg sm:p-14">

                    <p className="mb-3 font-bold uppercase tracking-[0.2em] text-amber-900">
                        A Fan-Made Project
                    </p>

                    <h1 className="font-supercell text-3xl font-black text-amber-950 sm:text-5xl">
                        About Clash Journey
                    </h1>

                    <p className="mx-auto mt-5 max-w-2xl text-sm font-semibold leading-7 text-amber-950 sm:text-lg">
                        Every village has a story. Every Chief has a journey.
                        This is a place to explore yours.
                    </p>

                    <div className="mt-8 flex justify-center">
                        <Image
                            src="/images/TownHall/Town Hall 18.png"
                            width={180}
                            height={180}
                            alt="Town Hall"
                            className="h-32 w-32 object-contain sm:h-44 sm:w-44"
                        />
                    </div>
                </section>

                {/* My Story */}
                <section className="mt-8 rounded-2xl border border-amber-200 bg-white p-6 shadow-sm sm:p-10">

                    <h2 className="text-2xl font-black text-amber-700">
                        ⚔️ The Story Behind the Journey
                    </h2>

                    <div className="mt-5 space-y-4 text-sm leading-7 text-slate-600 sm:text-base">

                        <p>
                            Hey Chief! Welcome to Clash Journey!
                        </p>

                        <p>
                            I'm a Clash of Clans player and a fan of the game.
                            Like many other players, I enjoy building my village,
                            upgrading heroes, collecting equipment, improving my
                            army and making progress with every upgrade.
                        </p>

                        <p>
                            As a fan and developer, I wanted to combine my love
                            for Clash of Clans with my interest in web development.
                            That's how Clash Journey was born!
                        </p>

                        <p>
                            I created this website as a personal fan project to
                            make exploring player profiles and tracking game
                            progress more enjoyable.
                        </p>

                    </div>
                </section>

                {/* What is Clash Journey */}
                <section className="mt-8 rounded-2xl border border-amber-200 bg-white p-6 shadow-sm sm:p-10">

                    <h2 className="text-2xl font-black text-amber-700">
                        🏰 What is Clash Journey?
                    </h2>

                    <p className="mt-4 text-sm leading-7 text-slate-600 sm:text-base">
                        Clash Journey is a fan-made Clash of Clans player
                        profile explorer. Enter a player tag and explore
                        different parts of a player's village and progression
                        in one place.
                    </p>

                    <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">

                        {[
                            ["🏰", "Town Hall", "Explore Town Hall and Builder Hall levels."],
                            ["⚔️", "Heroes", "Check hero levels and upgrade progress."],
                            ["🛡️", "Hero Equipment", "Explore hero equipment and its levels."],
                            ["✨", "Troops & Spells", "View troop and spell upgrade levels."],
                            ["🏆", "Player Stats", "Explore trophies, war stars and experience."],
                            ["🤝", "Clan Details", "Check clan information and donations."]
                        ].map(([icon, title, description]) => (
                            <div
                                key={title}
                                className="rounded-xl bg-amber-50 p-4 transition hover:bg-amber-100"
                            >
                                <div className="text-3xl">{icon}</div>
                                <h3 className="mt-2 font-bold text-slate-800">
                                    {title}
                                </h3>
                                <p className="mt-1 text-sm leading-6 text-slate-600">
                                    {description}
                                </p>
                            </div>
                        ))}

                    </div>
                </section>

                {/* Mission */}
                <section className="mt-8 rounded-2xl bg-slate-900 p-7 text-center text-white sm:p-10">

                    <h2 className="text-2xl font-black text-amber-400">
                        🎯 Our Mission
                    </h2>

                    <p className="mx-auto mt-4 max-w-2xl text-sm leading-7 text-slate-300 sm:text-base">
                        To build a fun and useful place where Clash of Clans
                        players can explore their profiles, celebrate their
                        progress and enjoy their journey as a Chief.
                    </p>

                    <p className="mt-6 font-bold text-amber-300">
                        Keep Clashing, Chief!
                    </p>

                </section>

                {/* Disclaimer */}
                <section className="mt-8 rounded-2xl border border-slate-200 bg-white p-6">

                    <h2 className="text-lg font-bold text-slate-800">
                        📜 Disclaimer
                    </h2>

                    <p className="mt-3 text-sm leading-7 text-slate-500">
                        Clash Journey is an unofficial fan-made project and
                        is not affiliated with, endorsed, sponsored or
                        specifically approved by Supercell.
                        Clash of Clans and all related assets are trademarks
                        and property of Supercell.
                    </p>

                    <p className="mt-3 text-xs leading-6 text-slate-400">
                        For more information, visit Supercell's Fan Content Policy.
                    </p>

                    <a
                        href="https://supercell.com/en/fan-content-policy/"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-2 inline-block text-sm font-bold text-amber-600 hover:underline"
                    >
                        Supercell Fan Content Policy ↗
                    </a>

                </section>

                {/* Back button */}
                <div className="mt-10 text-center">
                    <Link
                        href="/"
                        className="inline-block rounded-xl bg-amber-400 px-8 py-3 font-bold text-black shadow transition hover:bg-amber-500"
                    >
                        ← Back to Clash Journey
                    </Link>
                </div>



            </div>
        </main>
    );
}
