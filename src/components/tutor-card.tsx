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
    <Link href={`/tutors/${tutor.id}`} className="group">
      <Card className="h-full flex flex-col transition-all duration-300 hover:shadow-xl hover:-translate-y-1">
        <CardHeader className="flex flex-row items-center gap-4">
          <Image
            src={tutor.profileImage.imageUrl}
            alt={`Profile picture of ${tutor.name}`}
            width={80}
            height={80}
            className="rounded-full border-2 border-primary"
            data-ai-hint={tutor.profileImage.imageHint}
          />
          <div className="flex-1">
            <CardTitle className="font-headline text-xl">{tutor.name}</CardTitle>
            <CardDescription className="line-clamp-2">{tutor.tagline}</CardDescription>
          </div>
        </CardHeader>
        <CardContent className="flex-grow space-y-4">
          <div className="flex items-center gap-2">
            <BookOpenCheck className="h-5 w-5 text-primary" />
            <div className="flex flex-wrap gap-1">
              {tutor.subjects.map((subject) => (
                <Badge key={subject} variant="secondary">
                  {subject}
                </Badge>
              ))}
            </div>
          </div>
          <div className="flex items-center gap-2">
            <Star className="h-5 w-5 text-yellow-400 fill-yellow-400" />
            <span className="font-semibold">{tutor.rating.toFixed(1)}</span>
            <span className="text-sm text-muted-foreground">({tutor.reviews.length} reviews)</span>
          </div>
        </CardContent>
        <CardFooter>
          <Button variant="ghost" className="w-full justify-between">
            View Profile
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </Button>
        </CardFooter>
      </Card>
    </Link>
  );
}
