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
import { Star, BookOpenCheck, Award, Briefcase, MessageSquare, Calendar as CalendarIcon, Clock, Check } from 'lucide-react';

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
        title: "✓ Session Booked!",
        description: `Your session with ${tutor.name} on ${date.toLocaleDateString()} at ${selectedTime} has been confirmed.`,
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

  const availableTimes = ['09:00 AM', '11:00 AM', '02:00 PM', '04:00 PM', '05:00 PM', '07:00 PM'];

  return (
    <div className="bg-secondary/50">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
          <div className="lg:col-span-2 space-y-8">
            <Card className="overflow-hidden rounded-xl">
              <CardContent className="p-0">
                <div className="relative h-64 w-full">
                  <Image
                    src={tutor.profileImage.imageUrl}
                    alt={`Profile of ${tutor.name}`}
                    fill
                    className="object-cover object-center"
                    data-ai-hint={tutor.profileImage.imageHint}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                </div>
                <div className="p-6 relative -mt-20">
                  <div className='flex items-end gap-6'>
                    <Image
                        src={tutor.profileImage.imageUrl}
                        alt={`Profile of ${tutor.name}`}
                        width={128}
                        height={128}
                        className="rounded-full border-4 border-card object-cover"
                    />
                    <div className="flex-1 pb-4">
                      <h1 className="text-3xl font-bold font-headline tracking-tight">{tutor.name}</h1>
                      <p className="text-muted-foreground">{tutor.tagline}</p>
                       <div className="flex items-center gap-4 mt-2">
                        <div className="flex items-center gap-1 text-sm">
                          <Star className="h-5 w-5 text-yellow-400 fill-yellow-400" />
                          <span className="font-bold">{tutor.rating.toFixed(1)}</span>
                          <span className="text-muted-foreground">({tutor.reviews.length} reviews)</span>
                        </div>
                        <span className="text-2xl font-bold text-primary">${tutor.hourlyRate}/hr</span>
                      </div>
                    </div>
                  </div>
                   <Button size="lg" className="mt-4 w-full md:w-auto">
                      <MessageSquare className="mr-2 h-4 w-4" /> Message {tutor.name.split(' ')[0]}
                   </Button>
                </div>
              </CardContent>
            </Card>

            <Card className="rounded-xl">
              <CardHeader>
                <CardTitle className="flex items-center gap-3 text-2xl"><Briefcase className="text-primary"/> About Me</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground text-base leading-relaxed whitespace-pre-wrap">{tutor.bio}</p>
              </CardContent>
            </Card>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <Card className="rounded-xl">
                <CardHeader><CardTitle className="flex items-center gap-3"><BookOpenCheck className="text-primary"/> Subjects</CardTitle></CardHeader>
                <CardContent className="flex flex-wrap gap-2">
                  {tutor.subjects.map(subject => <Badge key={subject} className="text-sm py-1 px-3">{subject}</Badge>)}
                </CardContent>
              </Card>
              <Card className="rounded-xl">
                <CardHeader><CardTitle className="flex items-center gap-3"><Award className="text-primary"/> Qualifications</CardTitle></CardHeader>
                <CardContent>
                  <ul className="list-disc list-inside text-muted-foreground space-y-2 text-base">
                    {tutor.qualifications.map(q => <li key={q}>{q}</li>)}
                  </ul>
                </CardContent>
              </Card>
            </div>

            <Card className="rounded-xl">
              <CardHeader><CardTitle className='text-2xl'>Reviews</CardTitle></CardHeader>
              <CardContent className="space-y-6">
                {tutor.reviews.length > 0 ? (
                  tutor.reviews.map(review => <ReviewCard key={review.id} review={review} />)
                ) : (
                  <p className="text-muted-foreground text-center py-8">No reviews yet for {tutor.name.split(' ')[0]}.</p>
                )}
              </CardContent>
            </Card>
          </div>
          
          <div className="lg:col-span-1">
            <Card className="sticky top-24 rounded-xl shadow-lg">
              <CardHeader>
                <CardTitle className="flex items-center gap-3 text-2xl"><CalendarIcon className="text-primary"/> Book a Session</CardTitle>
              </CardHeader>
              <CardContent className="flex flex-col items-center">
                <Calendar
                  mode="single"
                  selected={date}
                  onSelect={setDate}
                  className="rounded-md border"
                  disabled={(d) => d < new Date(new Date().setDate(new Date().getDate() - 1))}
                />
                <div className="w-full mt-6">
                  <h3 className="font-semibold mb-3 text-center flex items-center justify-center gap-2"><Clock className="text-primary"/> Select a Time</h3>
                  <div className="grid grid-cols-2 gap-2">
                    {availableTimes.map(time => (
                      <Button 
                        key={time} 
                        variant={selectedTime === time ? "default" : "outline"}
                        onClick={() => setSelectedTime(time)}
                        className="font-semibold"
                      >
                        {time}
                        {selectedTime === time && <Check className="w-4 h-4 ml-2" />}
                      </Button>
                    ))}
                  </div>
                </div>
                <Button size="lg" className="mt-6 w-full font-bold text-base bg-accent text-accent-foreground hover:bg-accent/90" onClick={handleBooking}>
                  Book Session
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
