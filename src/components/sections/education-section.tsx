import { Card, CardHeader, CardTitle, CardContent, CardDescription } from "@/components/ui/card";
import { GraduationCap } from "lucide-react";

const educationData = [
  {
    degree: "B.E. in Computer Science",
    institution: "Nadar Saraswati College of Engineering and Technology, Theni",
    period: "2023 – 2027",
    details: "CGPA: 8.7 (Up to 4th Semester)",
  },
  {
    degree: "Higher Secondary Certificate (HSC)",
    institution: "St. Agnes Girls Higher Secondary School, Theni",
    period: "2021 – 2023",
    details: "Percentage: 83.6%",
  },
  {
    degree: "Secondary School (SSLC)",
    institution: "St. Agnes Girls Higher Secondary School, Theni",
    period: "2016 – 2021",
    details: "Result: All Pass",
  },
];

export function EducationSection() {
  return (
    <section id="education" className="py-20 md:py-32 bg-secondary">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center mb-16">
            <h2 className="font-headline text-3xl md:text-4xl font-bold">
                My <span className="text-primary">Education</span>
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto mt-4">
                My academic journey has been foundational to my growth as a developer, providing me with strong theoretical knowledge and a passion for learning.
            </p>
        </div>

        <div className="relative max-w-3xl mx-auto">
          <div className="absolute left-1/2 top-0 h-full w-0.5 -translate-x-1/2 bg-border/50"></div>
          
          {educationData.map((edu, index) => (
            <div key={index} className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group">
                <div className="flex items-center justify-center w-1/2 md:w-2/5">
                  <Card className="w-full bg-background border-border/50 shadow-lg transition-all duration-300 group-hover:border-primary/50 group-hover:shadow-primary/10 group-hover:shadow-lg">
                    <CardHeader>
                      <div className="flex items-start justify-between">
                        <div>
                          <p className="font-semibold text-primary mb-1">{edu.period}</p>
                          <CardTitle className="font-headline text-lg leading-tight">{edu.degree}</CardTitle>
                        </div>
                      </div>
                    </CardHeader>
                    <CardContent>
                      <CardDescription>{edu.institution}</CardDescription>
                      <p className="mt-2 text-sm text-foreground font-medium">{edu.details}</p>
                    </CardContent>
                  </Card>
                </div>
                <div className="absolute left-1/2 -translate-x-1/2 -translate-y-4 md:translate-y-0 flex items-center justify-center">
                    <div className="h-4 w-4 rounded-full bg-primary ring-8 ring-secondary group-hover:ring-primary/20 transition-all duration-300"></div>
                </div>
                <div className="w-1/2 md:w-2/5"></div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
