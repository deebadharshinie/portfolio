"use client";

import Link from "next/link";
import { useState, useEffect } from "react";

export function Footer() {
  const [year, setYear] = useState(new Date().getFullYear());

  useEffect(() => {
    setYear(new Date().getFullYear());
  }, []);

  return (
    <footer className="w-full border-t border-border/50 bg-background">
      <div className="container mx-auto flex flex-col items-center justify-center gap-6 px-4 py-8 md:px-6">
        <div className="text-center">
          <Link href="#home" className="text-lg font-semibold font-headline text-foreground transition-transform hover:scale-105 hover:text-primary-hover">
            DEEBA DHARSHINIE GK
          </Link>
          <p className="mt-2 text-sm text-muted-foreground">
            &copy; {year} Deeba Dharshinie. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
