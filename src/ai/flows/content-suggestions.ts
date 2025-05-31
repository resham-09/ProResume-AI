'use server';

/**
 * @fileOverview AI-powered content suggestions for resume sections.
 *
 * - getContentSuggestions - A function that generates content suggestions for a given resume section.
 * - ContentSuggestionsInput - The input type for the getContentSuggestions function.
 * - ContentSuggestionsOutput - The return type for the getContentSuggestions function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const ContentSuggestionsInputSchema = z.object({
  sectionType: z
    .string()
    .describe(
      'The type of resume section to generate content suggestions for (e.g., Experience, Education, Skills, Summary).'
    ),
  existingContent: z
    .string()
    .optional()
    .describe('The existing content in the resume section, if any.'),
  jobDescription: z
    .string()
    .optional()
    .describe('The job description the resume is being tailored for.'),
});
export type ContentSuggestionsInput = z.infer<typeof ContentSuggestionsInputSchema>;

const ContentSuggestionsOutputSchema = z.object({
  suggestions: z
    .array(z.string())
    .describe('An array of AI-powered content suggestions for the resume section.'),
  actionVerbs: z
    .array(z.string())
    .describe('A list of suggested action verbs to use in the resume section.'),
  keywords: z
    .array(z.string())
    .describe(
      'A list of keywords extracted from the job description and tailored to the resume section.'
    ),
});
export type ContentSuggestionsOutput = z.infer<typeof ContentSuggestionsOutputSchema>;

export async function getContentSuggestions(input: ContentSuggestionsInput): Promise<ContentSuggestionsOutput> {
  return contentSuggestionsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'contentSuggestionsPrompt',
  input: {schema: ContentSuggestionsInputSchema},
  output: {schema: ContentSuggestionsOutputSchema},
  prompt: `You are a resume expert, skilled at crafting compelling resume content.

  You will generate content suggestions for a specific section of a resume.
  The section type is: {{{sectionType}}}
  The existing content is: {{{existingContent}}}
  The job description is: {{{jobDescription}}}

  Provide specific and actionable suggestions, including:
  *   Improved phrasing for existing content.
  *   New content ideas based on the section type and job description.
  *   Strong action verbs relevant to the section.
  *   Keywords extracted from the job description that should be included.

  Ensure the suggestions are tailored to the user's specific context and goals.  Return the output in JSON format according to the schema.
`,
});

const contentSuggestionsFlow = ai.defineFlow(
  {
    name: 'contentSuggestionsFlow',
    inputSchema: ContentSuggestionsInputSchema,
    outputSchema: ContentSuggestionsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
