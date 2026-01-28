'use server';

/**
 * @fileOverview An AI agent for generating feedback on tutor profiles.
 *
 * - generateTutorProfileFeedback - A function that handles the generation of tutor profile feedback.
 * - TutorProfileFeedbackInput - The input type for the generateTutorProfileFeedback function.
 * - TutorProfileFeedbackOutput - The return type for the generateTutorProfileFeedback function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const TutorProfileFeedbackInputSchema = z.object({
  profileText: z
    .string()
    .describe('The text content of the tutor profile to be reviewed.'),
  reviewerContext: z
    .string()
    .describe(
      'Information about the reviewer, such as their expertise or role.'
    ),
  desiredTone: z
    .string()
    .describe(
      'The desired tone of the feedback, e.g., professional, encouraging, or direct.'
    ),
});

export type TutorProfileFeedbackInput = z.infer<
  typeof TutorProfileFeedbackInputSchema
>;

const TutorProfileFeedbackOutputSchema = z.object({
  feedbackPoints: z
    .array(z.string())
    .describe(
      'An array of specific, constructive feedback points to enhance the tutor profile.'
    ),
  overallAssessment: z
    .string()
    .describe('A brief overall assessment of the tutor profile.'),
});

export type TutorProfileFeedbackOutput = z.infer<
  typeof TutorProfileFeedbackOutputSchema
>;

export async function generateTutorProfileFeedback(
  input: TutorProfileFeedbackInput
): Promise<TutorProfileFeedbackOutput> {
  return tutorProfileFeedbackFlow(input);
}

const prompt = ai.definePrompt({
  name: 'tutorProfileFeedbackPrompt',
  input: {schema: TutorProfileFeedbackInputSchema},
  output: {schema: TutorProfileFeedbackOutputSchema},
  prompt: `You are an AI assistant that provides constructive feedback on tutor profiles.

  Given the following tutor profile text, reviewer context, and desired tone, generate specific feedback points to improve the profile's appeal and effectiveness. Also provide an overall assessment of the profile.

  Tutor Profile Text: {{{profileText}}}
  Reviewer Context: {{{reviewerContext}}}
  Desired Tone: {{{desiredTone}}}

  Output the feedback points as an array of strings and the overall assessment as a single string.

  The feedback points should be actionable and specific, focusing on areas such as clarity, engagement, and persuasiveness. The overall assessment should summarize the profile's strengths and weaknesses.

  Here's an example of how feedback points should be structured:
  - "Clearly state your qualifications and experience in the subject matter."
  - "Add a personal touch to make your profile more engaging."
  - "Provide specific examples of how you have helped students succeed."
  `,
});

const tutorProfileFeedbackFlow = ai.defineFlow(
  {
    name: 'tutorProfileFeedbackFlow',
    inputSchema: TutorProfileFeedbackInputSchema,
    outputSchema: TutorProfileFeedbackOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
