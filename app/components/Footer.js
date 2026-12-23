export default function Footer() {
    return (
        <footer className="px-2 pb-4 pt-2 sm:px-4">
            <div className="coc-window-stone mx-auto max-w-7xl rounded-2xl px-4 py-6 text-center">
                <p className="coc-text-sm font-supercell text-sm tracking-wide">
                    Made with ❤️ by a Clash of Clans fan.
                </p>

                <a
                    href="mailto:contactus.clashjourney@gmail.com"
                    className="mt-2 inline-block text-sm font-bold text-[#f7f4e8] transition hover:text-[#ffe26b]"
                >
                    Contact Us: contactus.clashjourney@gmail.com
                </a>

                <p className="mt-3 text-xs font-bold text-[#e6e1d3]">
                    © Clash Journey. All rights reserved.
                </p>

                <p className="mx-auto mt-1.5 max-w-xl text-xs leading-5 text-[#e6e1d3]/85">
                    Clash Journey is an unofficial fan-made project
                    and is not affiliated with or endorsed by Supercell.
                    Clash of Clans and its assets belong to Supercell.
                </p>

                <a
                    href="https://supercell.com/en/fan-content-policy/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-2.5 inline-block text-xs font-extrabold text-[#ffe26b] drop-shadow-[0_1px_1px_rgba(0,0,0,0.85)] hover:underline"
                >
                    Supercell Fan Content Policy ↗
                </a>
            </div>
        </footer>
    );
}
