import Image from "next/image";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Trophy, Star, Award } from "lucide-react";
import { PlaceHolderImages } from "@/lib/placeholder-images";

const hackathonImage = PlaceHolderImages.find(p => p.id === 'hackathon-win');
const unstopImage = PlaceHolderImages.find(p => p.id === 'unstop-ranking');
const academicExcellenceImage = PlaceHolderImages.find(p => p.id === 'academic-excellence-award');

const certifications = [
  "Web Development", "Java", "HTML", "OOPs", "Generative AI"
];

export function AchievementsSection() {
  return (
    <section id="achievements" className="py-16 md:py-24 bg-secondary">
      <div className="container mx-auto px-4 md:px-6">
        <h2 className="mb-12 text-center font-headline text-3xl font-bold text-primary md:text-4xl">
          Achievements & Certifications
        </h2>
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          <Card className="flex flex-col shadow-lg">
            <CardHeader>
              <CardTitle className="flex items-center gap-3 font-headline text-2xl">
                <Trophy className="h-8 w-8 text-accent" />
                Hackathon
              </CardTitle>
            </CardHeader>
            <CardContent className="flex-grow">
              {hackathonImage && (
                <div className="mb-4 overflow-hidden rounded-lg">
                  <Image
                    src={hackathonImage.imageUrl}
                    alt={hackathonImage.description}
                    width={600}
                    height={400}
                    className="w-full object-cover transition-transform duration-300 hover:scale-105"
                    data-ai-hint={hackathonImage.imageHint}
                  />
                </div>
              )}
              <p className="mb-2 text-muted-foreground">
                <span className="font-semibold text-foreground">Runner-up</span> in Nadar Saraswathi College of Engineering and Technology Intra-College Hackathon.
              </p>
            </CardContent>
          </Card>

          <Card className="flex flex-col shadow-lg">
            <CardHeader>
              <CardTitle className="flex items-center gap-3 font-headline text-2xl">
                <Star className="h-8 w-8 text-accent" />
                Unstop Rankings
              </CardTitle>
            </CardHeader>
            <CardContent className="flex-grow">
              {unstopImage && (
                <div className="mb-4 overflow-hidden rounded-lg">
                  <Image
                    src={unstopImage.imageUrl}
                    alt={unstopImage.description}
                    width={600}
                    height={400}
                    className="w-full object-cover transition-transform duration-300 hover:scale-105"
                    data-ai-hint={unstopImage.imageHint}
                  />
                </div>
              )}
              <p className="text-muted-foreground">
                Participated in various quizzes and hackathons on Unstop, achieving <span className="font-semibold text-foreground">1st rank at college level</span> and <span className="font-semibold text-foreground">19718 global rank</span> (2025).
              </p>
            </CardContent>
          </Card>

          <Card className="flex flex-col shadow-lg">
            <CardHeader>
              <CardTitle className="flex items-center gap-3 font-headline text-2xl">
                <Award className="h-8 w-8 text-accent" />
                Academic Excellence
              </CardTitle>
            </CardHeader>
            <CardContent className="flex-grow">
              {academicExcellenceImage && (
                <div className="mb-4 overflow-hidden rounded-lg">
                  <Image
                    src={academicExcellenceImage.imageUrl}
                    alt={academicExcellenceImage.description}
                    width={600}
                    height={800}
                    className="w-full object-cover transition-transform duration-300 hover:scale-105"
                    data-ai-hint={academicExcellenceImage.imageHint}
                  />
                </div>
              )}
              <p className="mb-2 text-muted-foreground">
                Honored with the <span className="font-semibold text-foreground">Academic Excellence Award</span> for outstanding performance in the Anna University Examinations, securing 1st and 3rd position in I Year.
              </p>
            </CardContent>
          </Card>

          <Card className="flex flex-col shadow-lg lg:col-span-3">
            <CardHeader>
              <CardTitle className="font-headline text-2xl">Certifications</CardTitle>
            </CardHeader>
            <CardContent className="flex-grow">
              <p className="mb-4 text-muted-foreground">
                Earned multiple certifications from Unstop, Infosys Springboard, Coursera, SoloLearn, and other e-learning platforms.
              </p>
              <div className="flex flex-wrap gap-2">
                {certifications.map((cert) => (
                  <Badge key={cert} variant="secondary" className="text-sm">{cert}</Badge>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
}
