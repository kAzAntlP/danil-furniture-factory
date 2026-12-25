import type { Metadata } from "next";
import "./globals.css";
import Header from "../components/Header";
import Footer from "../components/Footer";
import localFont from "next/font/local";

const fill = localFont({
  src: "./font/FilmotypeWand.ttf",
  variable: "--font-fill",
  display: "swap",
});

const fredoka = localFont({
  src: "./font/ofont.ru_Fredoka One.ttf",
  variable: "--font-fredoka",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Danil",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ru" className="h-full antialiased">
      <body className={`${fill.variable} ${fredoka.variable} min-h-screen flex flex-col`}>
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}