import type { Tutor, Review, Conversation } from '@/lib/types';
import { PlaceHolderImages } from '@/lib/placeholder-images';

const getImage = (id: string) => {
  const image = PlaceHolderImages.find((img) => img.id === id);
  if (!image) {
    // Fallback to a default image if not found
    const fallback = PlaceHolderImages.find((img) => img.id === 'user-avatar');
    if(fallback) return fallback;
    throw new Error(`Image with id ${id} not found and fallback is missing.`);
  }
  return image;
};

const reviews: Review[] = [
  { id: 'review-1', name: 'Alex Johnson', avatarUrl: getImage('reviewer-1').imageUrl, rating: 5, comment: 'Evelyn is an amazing tutor! She explains complex topics in a simple way.' },
  { id: 'review-2', name: 'Maria Garcia', avatarUrl: getImage('reviewer-2').imageUrl, rating: 4, comment: 'Great session. Looking forward to the next one.' },
  { id: 'review-3', name: 'Kenji Tanaka', avatarUrl: getImage('reviewer-3').imageUrl, rating: 5, comment: 'Marcus is very knowledgeable and patient. Highly recommended.' },
  { id: 'review-4', name: 'Fatima Al-Jamil', avatarUrl: getImage('reviewer-4').imageUrl, rating: 5, comment: 'Helped me ace my exam! Thank you!' },
];

export const tutors: Tutor[] = [
  {
    id: '1',
    name: 'Dr. Evelyn Reed',
    profileImage: getImage('tutor-1'),
    tagline: 'PhD in Physics with 10+ years of teaching experience.',
    bio: 'I am passionate about making science accessible and engaging for all students. My teaching philosophy is centered on building a strong conceptual understanding before diving into complex problem-solving. I have helped hundreds of students improve their grades and develop a love for physics.',
    subjects: ['Physics', 'Mathematics', 'Calculus'],
    qualifications: ['PhD in Physics, MIT', 'M.S. in Applied Mathematics', 'Certified Teacher'],
    rating: 4.9,
    reviews: [reviews[0], reviews[1]],
    hourlyRate: 75,
    availability: ['Weekdays'],
  },
  {
    id: '2',
    name: 'Marcus Hayes',
    profileImage: getImage('tutor-2'),
    tagline: 'Award-winning historian and writer.',
    bio: 'History is a story waiting to be told, and I love helping students discover its most fascinating chapters. My sessions are interactive, filled with debates, primary source analysis, and connections to the present day. Let\'s explore the past together!',
    subjects: ['History', 'Literature', 'Writing'],
    qualifications: ['M.A. in History, Oxford University', 'Published Author', '15 years of tutoring experience'],
    rating: 4.8,
    reviews: [reviews[2], reviews[3]],
    hourlyRate: 60,
    availability: ['Weekends'],
  },
  {
    id: '3',
    name: 'Sofia Chen',
    profileImage: getImage('tutor-3'),
    tagline: 'Biochemist dedicated to student success.',
    bio: 'I specialize in demystifying biology and chemistry. From molecules to ecosystems, I provide clear, step-by-step guidance to help you master challenging subjects. My goal is to build your confidence and critical thinking skills.',
    subjects: ['Biology', 'Chemistry', 'Biochemistry'],
    qualifications: ['PhD in Biochemistry, Stanford', 'Postdoctoral Researcher', 'TA Excellence Award'],
    rating: 5.0,
    reviews: [],
    hourlyRate: 80,
    availability: ['Weekdays', 'Weekends'],
  },
  {
    id: '4',
    name: 'David Miller',
    profileImage: getImage('tutor-4'),
    tagline: 'Professional programmer and coding mentor.',
    bio: 'Let\'s build something amazing together. I teach popular programming languages like Python and JavaScript, focusing on real-world projects and clean coding practices. Perfect for beginners and those looking to advance their skills.',
    subjects: ['Python', 'JavaScript', 'Web Development'],
    qualifications: ['Senior Software Engineer at TechCorp', 'B.S. in Computer Science', 'Agile Certified'],
    rating: 4.9,
    reviews: [],
    hourlyRate: 90,
    availability: ['Weekends'],
  },
  {
    id: '5',
    name: 'Chloe Dubois',
    profileImage: getImage('tutor-5'),
    tagline: 'Fluent in French, Spanish, and English.',
    bio: 'Learning a new language is an adventure. I create a supportive and immersive environment to help you become a confident speaker. We\'ll practice conversation, grammar, and cultural nuances through fun and engaging activities.',
    subjects: ['French', 'Spanish'],
    qualifications: ['Native French Speaker', 'DELE C2 Certified (Spanish)', 'Degree in Linguistics'],
    rating: 4.7,
    reviews: [],
    hourlyRate: 50,
    availability: ['Weekdays'],
  },
  {
    id: '6',
    name: 'Ben Carter',
    profileImage: getImage('tutor-6'),
    tagline: 'Test prep expert for SAT and ACT.',
    bio: 'I provide targeted strategies and extensive practice to help you achieve your best score on standardized tests. We will work on time management, question analysis, and building core skills in all test sections. Your dream score is within reach!',
    subjects: ['SAT Prep', 'ACT Prep', 'Algebra'],
    qualifications: ['99th Percentile Scorer', '10+ years of Test Prep Experience', 'Trained by major test prep companies'],
    rating: 4.9,
    reviews: [],
    hourlyRate: 100,
    availability: ['Weekdays', 'Weekends'],
  },
];

export const conversations: Conversation[] = [
  {
    id: 'conv-1',
    tutorId: '1',
    tutorName: 'Dr. Evelyn Reed',
    tutorAvatarUrl: getImage('tutor-1').imageUrl,
    lastMessage: 'Sounds great! I will see you on Wednesday.',
    messages: [
      { id: 'msg-1', sender: 'user', text: 'Hi Dr. Reed, I\'d like to book a session for next week.', timestamp: '10:00 AM', avatarUrl: getImage('user-avatar').imageUrl },
      { id: 'msg-2', sender: 'tutor', text: 'Of course! I have availability on Wednesday at 4 PM. Does that work for you?', timestamp: '10:01 AM', avatarUrl: getImage('tutor-1').imageUrl },
      { id: 'msg-3', sender: 'user', text: 'Yes, that works perfectly. Thank you!', timestamp: '10:02 AM', avatarUrl: getImage('user-avatar').imageUrl },
      { id: 'msg-4', sender: 'tutor', text: 'Sounds great! I will see you on Wednesday.', timestamp: '10:03 AM', avatarUrl: getImage('tutor-1').imageUrl },
    ]
  },
  {
    id: 'conv-2',
    tutorId: '2',
    tutorName: 'Marcus Hayes',
    tutorAvatarUrl: getImage('tutor-2').imageUrl,
    lastMessage: 'Can you send over the essay prompt?',
    messages: [
      { id: 'msg-5', sender: 'user', text: 'Hi Marcus, I need help with my history essay.', timestamp: 'Yesterday', avatarUrl: getImage('user-avatar').imageUrl },
      { id: 'msg-6', sender: 'tutor', text: 'I can certainly help with that. Can you send over the essay prompt?', timestamp: 'Yesterday', avatarUrl: getImage('tutor-2').imageUrl },
    ]
  }
];
