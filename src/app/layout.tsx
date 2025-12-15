import type { Metadata } from "next";
import { Toaster } from "@/components/ui/toaster";
import { Orbitron, Space_Grotesk } from 'next/font/google'
import "./globals.css";

export const metadata: Metadata = {
  title: "FolioForge | Your Professional Portfolio",
  description: "A professional portfolio for an aspiring Full-Stack Developer.",
};

const spaceGrotesk = Space_Grotesk({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-body',
})

const orbitron = Orbitron({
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
    <html lang="en" className={`dark !scroll-smooth ${spaceGrotesk.variable} ${orbitron.variable}`}>
      <head/>
      <body className="font-body antialiased">
        {children}
        <Toaster />
      </body>
    </html>
  );
}
