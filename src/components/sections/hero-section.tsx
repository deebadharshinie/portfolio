import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ArrowDown } from "lucide-react";

const homeContent = {
  title: "Aspiring Full-Stack Developer | Computer Science Engineering Student | Frontend Enthusiast",
  description: "I am a passionate Computer Science Engineering student currently in my third year, focused on building clean, user-friendly, and impactful web applications. I am actively developing my skills in frontend and backend technologies and continuously working on real-world projects to strengthen my practical knowledge. My goal is to become a skilled full-stack developer and secure a position in a top technology company by combining strong fundamentals, consistent learning, and hands-on experience."
};

export function HeroSection() {
  return (
    <section id="home" className="relative h-[calc(100vh-5rem)] w-full">
      <div className="absolute inset-0 bg-background">
        <div className="absolute inset-0 bg-grid-slate-900/[0.4] [mask-image:radial-gradient(ellipse_at_center,white,transparent_60%)]" />
      </div>
      <div className="container mx-auto flex h-full flex-col items-center justify-center gap-6 px-4 text-center md:px-6">
        <div className="space-y-4">
          <h1 className="font-headline text-4xl font-bold tracking-tight text-foreground sm:text-5xl md:text-6xl lg:text-7xl">
            Deeba Dharshinie
          </h1>
          <p className="mx-auto max-w-[900px] text-lg text-muted-foreground md:text-xl">
            {homeContent.title}
          </p>
        </div>
        <p className="mt-4 max-w-[900px] text-base text-muted-foreground">
          {homeContent.description}
        </p>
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
      </div>
    </section>
  );
}
