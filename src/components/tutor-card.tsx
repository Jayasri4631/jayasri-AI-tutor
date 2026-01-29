import Link from 'next/link';
import Image from 'next/image';
import type { Tutor } from '@/lib/types';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Star, BookOpenCheck, ArrowRight } from 'lucide-react';

type TutorCardProps = {
  tutor: Tutor;
};

export function TutorCard({ tutor }: TutorCardProps) {
  return (
    <Link href={`/tutors/${tutor.id}`} className="group block">
      <Card className="h-full flex flex-col transition-all duration-300 ease-in-out hover:shadow-2xl hover:-translate-y-2 rounded-xl overflow-hidden border-border/50">
        <div className="relative h-48 w-full">
          <Image
            src={tutor.profileImage.imageUrl}
            alt={`Profile picture of ${tutor.name}`}
            fill
            className="object-cover"
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            data-ai-hint={tutor.profileImage.imageHint}
          />
        </div>
        <CardHeader>
          <CardTitle className="font-headline text-xl tracking-tight">{tutor.name}</CardTitle>
          <CardDescription className="line-clamp-2 text-sm">{tutor.tagline}</CardDescription>
        </CardHeader>
        <CardContent className="flex-grow space-y-4">
           <div className="flex items-center gap-2">
             <BookOpenCheck className="h-5 w-5 text-primary flex-shrink-0" />
            <div className="flex flex-wrap gap-2">
              {tutor.subjects.slice(0, 2).map((subject) => (
                <Badge key={subject} variant="secondary">
                  {subject}
                </Badge>
              ))}
              {tutor.subjects.length > 2 && (
                <Badge variant="secondary">+{tutor.subjects.length - 2}</Badge>
              )}
            </div>
          </div>
          <div className="flex items-center gap-2">
            <Star className="h-5 w-5 text-yellow-400 fill-yellow-400 flex-shrink-0" />
            <span className="font-bold text-sm">{tutor.rating.toFixed(1)}</span>
            <span className="text-sm text-muted-foreground">({tutor.reviews.length} reviews)</span>
          </div>
        </CardContent>
        <CardFooter className="p-4 bg-secondary/50">
          <div className="flex justify-between items-center w-full">
             <p className="text-lg font-bold text-primary">${tutor.hourlyRate}<span className="text-sm font-normal text-muted-foreground">/hr</span></p>
            <Button variant="link" className="text-primary font-semibold">
              View Profile
              <ArrowRight className="h-4 w-4 ml-1 transition-transform group-hover:translate-x-1" />
            </Button>
          </div>
        </CardFooter>
      </Card>
    </Link>
  );
}
