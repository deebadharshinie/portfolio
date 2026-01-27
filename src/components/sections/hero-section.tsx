
"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ArrowRight, Send } from "lucide-react";

const titles = [
  "Aspiring AI powered App Developer",
  "Computer Science Engineering Student",
  "Frontend Enthusiast",
];

const homeContent = {
  description: "Computer Science Engineering professional focused on building scalable, user-centric web applications, strengthening full-stack skills through real-world projects, and aiming to contribute effectively within a leading technology organization."
};

export function HeroSection() {
  const [titleIndex, setTitleIndex] = useState(0);
  const [displayedTitle, setDisplayedTitle] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const handleTyping = () => {
      const currentTitle = titles[titleIndex];
      if (isDeleting) {
        setDisplayedTitle(currentTitle.substring(0, displayedTitle.length - 1));
      } else {
        setDisplayedTitle(currentTitle.substring(0, displayedTitle.length + 1));
      }

      if (!isDeleting && displayedTitle === currentTitle) {
        setTimeout(() => setIsDeleting(true), 2000);
      } else if (isDeleting && displayedTitle === "") {
        setIsDeleting(false);
        setTitleIndex((prevIndex) => (prevIndex + 1) % titles.length);
      }
    };

    const typingSpeed = isDeleting ? 100 : 150;
    const timeout = setTimeout(handleTyping, typingSpeed);

    return () => clearTimeout(timeout);
  }, [displayedTitle, isDeleting, titleIndex]);

  return (
    <section id="home" className="relative min-h-[calc(100vh-5rem)] w-full flex items-center justify-center py-20 bg-background">
      <div className="absolute inset-0 -z-10 h-full w-full bg-background bg-[radial-gradient(#1E293B_1px,transparent_1px)] [background-size:32px_32px]"></div>
       <div className="absolute inset-0 -z-10 h-full w-full bg-[radial-gradient(ellipse_80%_80%_at_50%_-20%,rgba(30,41,59,0.3),rgba(255,255,255,0))]"></div>
      <div className="container mx-auto flex h-full flex-col items-center justify-center gap-8 px-4 text-center md:px-6">
        <div className="space-y-4 max-w-4xl">
          <h1 className="font-serif text-5xl font-bold tracking-tight text-white sm:text-5xl">
            DEEBA DHARSHINIE G K
          </h1>
          <h2 className="text-3xl font-bold font-serif text-primary md:text-4xl h-12">
            <span className="inline-block align-middle">{displayedTitle}</span>
            <span className="inline-block w-1 h-10 ml-1 bg-primary animate-pulse"></span>
          </h2>
        </div>
        <p className="max-w-3xl text-muted-foreground/80 font-sans">
          {homeContent.description}
        </p>
        <div className="flex flex-col sm:flex-row items-center gap-4">
            <Button asChild size="lg" variant="ghost" className="bg-accent text-accent-foreground hover:bg-accent/80">
                <Link href="#projects">
                    View Projects <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
            </Button>
            <Button asChild variant="outline" size="lg">
                <Link href="#contact">
                    Contact Me <Send className="ml-2 h-5 w-5" />
                </Link>
            </Button>
        </div>
      </div>
    </section>
  );
}
