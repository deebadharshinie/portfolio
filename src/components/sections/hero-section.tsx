import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ArrowRight, Download } from "lucide-react";

const homeContent = {
  title: "Aspiring Full-Stack Developer | Computer Science Engineering Student | Frontend Enthusiast",
  description: "I am a passionate Computer Science Engineering student currently in my third year, focused on building clean, user-friendly, and impactful web applications. I am actively developing my skills in frontend and backend technologies and continuously working on real-world projects to strengthen my practical knowledge. My goal is to become a skilled full-stack developer and secure a position in a top technology company by combining strong fundamentals, consistent learning, and hands-on experience."
};

export function HeroSection() {
  return (
    <section id="home" className="relative min-h-[calc(100vh-5rem)] w-full flex items-center justify-center py-20">
      <div className="absolute inset-0 bg-background -z-10">
        <div className="absolute inset-0 bg-grid-slate-900/[0.3] [mask-image:radial-gradient(ellipse_at_center,white,transparent_50%)]" />
      </div>
      <div className="container mx-auto flex h-full flex-col items-center justify-center gap-8 px-4 text-center md:px-6">
        <div className="space-y-4 max-w-4xl">
          <p className="text-primary font-medium font-headline tracking-widest uppercase">Deeba Dharshinie</p>
          <h1 className="font-headline text-4xl font-bold tracking-tight text-foreground sm:text-5xl md:text-6xl lg:text-7xl">
            Building Digital Experiences
          </h1>
          <p className="mx-auto max-w-2xl text-lg text-muted-foreground md:text-xl">
            {homeContent.title}
          </p>
        </div>
        <p className="max-w-3xl text-muted-foreground/80">
          {homeContent.description}
        </p>
        <div className="flex flex-col gap-4 sm:flex-row">
          <Button asChild size="lg" className="group">
            <Link href="#projects">
                View My Work <ArrowRight className="ml-2 h-5 w-5 transition-transform group-hover:translate-x-1" />
            </Link>
          </Button>
          <Button asChild variant="outline" size="lg">
            <a href="/Deeba-Dharshinie-Resume.pdf" download>
              Download Resume <Download className="ml-2 h-4 w-4" />
            </a>
          </Button>
        </div>
      </div>
    </section>
  );
}
