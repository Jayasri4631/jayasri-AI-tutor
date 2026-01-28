'use client';

import { useFormState, useFormStatus } from 'react-dom';
import { generateTutorProfileFeedback } from '@/ai/flows/tutor-profile-feedback';
import type { TutorProfileFeedbackOutput } from '@/ai/flows/tutor-profile-feedback';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Loader2, Sparkles, Lightbulb, CheckCircle2 } from 'lucide-react';

type FormState = {
  data: TutorProfileFeedbackOutput | null;
  error: string | null;
};

const initialState: FormState = {
  data: null,
  error: null,
};

async function getFeedbackAction(prevState: FormState, formData: FormData): Promise<FormState> {
  const profileText = formData.get('profileText') as string;
  const reviewerContext = formData.get('reviewerContext') as string;
  const desiredTone = formData.get('desiredTone') as string;

  if (!profileText || !reviewerContext || !desiredTone) {
    return { data: null, error: 'Please fill out all fields.' };
  }
  
  try {
    const result = await generateTutorProfileFeedback({ profileText, reviewerContext, desiredTone });
    return { data: result, error: null };
  } catch (e) {
    return { data: null, error: 'Failed to generate feedback. Please try again.' };
  }
}

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" disabled={pending} className="w-full">
      {pending ? (
        <>
          <Loader2 className="mr-2 h-4 w-4 animate-spin" />
          Generating...
        </>
      ) : (
        <>
          <Sparkles className="mr-2 h-4 w-4" />
          Get AI Feedback
        </>
      )}
    </Button>
  );
}

export default function ProfileReviewPage() {
  const [state, formAction] = useFormState(getFeedbackAction, initialState);

  return (
    <div className="container mx-auto px-4 py-8">
      <header className="text-center mb-12">
        <h1 className="text-4xl md:text-5xl font-bold font-headline mb-4 text-primary flex items-center justify-center gap-3">
          <Sparkles className="h-10 w-10" /> AI-Powered Profile Review
        </h1>
        <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
          Get instant, constructive feedback on your tutor profile. Our AI will help you craft a compelling bio that attracts more students.
        </p>
      </header>
      
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <Card>
          <CardHeader>
            <CardTitle>Your Tutor Profile</CardTitle>
            <CardDescription>Enter your profile details below to receive feedback.</CardDescription>
          </CardHeader>
          <CardContent>
            <form action={formAction} className="space-y-6">
              <div className="space-y-2">
                <Label htmlFor="profileText">Profile Text</Label>
                <Textarea
                  id="profileText"
                  name="profileText"
                  placeholder="Paste your profile bio, qualifications, and experience here..."
                  rows={10}
                  required
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="reviewerContext">Reviewer Context</Label>
                <Input
                  id="reviewerContext"
                  name="reviewerContext"
                  placeholder="e.g., A hiring manager at a tutoring company"
                  defaultValue="An expert in writing compelling online profiles"
                  required
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="desiredTone">Desired Tone of Feedback</Label>
                <Select name="desiredTone" defaultValue="encouraging" required>
                  <SelectTrigger id="desiredTone">
                    <SelectValue placeholder="Select a tone" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="professional">Professional</SelectItem>
                    <SelectItem value="encouraging">Encouraging</SelectItem>
                    <SelectItem value="direct">Direct</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <SubmitButton />
            </form>
          </CardContent>
        </Card>

        <Card className="bg-secondary/50">
          <CardHeader>
            <CardTitle>Feedback</CardTitle>
            <CardDescription>AI-generated suggestions will appear here.</CardDescription>
          </CardHeader>
          <CardContent>
            {state.error && <p className="text-destructive text-sm">{state.error}</p>}
            {state.data ? (
              <div className="space-y-6">
                <div>
                  <h3 className="font-semibold text-lg mb-2 flex items-center gap-2"><CheckCircle2 className="text-primary"/> Overall Assessment</h3>
                  <p className="text-muted-foreground">{state.data.overallAssessment}</p>
                </div>
                <div>
                  <h3 className="font-semibold text-lg mb-2 flex items-center gap-2"><Lightbulb className="text-primary"/> Feedback Points</h3>
                  <ul className="space-y-3">
                    {state.data.feedbackPoints.map((point, index) => (
                      <li key={index} className="flex items-start gap-3">
                        <span className="text-primary mt-1">&#8226;</span>
                        <span className="text-muted-foreground">{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ) : (
               <div className="text-center text-muted-foreground py-16">
                 <Sparkles className="mx-auto h-12 w-12 opacity-50 mb-4" />
                 <p>Your feedback will be ready shortly.</p>
               </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
