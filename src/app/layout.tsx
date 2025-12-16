import type { Metadata } from "next";
import { Toaster } from "@/components/ui/toaster";
import { FirebaseProvider } from "@/firebase/provider";
import "./globals.css";

export const metadata: Metadata = {
  title: "FolioForge | Your Professional Portfolio",
  description: "A professional portfolio for an aspiring Full-Stack Developer.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark !scroll-smooth">
      <head/>
      <body className="font-serif bg-background antialiased">
        <FirebaseProvider>{children}</FirebaseProvider>
        <Toaster />
      </body>
    </html>
  );
}
