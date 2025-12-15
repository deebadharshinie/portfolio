import Image from "next/image";
import Link from "next/link";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Github, ExternalLink } from "lucide-react";
import { PlaceHolderImages } from "@/lib/placeholder-images";

const projects = [
  {
    id: "project-translation-system",
    title: "Translation System",
    description: "Translation of English audio and video content into multiple languages using Machine Learning (ML) and Deep Learning (DL) models.",
  },
  {
    id: "project-parkqwik",
    title: "ParkQwik Web Application",
    description: "The ParkQwik Web App helps users recharge FASTag seamlessly and find nearby parking locations, providing a fast, convenient, and time-saving solution.",
  },
  {
    id: "project-event-scheduler",
    title: "Event Scheduler App",
    description: "A responsive calendar and event management system for scheduling and reminders.",
  },
  {
    id: "project-healthcare-access",
    title: "Healthcare Access Transformation Project",
    description: "This project aims to improve healthcare access in underserved communities by using technology to connect users with essential medical resources.",
  },
];

export function ProjectsSection() {
  return (
    <section id="projects" className="py-16 md:py-24">
      <div className="container mx-auto px-4 md:px-6">
        <h2 className="mb-12 text-center font-headline text-3xl font-bold text-primary md:text-4xl">
          Projects
        </h2>
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-2">
          {projects.map((project) => {
            const image = PlaceHolderImages.find(p => p.id === project.id);
            return (
              <Card key={project.id} className="flex flex-col overflow-hidden shadow-lg transition-transform duration-300 hover:-translate-y-2">
                {image && (
                    <div className="overflow-hidden">
                        <Image
                            src={image.imageUrl}
                            alt={image.description}
                            width={600}
                            height={400}
                            className="w-full object-cover"
                            data-ai-hint={image.imageHint}
                        />
                    </div>
                )}
                <CardHeader>
                  <CardTitle className="font-headline text-2xl">{project.title}</CardTitle>
                </CardHeader>
                <CardContent className="flex-grow">
                  <p className="text-muted-foreground">{project.description}</p>
                </CardContent>
                <CardFooter className="flex justify-end gap-2">
                  <Button variant="ghost" size="icon" asChild>
                    <Link href="#" aria-label="GitHub repository">
                      <Github className="h-5 w-5" />
                    </Link>
                  </Button>
                  <Button variant="outline" asChild>
                    <Link href="#">
                      Live Demo <ExternalLink className="ml-2 h-4 w-4" />
                    </Link>
                  </Button>
                </CardFooter>
              </Card>
            )
          })}
        </div>
      </div>
    </section>
  );
}
