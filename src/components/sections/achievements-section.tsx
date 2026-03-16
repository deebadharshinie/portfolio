
"use client";

import Image from "next/image";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Trophy, Star, Award, ShieldCheck, Feather } from "lucide-react";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { useImageModal } from "@/context/ImageModalContext";

const hackathonImage = PlaceHolderImages.find(p => p.id === 'hackathon-win');
const unstopImage = PlaceHolderImages.find(p => p.id === 'unstop-ranking');
const academicExcellenceImage = PlaceHolderImages.find(p => p.id === 'academic-excellence-award');
const poetryAwardImage = PlaceHolderImages.find(p => p.id === 'poetry-award');
const featuredAcademicAwardImage = PlaceHolderImages.find(p => p.id === 'featured-academic-award');

const certifications = [
  "Web Development", "Java", "HTML", "OOPs", "Generative AI", "SQL", "Python"
];

const featuredAchievement = {
  icon: <Award className="h-8 w-8 text-primary" />,
  title: "Top Academic Performer",
  image: featuredAcademicAwardImage,
  description: "Recognized for outstanding academic performance and consistent dedication to learning in the Computer Science Engineering program.",
};

const achievements = [
  {
    icon: <Trophy className="h-8 w-8 text-primary" />,
    title: "Hackathon Runner-up",
    image: hackathonImage,
    description: "Secured the runner-up position in the Nadar Saraswathi College of Engineering and Technology Intra-College Hackathon.",
  },
  {
    icon: <Star className="h-8 w-8 text-primary" />,
    title: "Unstop Rankings",
    image: unstopImage,
    description: "Achieved 1st rank at college level and a global rank of 17,648 (2025) through active participation in quizzes and hackathons.",
  },
  {
    icon: <Award className="h-8 w-8 text-primary" />,
    title: "Academic Excellence Award – 2025–26",
    image: academicExcellenceImage,
    description: "Received the Academic Excellence Award at Euphoria’26 for outstanding academic performance, achieving 9.22 and 8.64 GPA in Anna University examinations.",
  },
  {
    icon: <Feather className="h-8 w-8 text-primary" />,
    title: "State-Level Poetry Award",
    image: poetryAwardImage,
    description: "Honored with the Kavithai Award at the Kalvithiruvizha 2025 State-Level Poetry Competition for creative expression.",
  },
];

export function AchievementsSection() {
  const { openModal } = useImageModal();
  
  return (
    <section id="achievements" className="py-12 md:py-20">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center mb-12">
          <h2 className="font-headline text-3xl md:text-4xl font-bold text-primary">
            Achievements & Certifications
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto mt-4">
            A showcase of my competitive successes, academic awards, and certified skills.
          </p>
        </div>
        
        <div className="space-y-8">
          {featuredAchievement.image && (
            <Card key="featured" className="bg-secondary border-border/50 group overflow-hidden transition-all duration-300 hover:border-primary/50 hover:shadow-2xl hover:shadow-primary/10">
              <div className="aspect-video overflow-hidden relative cursor-pointer" onClick={() => openModal(featuredAchievement.image!.imageUrl)}>
                <Image
                  src={featuredAchievement.image.imageUrl}
                  alt={featuredAchievement.image.description}
                  fill
                  className="w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  data-ai-hint={featuredAchievement.image.imageHint}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-secondary via-secondary/70 to-transparent"></div>
              </div>
              <CardContent className="p-6 relative">
                <div className="absolute -top-8 right-6 p-3 bg-background rounded-full border border-primary/50">
                    {featuredAchievement.icon}
                </div>
                <CardTitle className="font-headline text-xl mb-2">{featuredAchievement.title}</CardTitle>
                <p className="text-muted-foreground text-sm">{featuredAchievement.description}</p>
              </CardContent>
            </Card>
          )}

          <div className="grid gap-8 md:grid-cols-2">
            {achievements.map((item, index) => (
              <Card key={index} className="bg-secondary border-border/50 group overflow-hidden transition-all duration-300 hover:border-primary/50 hover:shadow-2xl hover:shadow-primary/10">
                {item.image && (
                  <div className="aspect-video overflow-hidden relative cursor-pointer" onClick={() => openModal(item.image!.imageUrl)}>
                    <Image
                      src={item.image.imageUrl}
                      alt={item.image.description}
                      width={600}
                      height={338}
                      className="w-full object-cover transition-transform duration-500 group-hover:scale-105"
                      data-ai-hint={item.image.imageHint}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-secondary via-secondary/70 to-transparent"></div>
                  </div>
                )}
                <CardContent className="p-6 relative">
                  <div className="absolute -top-8 right-6 p-3 bg-background rounded-full border border-primary/50">
                      {item.icon}
                  </div>
                  <CardTitle className="font-headline text-xl mb-2">{item.title}</CardTitle>
                  <p className="text-muted-foreground text-sm">{item.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        <Card className="mt-12 bg-secondary border-border/50">
            <CardHeader className="flex flex-row items-center gap-4">
                <ShieldCheck className="h-8 w-8 text-primary" />
                <CardTitle className="font-headline text-2xl text-primary">Professional Certifications</CardTitle>
            </CardHeader>
            <CardContent>
                <p className="mb-4 text-muted-foreground">
                    I have earned multiple certifications from platforms like Unstop, Infosys Springboard, Coursera, and SoloLearn to validate my skills.
                </p>
                <div className="flex flex-wrap gap-2">
                    {certifications.map((cert) => (
                    <Badge key={cert} variant="outline" className="text-sm py-1 px-3 border-primary/30 text-foreground bg-primary/20 hover:bg-primary/30">
                        {cert}
                    </Badge>
                    ))}
                </div>
            </CardContent>
        </Card>
      </div>
    </section>
  );
}
