
"use client";

import { useState, useEffect } from "react";

const titles = [
  "Aspiring Full-Stack Developer",
  "Computer Science Engineering Student",
  "Frontend Enthusiast",
];

const homeContent = {
  description: "I am a passionate Computer Science Engineering student currently in my third year, focused on building clean, user-friendly, and impactful web applications. I am actively developing my skills in frontend and backend technologies and continuously working on real-world projects to strengthen my practical knowledge. My goal is to become a skilled full-stack developer and secure a position in a top technology company by combining strong fundamentals, consistent learning, and hands-on experience.Computer Science Engineering professional focused on building scalable, user-centric web applications, strengthening full-stack skills through real-world projects, and aiming to contribute effectively within a leading technology organization."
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
    <section id="home" className="relative min-h-[calc(100vh-5rem)] w-full flex items-center justify-center py-20">
      <div className="absolute inset-0 bg-background -z-10">
        <div className="absolute inset-0 bg-grid-slate-900/[0.3] [mask-image:radial-gradient(ellipse_at_center,white,transparent_50%)]" />
      </div>
      <div className="container mx-auto flex h-full flex-col items-center justify-center gap-8 px-4 text-center md:px-6">
        <div className="space-y-4 max-w-4xl">
          <h1 className="font-serif text-4xl font-bold tracking-tight text-foreground sm:text-5xl md:text-6xl">
            DEEBA DHARSHINIE G K
          </h1>
          <p className="mx-auto max-w-2xl text-lg font-bold text-muted-foreground md:text-xl min-h-[56px] md:min-h-[32px]">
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
