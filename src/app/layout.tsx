import type { Metadata } from "next";
import { Toaster } from "@/components/ui/toaster";
import { Inter, Playfair_Display } from 'next/font/google'
import "./globals.css";

export const metadata: Metadata = {
  title: "FolioForge | Your Professional Portfolio",
  description: "A professional portfolio for an aspiring Full-Stack Developer.",
};

const inter = Inter({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-body',
})

const playfairDisplay = Playfair_Display({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-headline',
})


export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`dark !scroll-smooth ${inter.variable} ${playfairDisplay.variable}`}>
      <head/>
      <body className="font-body antialiased">
        {children}
        <Toaster />
      </body>
    </html>
  );
}
