
export default function manifest() {
    return {
        name: 'Clash Journey',
        short_name: 'Clash Journey',
        description: 'Clash Journey - Your Clash of Clans journey starts here.',
        start_url: '/',
        display: 'standalone',
        background_color: '#2b3822',
        theme_color: '#241e19',
        icons: [
            {
                src: '/icon-192x192.png',
                sizes: '192x192',
                type: 'image/png',
            },
            {
                src: '/icon-512x512.png',
                sizes: '512x512',
                type: 'image/png',
            },
        ],
    };
}