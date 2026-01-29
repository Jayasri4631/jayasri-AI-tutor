'use client';

import { useState, useMemo } from 'react';
import { TutorCard } from '@/components/tutor-card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { tutors as allTutors } from '@/lib/data';
import type { Tutor } from '@/lib/types';
import { Search } from 'lucide-react';

export default function Home() {
  const [tutors, setTutors] = useState<Tutor[]>(allTutors);
  const [subject, setSubject] = useState('');
  const [availability, setAvailability] = useState('all');

  const filteredTutors = useMemo(() => {
    return allTutors.filter((tutor) => {
      const subjectMatch = subject
        ? tutor.subjects.some((s) =>
            s.toLowerCase().includes(subject.toLowerCase())
          )
        : true;
      const availabilityMatch =
        availability === 'all' || tutor.availability.includes(availability as 'Weekdays' | 'Weekends');
      return subjectMatch && availabilityMatch;
    });
  }, [subject, availability]);

  return (
    <div className="container mx-auto px-4 py-12">
      <header className="text-center mb-16">
        <h1 className="text-4xl md:text-6xl font-bold font-headline mb-4 text-primary tracking-tight">
          Find Your Perfect Tutor
        </h1>
        <p className="text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto">
          Connect with expert tutors for any subject. Your journey to academic success starts here.
        </p>
      </header>

      <div className="mb-12 p-6 bg-card rounded-xl shadow-lg border border-border/50">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-end">
          <div className="space-y-2">
            <label htmlFor="subject" className="text-sm font-medium text-muted-foreground">
              What do you want to learn?
            </label>
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
              <Input
                id="subject"
                type="text"
                placeholder="e.g. Mathematics, History"
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
                className="pl-10 h-12 text-base"
              />
            </div>
          </div>
          <div className="space-y-2">
            <label htmlFor="availability" className="text-sm font-medium text-muted-foreground">
              Availability
            </label>
            <Select value={availability} onValueChange={setAvailability}>
              <SelectTrigger id="availability" className="w-full h-12 text-base">
                <SelectValue placeholder="Select availability" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Anytime</SelectItem>
                <SelectItem value="Weekdays">Weekdays</SelectItem>
                <SelectItem value="Weekends">Weekends</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <Button size="lg" className="w-full md:w-auto self-end h-12 text-base font-semibold">
            Search Tutors
          </Button>
        </div>
      </div>

      {filteredTutors.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
          {filteredTutors.map((tutor) => (
            <TutorCard key={tutor.id} tutor={tutor} />
          ))}
        </div>
      ) : (
        <div className="text-center py-20">
          <h2 className="text-2xl font-semibold mb-2">No Tutors Found</h2>
          <p className="text-muted-foreground">Try adjusting your search filters or browse all available tutors.</p>
        </div>
      )}
    </div>
  );
}
