'use client';
import { useState } from 'react';
import Image from 'next/image';
import { notFound } from 'next/navigation';
import { tutors } from '@/lib/data';
import { Button } from '@/components/ui/button';
import { Calendar } from '@/components/ui/calendar';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { ReviewCard } from '@/components/review-card';
import { useToast } from "@/hooks/use-toast"
import { Star, BookOpenCheck, Award, Briefcase, MessageSquare, Calendar as CalendarIcon, Clock } from 'lucide-react';

export default function TutorProfilePage({ params }: { params: { id: string } }) {
  const [date, setDate] = useState<Date | undefined>(new Date());
  const [selectedTime, setSelectedTime] = useState<string | null>(null);
  const { toast } = useToast()

  const tutor = tutors.find((t) => t.id === params.id);

  if (!tutor) {
    notFound();
  }

  const handleBooking = () => {
    if (date && selectedTime) {
      toast({
        title: "Session Booked!",
        description: `Your session with ${tutor.name} on ${date.toLocaleDateString()} at ${selectedTime} has been confirmed.`,
        variant: "default",
      });
      setSelectedTime(null);
    } else {
      toast({
        title: "Booking Error",
        description: "Please select a date and time for your session.",
        variant: "destructive",
      });
    }
  }

  const availableTimes = ['09:00 AM', '11:00 AM', '02:00 PM', '04:00 PM'];

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-8">
          <Card>
            <CardContent className="p-6 flex flex-col md:flex-row items-start gap-6">
              <Image
                src={tutor.profileImage.imageUrl}
                alt={`Profile of ${tutor.name}`}
                width={150}
                height={150}
                className="rounded-full border-4 border-primary object-cover"
                data-ai-hint={tutor.profileImage.imageHint}
              />
              <div className="flex-1">
                <h1 className="text-3xl font-bold font-headline mb-2">{tutor.name}</h1>
                <p className="text-muted-foreground mb-4">{tutor.tagline}</p>
                <div className="flex items-center gap-4 mb-4">
                  <div className="flex items-center gap-1">
                    <Star className="h-5 w-5 text-yellow-400 fill-yellow-400" />
                    <span className="font-bold">{tutor.rating.toFixed(1)}</span>
                    <span className="text-sm text-muted-foreground">({tutor.reviews.length} reviews)</span>
                  </div>
                  <span className="text-2xl font-bold text-primary">${tutor.hourlyRate}/hr</span>
                </div>
                 <Button>
                    <MessageSquare className="mr-2 h-4 w-4" /> Message {tutor.name}
                 </Button>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2"><Briefcase className="text-primary"/> About Me</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground whitespace-pre-wrap">{tutor.bio}</p>
            </CardContent>
          </Card>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <Card>
              <CardHeader><CardTitle className="flex items-center gap-2"><BookOpenCheck className="text-primary"/> Subjects</CardTitle></CardHeader>
              <CardContent className="flex flex-wrap gap-2">
                {tutor.subjects.map(subject => <Badge key={subject}>{subject}</Badge>)}
              </CardContent>
            </Card>
            <Card>
              <CardHeader><CardTitle className="flex items-center gap-2"><Award className="text-primary"/> Qualifications</CardTitle></CardHeader>
              <CardContent>
                <ul className="list-disc list-inside text-muted-foreground space-y-1">
                  {tutor.qualifications.map(q => <li key={q}>{q}</li>)}
                </ul>
              </CardContent>
            </Card>
          </div>

          <Card>
            <CardHeader><CardTitle>Reviews</CardTitle></CardHeader>
            <CardContent className="space-y-4">
              {tutor.reviews.length > 0 ? (
                tutor.reviews.map(review => <ReviewCard key={review.id} review={review} />)
              ) : (
                <p className="text-muted-foreground text-center py-4">No reviews yet.</p>
              )}
            </CardContent>
          </Card>
        </div>
        
        <div className="lg:col-span-1">
          <Card className="sticky top-24">
            <CardHeader>
              <CardTitle className="flex items-center gap-2"><CalendarIcon className="text-primary"/> Book a Session</CardTitle>
            </CardHeader>
            <CardContent className="flex flex-col items-center">
              <Calendar
                mode="single"
                selected={date}
                onSelect={setDate}
                className="rounded-md border"
                disabled={(d) => d < new Date(new Date().setDate(new Date().getDate() - 1))}
              />
              <div className="w-full mt-4">
                <h3 className="font-semibold mb-2 text-center flex items-center justify-center gap-2"><Clock className="text-primary"/> Available Times</h3>
                <div className="grid grid-cols-2 gap-2">
                  {availableTimes.map(time => (
                    <Button 
                      key={time} 
                      variant={selectedTime === time ? "default" : "outline"}
                      onClick={() => setSelectedTime(time)}
                      className={selectedTime === time ? "bg-accent text-accent-foreground hover:bg-accent/90" : ""}
                    >
                      {time}
                    </Button>
                  ))}
                </div>
              </div>
              <Button size="lg" className="mt-6 w-full bg-accent text-accent-foreground hover:bg-accent/90" onClick={handleBooking}>
                Book Session
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
