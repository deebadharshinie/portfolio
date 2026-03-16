
"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { Menu, X, Download } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const navLinks = [
  { href: "#home", label: "Home" },
  { href: "#about", label: "About" },
  { href: "#education", label: "Education" },
  { href: "#skills", label: "Skills" },
  { href: "#experience", label: "Experience" },
  { href: "#projects", label: "Projects" },
  { href: "#achievements", label: "Achievements" },
  { href: "#contact", label: "Contact" },
];

export function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const [activeLink, setActiveLink] = useState("#home");
  const [isScrolled, setIsScrolled] = useState(false);
  const [hasMounted, setHasMounted] = useState(false);

  useEffect(() => {
    setHasMounted(true);
  }, []);

  const handleSmoothScroll = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    const targetId = href.replace(/.*#/, "");
    const targetElement = document.getElementById(targetId);

    if (targetElement) {
      const headerOffset = 64; // height of the sticky header
      const elementPosition = targetElement.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth"
      });

      // Manually update URL hash
      if (history.pushState) {
        history.pushState(null, "", href);
      } else {
        window.location.hash = href;
      }
    }
  };

  useEffect(() => {
    if (!hasMounted) return;

    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
      
      const sections = navLinks.map(link => {
        const element = document.getElementById(link.href.substring(1));
        return element as HTMLElement;
      }).filter(Boolean);

      const scrollPosition = window.scrollY + 150;

      const activeSection = sections.find(section => {
        if (section) {
          return section.offsetTop <= scrollPosition && (section.offsetTop + section.offsetHeight) > scrollPosition;
        }
        return false;
      });

      if (activeSection) {
        setActiveLink(`#${activeSection.id}`);
      } else if (window.scrollY < 200) {
        setActiveLink('#home');
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    
    return () => window.removeEventListener("scroll", handleScroll);
  }, [hasMounted]);

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    handleSmoothScroll(e, href);
    setActiveLink(href);
    if (isOpen) {
      setIsOpen(false);
    }
  };
  
  return (
    <header className={cn(
      "sticky top-0 z-50 w-full transition-all duration-300",
      hasMounted && isScrolled ? "bg-background/80 border-b border-border/50 backdrop-blur-xl" : "bg-transparent"
    )}>
      <div className="flex h-16 items-center justify-between px-4 md:px-6">
        <div className="flex-none">
          <Link href="#home" onClick={(e) => handleLinkClick(e, '#home')}>
              <Image 
                src="/dd logo.avif" 
                alt="Logo" 
                width={40} 
                height={40} 
                className="rounded-full"
              />
          </Link>
        </div>
        <div className="flex-1 flex justify-center">
            <nav className="hidden md:flex items-center gap-1 justify-center">
            {navLinks.map((link) => (
                <Link
                key={link.href}
                href={link.href}
                onClick={(e) => handleLinkClick(e, link.href)}
                className={cn(
                    "px-3 py-2 rounded-md text-sm font-medium transition-colors hover:text-primary hover:bg-accent",
                    activeLink === link.href ? "text-primary bg-accent" : "text-muted-foreground"
                )}
                >
                {link.label}
                </Link>
            ))}
            <div className="w-px h-6 bg-border mx-2"></div>
            <Button asChild variant="ghost" size="sm" className="hover:bg-primary/20 hover:text-primary">
                <a href="/deeba resume.pdf" download="deeba resume.pdf" target="_blank" rel="noopener noreferrer">
                Resume <Download className="ml-2 h-4 w-4" />
                </a>
            </Button>
            </nav>
        </div>
        <div className="flex-none md:hidden">
            <Button
            variant="ghost"
            size="icon"
            onClick={() => setIsOpen(!isOpen)}
            >
            {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            <span className="sr-only">Toggle menu</span>
            </Button>
        </div>
      </div>
      {isOpen && (
        <div className="md:hidden bg-background/95 backdrop-blur-sm pb-4">
          <nav className="container mx-auto flex flex-col items-stretch gap-2 px-4">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={(e) => handleLinkClick(e, link.href)}
                className={cn(
                  "text-base font-medium text-center py-3 rounded-md transition-colors hover:bg-accent",
                  activeLink === link.href ? "text-primary bg-accent" : "text-muted-foreground"
                )}
              >
                {link.label}
              </Link>
            ))}
            <Button asChild variant="outline" className="w-full mt-2 hover:bg-primary/20 hover:text-primary hover:border-primary/50">
              <a href="/deeba resume.pdf" download="deeba resume.pdf" target="_blank" rel="noopener noreferrer">
                Resume <Download className="ml-2 h-4 w-4" />
              </a>
            </Button>
          </nav>
        </div>
      )}
    </header>
  );
}
