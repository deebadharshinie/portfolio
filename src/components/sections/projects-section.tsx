
"use client";

import Image from "next/image";
import Link from "next/link";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Github, Globe } from "lucide-react";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { Badge } from "@/components/ui/badge";
import { useImageModal } from "@/context/ImageModalContext";


const projects = [
  {
    id: "project-ai-grievance-redressal",
    title: "AI Grievance Redressal System",
    description: "An AI-powered system to automate and streamline the process of handling grievances, improving efficiency and response times.",
    tags: ["AI", "Machine Learning", "Next.js", "Python"],
    github: "https://github.com/deebadharshinie/Ai-Grivence-Redressal-System.git",
    live: "https://ai-grievance-rs3a.onrender.com/",
  },
  {
    id: "project-grocery-app",
    title: "Grocery Application",
    description: "A mobile-first grocery shopping application to browse and purchase items, designed for a seamless user experience.",
    tags: ["React Native", "Mobile App", "eCommerce"],
    github: "https://github.com/deebadharshinie/Grocery-Application.git",
    live: "https://groceryapplications.netlify.app",
  },
  {
    id: "project-translation-system",
    title: "Audio Video Translation and Image description",
    description: "An advanced system for translating English audio and video content into multiple languages and generating image descriptions using Machine Learning and Deep Learning models.",
    tags: ["Machine Learning", "Deep Learning", "AI", "Python"],
    github: "https://github.com/deebadharshinie/audio-video-translation",
  },
  {
    id: "project-parkqwik",
    title: "ParkQwik Web Application",
    description: "A seamless web app to help users recharge their FASTag and find nearby parking, providing a fast, convenient, and time-saving solution.",
    tags: ["React", "Firebase", "Web App", "UI/UX"],
    github: "https://github.com/deebadharshinie/parqwiq.git",
  },
  {
    id: "project-campus-connect",
    title: "Campus Connect",
    description: "A social platform for students to connect with peers, share notes, and stay updated on college events and announcements.",
    tags: ["Next.js", "Social Networking", "Student Life"],
    github: "https://github.com/Akshaya-Shri/campusconnect",
  },
  {
    id: "project-event-scheduler",
    title: "Event Scheduler App",
    description: "A responsive calendar and event management system designed for intuitive scheduling, reminders, and organization.",
    tags: ["React", "Calendar API", "State Management"],
    github: "https://github.com/Akshaya-Shri/studio",
  },
  {
    id: "project-healthcare-access",
    title: "Healthcare Access Transformation",
    description: "A project aimed at improving healthcare access in underserved areas by connecting users with essential medical resources through technology.",
    tags: ["Social Impact", "Next.js", "Healthcare"],
    github: "https://github.com/deebadharshinie/mediconnect",
  },
];

export function ProjectsSection() {
  const { openModal } = useImageModal();

  return (
    <section id="projects" className="py-12 md:py-20">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center mb-12">
          <h2 className="font-headline text-3xl md:text-4xl font-bold text-primary transition-colors">
            Featured Projects
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto mt-4">
            Here are some of the projects I've worked on, showcasing my skills in turning ideas into functional applications.
          </p>
        </div>
        <div className="grid gap-8 sm:grid-cols-1 lg:grid-cols-2">
          {projects.map((project: any) => {
            const image = PlaceHolderImages.find(p => p.id === project.id);
            return (
              <Card key={project.id} className="bg-secondary border-border/50 group overflow-hidden transition-all duration-300 hover:border-primary/50 hover:shadow-2xl hover:shadow-primary/10">
                <div className="grid md:grid-cols-2">
                    <div className="relative aspect-video md:aspect-auto overflow-hidden cursor-pointer" onClick={() => image && openModal(image.imageUrl)}>
                        {image && (
                            <Image
                                src={image.imageUrl}
                                alt={image.description}
                                fill
                                className="object-contain transition-transform duration-500 group-hover:scale-105 p-4"
                                data-ai-hint={image.imageHint}
                            />
                        )}
                        <div className="absolute inset-0 bg-gradient-to-t from-secondary via-secondary/70 to-transparent md:bg-gradient-to-l"></div>
                    </div>
                    <div className="flex flex-col p-6">
                        <CardHeader className="p-0 mb-4">
                            <CardTitle className="font-headline text-xl text-primary">{project.title}</CardTitle>
                            <CardDescription className="text-muted-foreground/80 text-sm mt-2">{project.description}</CardDescription>
                        </CardHeader>
                        <CardContent className="p-0 flex-grow">
                            <div className="flex flex-wrap gap-2 mb-4">
                                {project.tags.map((tag: string) => (
                                    <Badge key={tag} variant="secondary" className="bg-background border border-border">{tag}</Badge>
                                ))}
                            </div>
                        </CardContent>
                        <div className="flex justify-center gap-3 mt-4">
                            <Button variant="ghost" size="sm" asChild className="hover:bg-accent hover:text-primary">
                                <Link href={project.github} target="_blank">
                                <Github className="mr-2 h-4 w-4" />
                                GitHub
                                </Link>
                            </Button>
                            {project.live && (
                                <Button variant="ghost" size="sm" asChild className="hover:bg-accent hover:text-primary">
                                    <Link href={project.live} target="_blank">
                                    <Globe className="mr-2 h-4 w-4" />
                                    Live Demo
                                    </Link>
                                </Button>
                            )}
                        </div>
                    </div>
                </div>
              </Card>
            )
          })}
        </div>
      </div>
    </section>
  );
}
