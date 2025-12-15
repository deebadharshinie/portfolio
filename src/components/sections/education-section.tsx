import { Card, CardHeader, CardTitle, CardContent, CardDescription } from "@/components/ui/card";
import { GraduationCap } from "lucide-react";

const educationData = [
  {
    degree: "Bachelor of Engineering (B.E.) – Computer Science and Engineering",
    institution: "Nadar Saraswati College of Engineering and Technology, Theni",
    period: "2023 – 2027",
    details: "CGPA: 8.7 (Up to 4th Semester)",
  },
  {
    degree: "Higher Secondary Certificate (HSC)",
    institution: "St. Agnes Girls Higher Secondary School, Royappanpatty, Theni",
    period: "2021 – 2023",
    details: "Percentage: 83.6%",
  },
  {
    degree: "Secondary School Leaving Certificate (SSLC)",
    institution: "St. Agnes Girls Higher Secondary School, Royappanpatty, Theni",
    period: "2016 – 2021",
    details: "Result: All Pass",
  },
];

export function EducationSection() {
  return (
    <section id="education" className="py-16 md:py-24">
      <div className="container mx-auto px-4 md:px-6">
        <h2 className="mb-12 text-center font-headline text-3xl font-bold text-primary md:text-4xl">
          Education
        </h2>
        <div className="relative">
          <div className="absolute left-1/2 top-0 h-full w-0.5 -translate-x-1/2 bg-border"></div>
          <div className="space-y-12">
            {educationData.map((edu, index) => (
              <div key={index} className="relative">
                <div className="absolute left-1/2 top-4 h-4 w-4 -translate-x-1/2 rounded-full bg-primary ring-8 ring-background"></div>
                <Card className="md:w-5/12 lg:w-2/5 shadow-lg transition-transform duration-300 hover:scale-105 hover:shadow-xl"
                  style={{ marginLeft: index % 2 === 0 ? 'auto' : '8.333333%', marginRight: index % 2 === 0 ? '8.333333%' : 'auto' }}>
                  <CardHeader>
                    <div className="flex items-center justify-between">
                      <CardTitle className="font-headline text-xl">{edu.degree}</CardTitle>
                      <GraduationCap className="h-6 w-6 text-accent" />
                    </div>
                    <CardDescription>{edu.institution}</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <p className="font-semibold text-primary">{edu.period}</p>
                    <p className="text-muted-foreground">{edu.details}</p>
                  </CardContent>
                </Card>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
