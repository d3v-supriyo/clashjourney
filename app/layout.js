import "./globals.css";
import Navbar from './components/Navbar';
import Footer from './components/Footer';

export const metadata = {
  title: {
    default: "Clash Journey - Your Clash of Clans journey starts here.",
    template: "%s | Clash Journey - Your Clash of Clans journey starts here.",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="flex min-h-svh flex-col">
        <Navbar />
        {children}
        <Footer />
      </body>
    </html>
  );
}