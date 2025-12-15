import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ArrowDown } from "lucide-react";

export function HeroSection() {
  return (
    <section id="home" className="relative h-[calc(100vh-5rem)] w-full">
      <div className="absolute inset-0 bg-background">
        <div className="absolute inset-0 bg-grid-slate-100/[0.4] [mask-image:radial-gradient(ellipse_at_center,white,transparent_60%)] dark:bg-grid-slate-700/[0.4]" />
      </div>
      <div className="container mx-auto flex h-full flex-col items-center justify-center gap-6 px-4 text-center md:px-6">
        <div className="space-y-4">
          <h1 className="font-headline text-4xl font-bold tracking-tight text-foreground sm:text-5xl md:text-6xl lg:text-7xl">
            Aspiring Full-Stack Developer
          </h1>
          <p className="mx-auto max-w-[700px] text-lg text-muted-foreground md:text-xl">
            Aspiring Full-Stack Developer | Computer Science Engineering Student | Frontend Enthusiast
          </p>
        </div>
        <div className="flex flex-col gap-4 sm:flex-row">
          <Button asChild size="lg">
            <Link href="#projects">View My Work</Link>
          </Button>
          <Button asChild variant="outline" size="lg">
            <Link href="#contact">
              Contact Me <ArrowDown className="ml-2 h-4 w-4" />
            </Link>
          </Button>
        </div>
        <p className="mt-8 text-sm text-muted-foreground">
          My goal is to become a skilled full-stack developer and secure a position in a top technology company.
        </p>
      </div>
    </section>
  );
}
