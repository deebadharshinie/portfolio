
"use client";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Briefcase, Check } from "lucide-react";
import Image from "next/image";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { useImageModal } from "@/context/ImageModalContext";

const experiences = [
  {
    role: "Full Stack Developer Intern",
    company: "A Tech Company",
    period: "Dec 2025 – Jan 2026",
    logoId: "fullstack-intern-logo",
    description: "Completed a Full Stack Development internship, gaining hands-on experience in building and managing web applications.",
    responsibilities: [
      "Gained hands-on experience in building and managing web applications.",
      "Worked on both frontend and backend components.",
      "Improved skills in web technologies and problem-solving.",
      "Strengthened understanding of real-world software development workflows.",
    ],
  },
  {
    role: "Frontend Development Intern",
    company: "ParkQwik",
    period: "Jun-July 2025",
    logoId: "parkqwik-logo",
    description: "Contributing to the frontend development of a real-world application, focusing on UI/UX enhancements and feature implementation.",
    responsibilities: [
      "Developed and refined UI components using modern web technologies.",
      "Worked on improving website responsiveness and cross-browser compatibility.",
      "Collaborated with the development team in an Agile environment.",
      "Gained practical experience in professional development workflows.",
    ],
  },
  {
    role: "Frontend Development",
    company: "Hazzino Technology, Theni",
    period: "January 2025",
    logoId: "hazzino-logo",
    description: "Completed an intensive internship focused on foundational web development skills, including designing and building web pages from scratch.",
    responsibilities: [
      "Designed and developed static web pages using HTML and CSS.",
      "Learned best practices for webpage structure, layout, and styling.",
      "Improved understanding of responsive and user-centric design principles.",
      "Translated theoretical knowledge into practical web development tasks.",
    ],
  },
];

export function ExperienceSection() {
  const { openModal } = useImageModal();

  return (
    <section id="experience" className="py-12 md:py-20">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center mb-12">
          <h2 className="font-headline text-3xl md:text-4xl font-bold text-primary transition-colors">
            Work Experience
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto mt-4">
            My professional journey so far, highlighting my hands-on experience in web development.
          </p>
        </div>
        <div className="mx-auto max-w-4xl space-y-12">
          {experiences.map((exp, index) => {
            const logoImage = PlaceHolderImages.find(p => p.id === exp.logoId);
            return (
              <Card key={index} className="flex flex-col sm:flex-row gap-6 p-6 bg-secondary border-border/50 overflow-hidden transition-all duration-300 hover:border-primary/50 hover:shadow-2xl hover:shadow-primary/10">
                <div className="flex items-center justify-center w-20 h-20 shrink-0 bg-background rounded-lg border border-border">
                   {logoImage ? (
                        <div className="cursor-pointer" onClick={() => openModal(logoImage.imageUrl)}>
                          <Image
                            src={logoImage.imageUrl}
                            alt={`${exp.company} logo`}
                            width={48}
                            height={48}
                            className="rounded-md object-contain"
                            data-ai-hint={logoImage.imageHint}
                          />
                        </div>
                      ) : (
                        <Briefcase className="h-8 w-8 text-primary" />
                      )}
                </div>
                <div className="flex-1">
                    <div className="flex flex-col sm:flex-row justify-between sm:items-center mb-2">
                        <CardTitle className="font-headline text-xl text-primary">{exp.role}</CardTitle>
                        {exp.period && (
                            <Badge variant="outline" className="mt-2 sm:mt-0 border-primary/30 text-foreground bg-primary/20">{exp.period}</Badge>
                        )}
                    </div>
                    <CardDescription className="mb-4">{exp.company}</CardDescription>
                    <ul className="space-y-2">
                        {exp.responsibilities.map((resp, i) => (
                        <li key={i} className="flex items-start gap-3">
                            <Check className="h-4 w-4 mt-1 text-primary shrink-0"/>
                            <span className="text-muted-foreground text-sm">{resp}</span>
                        </li>
                        ))}
                    </ul>
                </div>
              </Card>
            )
          })}
        </div>
      </div>
    </section>
  );
}
