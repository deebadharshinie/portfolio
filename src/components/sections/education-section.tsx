import { Card, CardHeader, CardTitle, CardContent, CardDescription } from "@/components/ui/card";
import { GraduationCap, School, BookOpen } from "lucide-react";

const educationData = [
  {
    degree: "B.E. in Computer Science",
    institution: "Nadar Saraswati College of Engineering and Technology, Theni",
    period: "2023 – 2027",
    details: "CGPA: 8.7 (Up to 4th Semester)",
    icon: <GraduationCap className="h-8 w-8 text-primary" />,
  },
  {
    degree: "Higher Secondary Certificate (HSC)",
    institution: "St. Agnes Girls Higher Secondary School, Theni",
    period: "2021 – 2023",
    details: "Percentage: 83.6%",
    icon: <School className="h-8 w-8 text-primary" />,
  },
  {
    degree: "Secondary School (SSLC)",
    institution: "St. Agnes Girls Higher Secondary School, Theni",
    period: "2016 – 2021",
    details: "Result: All Pass",
    icon: <BookOpen className="h-8 w-8 text-primary" />,
  },
];

export function EducationSection() {
  return (
    <section id="education" className="py-20 md:py-32 bg-secondary">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center mb-16">
            <h2 className="font-headline text-3xl md:text-4xl font-bold transition-colors hover:text-primary">
                My <span className="text-primary">Education</span>
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto mt-4">
                My academic journey has been foundational to my growth as a developer, providing me with strong theoretical knowledge and a passion for learning.
            </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {educationData.map((edu, index) => (
            <Card key={index} className="bg-background border-border/50 text-center flex flex-col items-center p-6 transition-all duration-300 hover:border-primary/50 hover:shadow-lg hover:shadow-primary/10">
              <div className="p-4 bg-primary/10 rounded-full mb-4">
                {edu.icon}
              </div>
              <CardHeader className="p-0">
                <p className="font-semibold text-primary mb-1 text-sm">{edu.period}</p>
                <CardTitle className="font-headline text-lg leading-tight">{edu.degree}</CardTitle>
              </CardHeader>
              <CardContent className="p-0 mt-2 flex-grow flex flex-col justify-center">
                <CardDescription className="text-sm">{edu.institution}</CardDescription>
                <p className="mt-2 text-sm text-foreground font-medium">{edu.details}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
