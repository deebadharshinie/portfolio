import type { Metadata } from "next";
import { Toaster } from "@/components/ui/toaster";
import { Poppins, Inter } from 'next/font/google'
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

const poppins = Poppins({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-headline',
  weight: ['400', '700']
})


export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`dark !scroll-smooth ${inter.variable} ${poppins.variable}`}>
      <head/>
      <body className="font-body bg-background antialiased">
        {children}
        <Toaster />
      </body>
    </html>
  );
}
