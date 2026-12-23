// components/InstallButton.js
'use client';
import { useEffect, useState } from 'react';

export default function InstallButton() {
    const [deferredPrompt, setDeferredPrompt] = useState(null);
    const [isIOS, setIsIOS] = useState(false);
    const [isInstalled, setIsInstalled] = useState(false);

    useEffect(() => {
        // Hide button if already running as an installed app
        if (window.matchMedia('(display-mode: standalone)').matches) {
            setIsInstalled(true);
            return;
        }

        // Detect iOS devices
        const ios = /iPad|iPhone|iPod/.test(navigator.userAgent) && !window.MSStream;
        setIsIOS(ios);

        // Capture the Android/Desktop install prompt
        const handleBeforeInstall = (e) => {
            e.preventDefault();
            setDeferredPrompt(e);
        };

        window.addEventListener('beforeinstallprompt', handleBeforeInstall);
        return () => window.removeEventListener('beforeinstallprompt', handleBeforeInstall);
    }, []);

    const handleInstallClick = async () => {
        if (!deferredPrompt) return;
        deferredPrompt.prompt();
        const { outcome } = await deferredPrompt.userChoice;
        if (outcome === 'accepted') {
            setDeferredPrompt(null);
        }
    };

    if (isInstalled) return null;

    // Android / Desktop button
    if (deferredPrompt) {
        return (
            <button
                onClick={handleInstallClick}
                className="coc-btn-green mx-auto my-3 w-44 cursor-pointer rounded-xl px-4 py-2.5 font-supercell text-xs tracking-wide"
            >
                Install App
            </button>
        );
    }

    // iOS Safari instruction banner
    if (isIOS) {
        return (
            <div className="coc-row-cream mx-auto my-3 max-w-md rounded-xl px-4 py-3 text-center text-xs font-bold text-[#2f2922]">
                To install this app: tap <strong>Share</strong> and select <strong>Add to Home Screen</strong>.
            </div>
        );
    }

    return null;
}