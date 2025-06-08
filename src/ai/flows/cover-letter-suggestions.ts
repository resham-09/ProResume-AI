
'use server';
/**
 * @fileOverview AI-powered suggestions for cover letters.
 *
 * - getCoverLetterSuggestions - A function that generates suggestions for a cover letter.
 * - CoverLetterSuggestionsInput - The input type for the getCoverLetterSuggestions function.
 * - CoverLetterSuggestionsOutput - The return type for the getCoverLetterSuggestions function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const CoverLetterSuggestionsInputSchema = z.object({
  jobTitle: z.string().optional().describe('The target job title.'),
  companyName: z.string().optional().describe('The target company name.'),
  userSkills: z.string().optional().describe('A brief summary of the user\'s key skills and experiences relevant to the job.'),
  currentLetterBody: z.string().describe('The current draft of the cover letter body.'),
});
export type CoverLetterSuggestionsInput = z.infer<typeof CoverLetterSuggestionsInputSchema>;

const CoverLetterSuggestionsOutputSchema = z.object({
  suggestions: z
    .array(z.string())
    .describe('General suggestions to improve the cover letter.'),
  strongerPhrases: z
    .array(z.object({ original: z.string(), suggested: z.string() }))
    .describe('Specific phrases from the letter with stronger alternatives.'),
  keywordsToInclude: z
    .array(z.string())
    .describe('Keywords relevant to the job title/company that could be included.'),
});
export type CoverLetterSuggestionsOutput = z.infer<typeof CoverLetterSuggestionsOutputSchema>;

export async function getCoverLetterSuggestions(input: CoverLetterSuggestionsInput): Promise<CoverLetterSuggestionsOutput> {
  return coverLetterSuggestionsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'coverLetterSuggestionsPrompt',
  input: {schema: CoverLetterSuggestionsInputSchema},
  output: {schema: CoverLetterSuggestionsOutputSchema},
  prompt: `You are an expert career coach specializing in writing compelling cover letters.
  The user is drafting a cover letter and needs your help.

  Target Job Title: {{{jobTitle}}}
  Target Company: {{{companyName}}}
  User's Key Skills/Experience: {{{userSkills}}}
  Current Cover Letter Draft:
  ---
  {{{currentLetterBody}}}
  ---

  Please provide the following:
  1.  'suggestions': Actionable, general advice to improve the overall impact, tone, and structure of the letter. Focus on clarity, conciseness, and professionalism.
  2.  'strongerPhrases': Identify specific sentences or phrases in the 'currentLetterBody' that could be stronger or more impactful. For each, provide the 'original' phrase and a 'suggested' alternative.
  3.  'keywordsToInclude': Based on the 'jobTitle' and 'companyName', suggest relevant keywords or concepts the user might want to incorporate.

  Ensure your feedback is constructive and helps the user tailor their letter effectively.
  Return the output in JSON format according to the schema.
`,
});

const coverLetterSuggestionsFlow = ai.defineFlow(
  {
    name: 'coverLetterSuggestionsFlow',
    inputSchema: CoverLetterSuggestionsInputSchema,
    outputSchema: CoverLetterSuggestionsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
