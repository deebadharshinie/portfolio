"use client";

import { Github, Linkedin, Mail } from "lucide-react";
import Link from "next/link";
import { useState, useEffect } from "react";

export function Footer() {
  const [year, setYear] = useState(new Date().getFullYear());

  useEffect(() => {
    setYear(new Date().getFullYear());
  }, []);

  return (
    <footer className="w-full border-t border-border/50 bg-background">
      <div className="container mx-auto flex flex-col items-center justify-between gap-6 px-4 py-8 md:flex-row md:px-6">
        <div className="text-center md:text-left">
          <Link href="#home" className="text-lg font-semibold font-headline text-foreground transition-transform hover:scale-105 hover:text-primary-hover">
            DEEBA DHARSHINIE GK
          </Link>
          <p className="mt-2 text-sm text-muted-foreground">
            &copy; {year} Deeba Dharshinie. All rights reserved.
          </p>
        </div>
        <div className="flex items-center gap-4">
          <a href="https://www.linkedin.com/in/deeba-dharshinie-8971132a4" target="_blank" rel="noopener noreferrer" className="text-muted-foreground transition-colors hover:text-primary">
            <Linkedin className="h-6 w-6" />
            <span className="sr-only">LinkedIn</span>
          </a>
          <a href="https://github.com/deebadharshinie" target="_blank" rel="noopener noreferrer" className="text-muted-foreground transition-colors hover:text-primary">
            <Github className="h-6 w-6" />
            <span className="sr-only">GitHub</span>
          </a>
          <a href="mailto:deebadharshinie31@gmail.com" className="text-muted-foreground transition-colors hover:text-primary">
            <Mail className="h-6 w-6" />
            <span className="sr-only">Email</span>
          </a>
        </div>
      </div>
    </footer>
  );
}
