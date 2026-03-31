import type { Metadata } from "next";
import "./globals.css";
import { LanguageProvider } from "@/context/LanguageContext";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "Muharraq Club | نادي المحرق",
  description: "Official website of Muharraq Club - The Pride of Bahrain. Est. 1941 | الموقع الرسمي لنادي المحرق - العريس",
  keywords: ["Muharraq Club", "نادي المحرق", "Bahrain sports", "football", "basketball", "handball"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" dir="ltr">
      <body style={{ fontFamily: 'system-ui, -apple-system, sans-serif' }}>
        <LanguageProvider>
          <Navbar />
          <main className="min-h-screen">{children}</main>
          <Footer />
        </LanguageProvider>
      </body>
    </html>
  );
}
