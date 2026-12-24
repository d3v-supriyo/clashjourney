import "./globals.css";
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import RegisterSW from '@/components/RegisterSW';
import { GoogleTagManager } from '@next/third-parties/google'
import InstallButton from "./components/InstallButton";
export const metadata = {
  authors: [{ name: "d3v-supriyo" }],
  creator: "d3v-supriyo",
  title: {
    default: "Clash Journey - Your Clash of Clans journey starts here.",
    template: "%s | Clash Journey - Your Clash of Clans journey starts here.",
  },
  appleWebApp: {
    capable: true,
    statusBarStyle: 'black-translucent',
    title: 'Clash Journey',
  }
};


export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="flex min-h-svh flex-col">
        <GoogleTagManager gtmId="GTM-NCFN8PD6" />
        <Navbar />
        {children}
        <RegisterSW />
        <InstallButton></InstallButton>
        <Footer />
      </body>
    </html>
  );
}


