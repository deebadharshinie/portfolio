
import React from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Code2,
  Users,
  BrainCircuit,
  Clock,
  Database,
  GitBranch,
  Cpu,
  ShieldCheck,
  Smartphone,
  Settings,
  Layers,
  Component,
  Server,
  Trophy,
} from "lucide-react";

const skillsData = {
  technical: [
    { name: "HTML5 & CSS3", icon: <Code2 />, level: "Advanced" },
    { name: "JavaScript (ES6+)", icon: <Code2 />, level: "Intermediate" },
    { name: "React & Next.js", icon: <Code2 />, level: "Intermediate" },
    { name: "Java", icon: <Cpu />, level: "Intermediate" },
    { name: "Python", icon: <Cpu />, level: "Beginner" },
    { name: "SQL & Databases", icon: <Database />, level: "Intermediate" },
    { name: "Git & GitHub", icon: <GitBranch />, level: "Intermediate" },
    { name: "Firebase", icon: <ShieldCheck />, level: "Intermediate" },
    { name: "Responsive Design", icon: <Smartphone />, level: "Advanced" },
    { name: "API Integration", icon: <Settings />, level: "Intermediate" },
  ],
  soft: [
    { name: "Growth Mindset", icon: <BrainCircuit />, description: "Eager to learn and adapt to new challenges." },
    { name: "Team Collaboration", icon: <Users />, description: "Effective in both team-based and independent work." },
    { name: "Problem Solving", icon: <BrainCircuit />, description: "Analytical approach to identifying and solving issues." },
    { name: "Time Management", icon: <Clock />, description: "Organized and efficient in managing tasks and deadlines." },
  ],
  additional: [
    { name: "Prompt Engineering & AI Tools", icon: <BrainCircuit /> },
    { name: "AI-Powered Full Stack Development", icon: <Code2 /> },
    { name: "MERN Stack Development", icon: <Layers /> },
    { name: "Frontend Architecture", icon: <Component /> },
    { name: "Deployment & Hosting", icon: <Server /> },
    { name: "Project Development & Hackathons", icon: <Trophy /> },
  ],
};

export function SkillsSection() {
  return (
    <section id="skills" className="py-12 md:py-20 bg-secondary">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center mb-12">
          <h2 className="font-headline text-3xl md:text-4xl font-bold text-primary transition-colors">
            My Skills & Expertise
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto mt-4">
            A snapshot of the programming languages, tools, and professional attributes I bring to the table.
          </p>
        </div>
        <div className="grid gap-8 lg:grid-cols-3">
          {/* Technical Skills */}
          <Card className="bg-background border-border/50 lg:col-span-2">
            <CardHeader>
              <CardTitle className="font-headline text-2xl text-primary">Technical Skills</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-6">
                {skillsData.technical.map((skill) => (
                  <div key={skill.name} className="flex items-center gap-3 group">
                    <div className="p-2 bg-secondary rounded-md border border-transparent group-hover:border-primary transition-colors">
                      {React.cloneElement(skill.icon, { className: "h-6 w-6 text-primary" })}
                    </div>
                    <div>
                      <h4 className="font-semibold text-foreground">{skill.name}</h4>
                      <p className="text-sm text-muted-foreground">{skill.level}</p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          <div className="flex flex-col gap-8">
            {/* Soft Skills */}
            <Card className="bg-background border-border/50">
              <CardHeader>
                <CardTitle className="font-headline text-2xl text-primary">Soft Skills</CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-5">
                  {skillsData.soft.map((skill) => (
                    <li key={skill.name} className="flex items-start gap-3 group">
                       <div className="p-2 bg-secondary rounded-md border border-transparent group-hover:border-primary transition-colors">
                        {React.cloneElement(skill.icon, { className: "h-5 w-5 text-primary" })}
                       </div>
                      <div>
                        <h4 className="font-semibold text-foreground">{skill.name}</h4>
                        <p className="text-sm text-muted-foreground">{skill.description}</p>
                      </div>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
            
            {/* Additional Expertise */}
            <Card className="bg-background border-border/50">
              <CardHeader>
                  <CardTitle className="font-headline text-2xl text-primary">Additional Expertise</CardTitle>
              </CardHeader>
              <CardContent>
                  <ul className="space-y-5">
                      {skillsData.additional.map((skill) => (
                          <li key={skill.name} className="flex items-start gap-3 group">
                            <div className="p-2 bg-secondary rounded-md border border-transparent group-hover:border-primary transition-colors">
                              {React.cloneElement(skill.icon, { className: "h-5 w-5 text-primary" })}
                            </div>
                              <div>
                                <h4 className="font-semibold text-foreground">{skill.name}</h4>
                              </div>
                          </li>
                      ))}
                  </ul>
              </CardContent>
            </Card>
          </div>

        </div>
      </div>
    </section>
  );
}
