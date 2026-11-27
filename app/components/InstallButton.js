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
            <button onClick={handleInstallClick} className='w-36 mx-auto font-bold shadow-xl m-2 p-2 rounded-xl bg-amber-400 cursor-pointer'>
                Install App
            </button>
        );
    }

    // iOS Safari instruction banner
    if (isIOS) {
        return (
            <div style={{ padding: '10px', background: '#f0f0f0', borderRadius: '8px' }}>
                To install this app: tap <strong>Share</strong> and select <strong>Add to Home Screen</strong>.
            </div>
        );
    }

    return null;
}