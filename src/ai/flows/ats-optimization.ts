'use server';

/**
 * @fileOverview An AI agent that optimizes resumes for Applicant Tracking Systems (ATS).
 *
 * - optimizeResumeForAts - A function that handles the resume optimization process.
 * - AtsOptimizationInput - The input type for the optimizeResumeForAts function.
 * - AtsOptimizationOutput - The return type for the optimizeResumeForAts function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AtsOptimizationInputSchema = z.object({
  resumeText: z
    .string()
    .describe('The text content of the resume to be optimized.'),
});
export type AtsOptimizationInput = z.infer<typeof AtsOptimizationInputSchema>;

const AtsOptimizationOutputSchema = z.object({
  optimizedResume: z
    .string()
    .describe('The resume text optimized for Applicant Tracking Systems.'),
  suggestions: z
    .array(z.string())
    .describe('A list of suggestions for improving the resume.'),
});
export type AtsOptimizationOutput = z.infer<typeof AtsOptimizationOutputSchema>;

export async function optimizeResumeForAts(input: AtsOptimizationInput): Promise<AtsOptimizationOutput> {
  return optimizeResumeForAtsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'atsOptimizationPrompt',
  input: {schema: AtsOptimizationInputSchema},
  output: {schema: AtsOptimizationOutputSchema},
  prompt: `You are an expert resume optimizer, specializing in optimizing resumes for Applicant Tracking Systems (ATS).

  You will receive the text from a resume, and you will provide an optimized version of the resume that is more likely to be parsed correctly by an ATS.
  You will also provide a list of suggestions for improving the resume.

  Resume Text: {{{resumeText}}}`,
});

const optimizeResumeForAtsFlow = ai.defineFlow(
  {
    name: 'optimizeResumeForAtsFlow',
    inputSchema: AtsOptimizationInputSchema,
    outputSchema: AtsOptimizationOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
