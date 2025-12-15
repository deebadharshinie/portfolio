import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Briefcase } from "lucide-react";
import Image from "next/image";
import { PlaceHolderImages } from "@/lib/placeholder-images";

const experiences = [
  {
    role: "Frontend Development Intern",
    company: "PARKQwik",
    period: "Ongoing",
    logo: "parkqwik-logo",
    description: "Worked as a Frontend Development Intern, gaining hands-on experience in building and improving user interfaces for real-world applications.",
    responsibilities: [
      "Developed UI components using HTML, CSS, and JavaScript",
      "Worked on improving usability and responsiveness",
      "Understood real-world development workflows",
      "Collaborated with team members on feature implementation",
      "Gained practical exposure to frontend development in a professional environment",
    ],
  },
  {
    role: "Web Development Intern",
    company: "Hazzino Technology, Theni",
    period: "January 2025",
    logo: null,
    description: "Completed a web development internship focused on frontend fundamentals and webpage creation.",
    responsibilities: [
      "Designed and developed web pages using HTML and CSS",
      "Gained hands-on experience in frontend development",
      "Learned webpage structure, layout, and styling best practices",
      "Improved understanding of responsive and user-friendly design",
      "Applied theoretical knowledge to real-world web development tasks",
    ],
  },
];

export function ExperienceSection() {
  return (
    <section id="experience" className="py-16 md:py-24">
      <div className="container mx-auto px-4 md:px-6">
        <h2 className="mb-12 text-center font-headline text-3xl font-bold text-primary md:text-4xl">
          Experience
        </h2>
        <div className="mx-auto max-w-3xl space-y-8">
          {experiences.map((exp, index) => {
            const logoImage = exp.logo ? PlaceHolderImages.find(p => p.id === exp.logo) : null;
            return (
              <Card key={index} className="shadow-lg transition-transform duration-300 hover:scale-105 hover:shadow-xl">
                <CardHeader>
                  <div className="flex flex-col items-start gap-2 sm:flex-row sm:items-center sm:justify-between">
                    <div className="flex items-center gap-3">
                      {logoImage ? (
                        <Image
                          src={logoImage.imageUrl}
                          alt={`${exp.company} logo`}
                          width={40}
                          height={40}
                          className="rounded-full"
                          data-ai-hint={logoImage.imageHint}
                        />
                      ) : (
                        <Briefcase className="h-8 w-8 text-accent" />
                      )}
                      <CardTitle className="font-headline text-2xl">{exp.role}</CardTitle>
                    </div>
                    <Badge variant="outline">{exp.period}</Badge>
                  </div>
                  <CardDescription className="pt-1 text-base">{exp.company}</CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="mb-4 text-muted-foreground">{exp.description}</p>
                  <ul className="list-disc space-y-2 pl-5 text-muted-foreground">
                    {exp.responsibilities.map((resp, i) => (
                      <li key={i}>{resp}</li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            )
          })}
        </div>
      </div>
    </section>
  );
}