'use server';

/**
 * @fileOverview A flow that suggests project details (title, description, technologies) based on a topic or user input.
 *
 * - suggestProjectDetails - A function that suggests project details.
 * - SuggestProjectDetailsInput - The input type for the suggestProjectDetails function.
 * - SuggestProjectDetailsOutput - The return type for the suggestProjectDetails function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SuggestProjectDetailsInputSchema = z.object({
  topic: z
    .string()
    .describe('The topic or general idea for the project.'),
  userInput: z
    .string()
    .optional()
    .describe('Optional user input to guide the suggestions.'),
});
export type SuggestProjectDetailsInput = z.infer<typeof SuggestProjectDetailsInputSchema>;

const SuggestProjectDetailsOutputSchema = z.object({
  title: z.string().describe('A suggested title for the project.'),
  description: z.string().describe('A suggested description for the project.'),
  technologies: z
    .array(z.string())
    .describe('A list of suggested technologies used in the project.'),
});
export type SuggestProjectDetailsOutput = z.infer<typeof SuggestProjectDetailsOutputSchema>;

export async function suggestProjectDetails(
  input: SuggestProjectDetailsInput
): Promise<SuggestProjectDetailsOutput> {
  return suggestProjectDetailsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'suggestProjectDetailsPrompt',
  input: {schema: SuggestProjectDetailsInputSchema},
  output: {schema: SuggestProjectDetailsOutputSchema},
  prompt: `You are a helpful assistant that suggests project details for a portfolio.

  Based on the topic and user input (if any), suggest a project title, a brief description, and a list of technologies used in the project.

  Topic: {{{topic}}}
  User Input: {{{userInput}}}

  Ensure the title is concise and engaging.
  The description should be informative and highlight the project's key features and benefits.
  The technologies should be relevant to the project and commonly used in the industry.
  Return the output as a JSON object.
  `,
});

const suggestProjectDetailsFlow = ai.defineFlow(
  {
    name: 'suggestProjectDetailsFlow',
    inputSchema: SuggestProjectDetailsInputSchema,
    outputSchema: SuggestProjectDetailsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
