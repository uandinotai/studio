'use server';

/**
 * @fileOverview An AI agent that generates icebreakers based on user profiles.
 *
 * - generateIcebreaker - A function that generates an icebreaker.
 * - GenerateIcebreakerInput - The input type for the generateIcebreaker function.
 * - GenerateIcebreakerOutput - The return type for the generateIcebreaker function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateIcebreakerInputSchema = z.object({
  userProfile: z.string().describe('The profile information of the current user.'),
  matchProfile: z.string().describe('The profile information of the user to match with.'),
  shouldNudge: z.boolean().describe('Whether or not to nudge the user to start a conversation.'),
});
export type GenerateIcebreakerInput = z.infer<typeof GenerateIcebreakerInputSchema>;

const GenerateIcebreakerOutputSchema = z.object({
  icebreaker: z.string().describe('An icebreaker to start a conversation.'),
});
export type GenerateIcebreakerOutput = z.infer<typeof GenerateIcebreakerOutputSchema>;

export async function generateIcebreaker(input: GenerateIcebreakerInput): Promise<GenerateIcebreakerOutput> {
  return generateIcebreakerFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateIcebreakerPrompt',
  input: {schema: GenerateIcebreakerInputSchema},
  output: {schema: GenerateIcebreakerOutputSchema},
  prompt: `You are a dating app assistant that generates icebreakers to help users start conversations with their matches.

  Given the user's profile and their match's profile, create an icebreaker that is relevant and engaging.

  User Profile: {{{userProfile}}}
  Match Profile: {{{matchProfile}}}

  {% if shouldNudge %}
  The user should be nudged to start a conversation, so generate an icebreaker that is particularly compelling.
  {% endif %}

  Icebreaker:`,
});

const generateIcebreakerFlow = ai.defineFlow(
  {
    name: 'generateIcebreakerFlow',
    inputSchema: GenerateIcebreakerInputSchema,
    outputSchema: GenerateIcebreakerOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
