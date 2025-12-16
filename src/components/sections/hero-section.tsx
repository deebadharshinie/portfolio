
"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ArrowRight, Send } from "lucide-react";
import { cn } from "@/lib/utils";

const titles = [
  "Aspiring Full-Stack Developer",
  "Computer Science Engineering Student",
  "Frontend Enthusiast",
];

const homeContent = {
  description: "Computer Science Engineering professional focused on building scalable, user-centric web applications, strengthening full-stack skills through real-world projects, and aiming to contribute effectively within a leading technology organization."
};

export function HeroSection() {
  const [currentTitleIndex, setCurrentTitleIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentTitleIndex((prevIndex) => (prevIndex + 1) % titles.length);
    }, 3000); // Change title every 3 seconds

    return () => clearInterval(interval);
  }, []);

  return (
    <section id="home" className="relative min-h-[calc(100vh-5rem)] w-full flex items-center justify-center py-20 bg-background">
      <div className="absolute inset-0 -z-10 h-full w-full bg-background bg-[radial-gradient(#1E293B_1px,transparent_1px)] [background-size:32px_32px]"></div>
       <div className="absolute inset-0 -z-10 h-full w-full bg-[radial-gradient(ellipse_80%_80%_at_50%_-20%,rgba(30,41,59,0.3),rgba(255,255,255,0))]"></div>
      <div className="container mx-auto flex h-full flex-col items-center justify-center gap-8 px-4 text-center md:px-6">
        <div className="space-y-4 max-w-4xl">
          <h1 className="font-serif text-5xl font-bold tracking-tight text-foreground sm:text-5xl">
            DEEBA DHARSHINIE G K
          </h1>
          <div className="relative mx-auto text-3xl font-bold font-serif text-primary md:text-4xl min-h-[64px] md:min-h-[48px] overflow-hidden">
            {titles.map((title, index) => (
              <span
                key={title}
                className={cn(
                  "absolute inset-0 transition-all duration-1000",
                  index === currentTitleIndex ? "opacity-100 translate-y-0" : "opacity-0",
                  index < currentTitleIndex ? "-translate-y-full" : "translate-y-full"
                )}
                style={{
                  transitionDelay: index === currentTitleIndex ? "250ms" : "0ms",
                }}
              >
                {title}
              </span>
            ))}
          </div>
        </div>
        <p className="max-w-3xl text-muted-foreground/80">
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
