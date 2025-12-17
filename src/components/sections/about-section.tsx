
"use client";

import Image from "next/image";
import { CheckCircle } from "lucide-react";
import { Card } from "@/components/ui/card";
import { useImageModal } from "@/context/ImageModalContext";

const strengths = [
    "Motivated & Disciplined",
    "Continuous Learner",
    "Problem Solver",
    "Committed to Growth"
];

export function AboutSection() {
  const { openModal } = useImageModal();
  const imageUrl = "/about.png";

  return (
    <section id="about" className="py-20 md:py-32 bg-secondary">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid md:grid-cols-5 gap-12 items-center">
            <div className="md:col-span-2">
                <Card className="bg-background/50 p-2 shadow-2xl shadow-primary/10 group overflow-hidden">
                    <div className="relative w-full cursor-pointer" onClick={() => openModal(imageUrl)}>
                        <Image
                            src={imageUrl}
                            alt="A professional portrait of Deeba Dharshinie."
                            width={600}
                            height={400}
                            className="object-cover w-full h-auto group-hover:scale-105 transition-transform duration-500 rounded-md"
                            data-ai-hint="professional portrait"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-background/70 to-transparent"></div>
                    </div>
                </Card>
            </div>
          <div  id="about"className="md:col-span-3">
            <h2 className="font-headline text-3xl md:text-4xl font-bold mb-4 text-primary">
              About Me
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
