import Image from "next/image";
import { Card, CardContent } from "@/components/ui/card";
import { PlaceHolderImages } from "@/lib/placeholder-images";

const avatarImage = PlaceHolderImages.find(p => p.id === 'avatar');

export function AboutSection() {
  return (
    <section id="about" className="py-16 md:py-24 bg-secondary">
      <div className="container mx-auto px-4 md:px-6">
        <h2 className="mb-12 text-center font-headline text-3xl font-bold text-primary md:text-4xl">
          About Me
        </h2>
        <Card className="overflow-hidden shadow-lg transition-transform duration-300 hover:scale-105 hover:shadow-xl">
          <div className="grid md:grid-cols-3">
            <div className="md:col-span-1">
              {avatarImage && (
                <Image
                  src={avatarImage.imageUrl}
                  alt={avatarImage.description}
                  width={400}
                  height={400}
                  className="h-full w-full object-cover"
                  data-ai-hint={avatarImage.imageHint}
                />
              )}
            </div>
            <div className="md:col-span-2">
              <CardContent className="p-8 md:p-12">
                <p className="mb-4 text-base leading-relaxed text-muted-foreground md:text-lg">
                  I am a motivated and disciplined engineering student with a strong interest in web development and software engineering. I believe in learning by doing and continuously improving my technical skills through projects, internships, and self-study.
                </p>
                <p className="text-base leading-relaxed text-muted-foreground md:text-lg">
                  Despite challenges and external discouragement, I remain focused on my career goals and committed to becoming a capable and confident developer. I enjoy solving problems, building interfaces, and learning new technologies that can create real-world impact.
                </p>
              </CardContent>
            </div>
          </div>
        </Card>
      </div>
    </section>
  );
}
