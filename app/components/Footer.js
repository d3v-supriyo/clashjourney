
export default function Footer() {
    return (
        <footer className="border-t border-amber-200 bg-slate-900 px-4 py-8 text-center text-slate-400">

            <p className="text-sm font-semibold text-amber-300">
                Made with ❤️ by a Clash of Clans fan.
            </p>

            <a
                href="mailto:contactus.clashjourney@gmail.com"
                className="mt-3 inline-block text-sm transition hover:text-amber-400"
            >
                Contact Us: contactus.clashjourney@gmail.com
            </a>

            <p className="mt-4 text-xs">
                © Clash Journey. All rights reserved.
            </p>

            <p className="mx-auto mt-2 max-w-xl text-xs leading-5 text-slate-500">
                Clash Journey is an unofficial fan-made project
                and is not affiliated with or endorsed by Supercell.
                Clash of Clans and its assets belong to Supercell.
            </p>

            <a
                href="https://supercell.com/en/fan-content-policy/"
                target="_blank"
                rel="noopener noreferrer"
                className="mt-2 inline-block text-xs text-amber-400 hover:underline"
            >
                Supercell Fan Content Policy ↗
            </a>

        </footer>
    );
}
