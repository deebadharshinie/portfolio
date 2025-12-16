import Image from "next/image";
import { Card, CardContent } from "@/components/ui/card";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { CheckCircle } from "lucide-react";

const avatarImage = PlaceHolderImages.find(p => p.id === 'avatar');

const strengths = [
    "Motivated & Disciplined",
    "Continuous Learner",
    "Problem Solver",
    "Committed to Growth"
];

export function AboutSection() {
  return (
    <section id="about" className="py-20 md:py-32">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid md:grid-cols-5 gap-12 items-center">
            <div className="md:col-span-2">
                 {avatarImage && (
                    <div className="relative aspect-square rounded-xl overflow-hidden shadow-2xl shadow-primary/10 group">
                         <Image
                            src={avatarImage.imageUrl}
                            alt={avatarImage.description}
                            fill
                            className="object-cover group-hover:scale-105 transition-transform duration-500"
                            data-ai-hint={avatarImage.imageHint}
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-background/70 to-transparent"></div>
                    </div>
                )}
            </div>
          <div className="md:col-span-3">
            <h2 className="font-headline text-3xl md:text-4xl font-bold mb-4 transition-colors hover:text-primary">
              About <span className="text-primary">Me</span>
            </h2>
            <p className="text-muted-foreground text-lg mb-6">
              I am a motivated and disciplined engineering student with a strong passion for web development and software engineering. I believe in learning by doing and continuously improving my technical skills through projects, internships, and self-study. Despite challenges, I remain focused on my career goals and committed to becoming a capable and confident developer.
            </p>
            <div className="grid grid-cols-2 gap-4 mb-8">
                {strengths.map(strength => (
                    <div key={strength} className="flex items-center gap-3">
                        <CheckCircle className="h-5 w-5 text-primary"/>
                        <span className="font-medium text-foreground">{strength}</span>
                    </div>
                ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
