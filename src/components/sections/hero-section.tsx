
"use client";

import { useState, useEffect } from "react";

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
  const [displayedTitle, setDisplayedTitle] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const handleTyping = () => {
      const fullTitle = titles[currentTitleIndex];
      
      if (isDeleting) {
        setDisplayedTitle(fullTitle.substring(0, displayedTitle.length - 1));
      } else {
        setDisplayedTitle(fullTitle.substring(0, displayedTitle.length + 1));
      }

      if (!isDeleting && displayedTitle === fullTitle) {
        setTimeout(() => setIsDeleting(true), 2000); // Pause before deleting
      } else if (isDeleting && displayedTitle === "") {
        setIsDeleting(false);
        setCurrentTitleIndex((prevIndex) => (prevIndex + 1) % titles.length);
      }
    };

    const typingSpeed = isDeleting ? 50 : 150;
    const typingTimeout = setTimeout(handleTyping, typingSpeed);

    return () => clearTimeout(typingTimeout);
  }, [displayedTitle, isDeleting, currentTitleIndex]);

  return (
    <section id="home" className="relative min-h-[calc(100vh-5rem)] w-full flex items-center justify-center py-20 bg-background">
      <div className="absolute inset-0 -z-10 h-full w-full bg-background bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px]">
        <div className="absolute left-0 right-0 top-0 -z-10 m-auto h-[310px] w-[310px] rounded-full bg-primary/20 opacity-20 blur-[100px]"></div>
      </div>
      <div className="container mx-auto flex h-full flex-col items-center justify-center gap-8 px-4 text-center md:px-6">
        <div className="space-y-4 max-w-4xl">
          <h1 className="font-serif text-5xl font-bold tracking-tight text-foreground sm:text-5xl">
            DEEBA DHARSHINIE G K
          </h1>
          <p className="mx-auto max-w-3xl text-3xl font-bold font-serif text-primary md:text-4xl min-h-[64px] md:min-h-[48px]">
            {displayedTitle}
            <span className="animate-ping">|</span>
          </p>
        </div>
        <p className="max-w-3xl text-muted-foreground/80">
          {homeContent.description}
        </p>
      </div>
    </section>
  );
}
