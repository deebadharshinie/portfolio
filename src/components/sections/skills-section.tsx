import React from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Code2, Users, BrainCircuit, Clock, MessageSquare, Smartphone, Database, GitBranch, Cpu, ShieldCheck } from "lucide-react";

const technicalSkills = [
  { name: "HTML5, CSS, JavaScript", icon: <Code2 /> },
  { name: "Responsive Web Design", icon: <Smartphone /> },
  { name: "Frontend Development", icon: <Code2 /> },
  { name: "Java", icon: <Cpu /> },
  { name: "Python (Basics)", icon: <Cpu /> },
  { name: "SQL Fundamentals", icon: <Database /> },
  { name: "Firebase (Hosting & Auth)", icon: <ShieldCheck /> },
  { name: "Git & GitHub", icon: <GitBranch /> },
];

const softSkills = [
  { name: "Strong learning attitude", icon: <BrainCircuit /> },
  { name: "Team collaboration", icon: <Users /> },
  { name: "Problem-solving mindset", icon: <BrainCircuit /> },
  { name: "Time management", icon: <Clock /> },
  { name: "Clear communication", icon: <MessageSquare /> },
];

export function SkillsSection() {
  return (
    <section id="skills" className="py-16 md:py-24 bg-secondary">
      <div className="container mx-auto px-4 md:px-6">
        <h2 className="mb-12 text-center font-headline text-3xl font-bold text-primary md:text-4xl">
          Skills
        </h2>
        <div className="grid gap-8 md:grid-cols-2">
          <Card className="shadow-lg">
            <CardHeader>
              <CardTitle className="font-headline text-2xl">Technical Skills</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex flex-wrap gap-2">
                {technicalSkills.map((skill) => (
                  <Badge key={skill.name} variant="default" className="flex items-center gap-2 py-1.5 px-3 text-sm bg-primary/90">
                    {React.cloneElement(skill.icon, { className: "h-4 w-4" })}
                    {skill.name}
                  </Badge>
                ))}
              </div>
            </CardContent>
          </Card>
          <Card className="shadow-lg">
            <CardHeader>
              <CardTitle className="font-headline text-2xl">Soft Skills</CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="space-y-3">
                {softSkills.map((skill) => (
                  <li key={skill.name} className="flex items-center gap-3 text-muted-foreground">
                     {React.cloneElement(skill.icon, { className: "h-5 w-5 text-accent" })}
                    <span className="text-foreground">{skill.name}</span>
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
}
