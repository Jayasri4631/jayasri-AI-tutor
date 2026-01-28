import type { ImagePlaceholder } from './placeholder-images';

export type Review = {
  id: string;
  name: string;
  avatarUrl: string;
  rating: number;
  comment: string;
};

export type Tutor = {
  id: string;
  name: string;
  profileImage: ImagePlaceholder;
  tagline: string;
  bio: string;
  subjects: string[];
  qualifications: string[];
  rating: number;
  reviews: Review[];
  hourlyRate: number;
  availability: ('Weekdays' | 'Weekends')[];
};

export type Message = {
  id: string;
  sender: 'user' | 'tutor';
  text: string;
  timestamp: string;
  avatarUrl: string;
};

export type Conversation = {
  id: string;
  tutorId: string;
  tutorName: string;
  tutorAvatarUrl: string;
  lastMessage: string;
  messages: Message[];
};

export type AppUser = {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  isTutor: boolean;
};
