import type { Metadata } from "next";
import { Toaster } from "@/components/ui/toaster";
import { FirebaseClientProvider } from "@/firebase/client-provider";
import "./globals.css";
import { ImageModalProvider } from "@/context/ImageModalContext";
import { ImageModal } from "@/components/common/ImageModal";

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
      <body className="bg-background antialiased">
        <ImageModalProvider>
          <FirebaseClientProvider>{children}</FirebaseClientProvider>
          <ImageModal />
          <Toaster />
        </ImageModalProvider>
      </body>
    </html>
  );
}
