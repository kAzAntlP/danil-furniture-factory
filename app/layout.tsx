import type { Metadata } from "next";
import "./globals.css";
import Header from "../components/Header";
import localFont from "next/font/local";
import Footer from "../components/Footer";

const fill = localFont({
  src: "./font/FilmotypeWand.ttf",
  variable: "--font-fill",
  display: "swap",
}) 

export const metadata: Metadata = {
  title: "Danil",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="ru" className="h-full antialiased">
      <body className={`${fill.variable} min-h-full flex flex-col`}>
        <Header />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
  