'use server';

/**
 * @fileOverview A personalized habit suggestion AI agent.
 *
 * - personalizedHabitSuggestions - A function that handles the personalized habit suggestions process.
 * - PersonalizedHabitSuggestionsInput - The input type for the personalizedHabitSuggestions function.
 * - PersonalizedHabitSuggestionsOutput - The return type for the personalizedHabitSuggestions function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const PersonalizedHabitSuggestionsInputSchema = z.object({
  existingHabits: z
    .array(z.string())
    .describe('A list of the user\'s existing habits.'),
  goals: z.string().describe('The user\'s goals and aspirations.'),
});
export type PersonalizedHabitSuggestionsInput = z.infer<
  typeof PersonalizedHabitSuggestionsInputSchema
>;

const PersonalizedHabitSuggestionsOutputSchema = z.object({
  suggestions: z
    .array(z.string())
    .describe('A list of personalized habit suggestions.'),
});
export type PersonalizedHabitSuggestionsOutput = z.infer<
  typeof PersonalizedHabitSuggestionsOutputSchema
>;

export async function personalizedHabitSuggestions(
  input: PersonalizedHabitSuggestionsInput
): Promise<PersonalizedHabitSuggestionsOutput> {
  return personalizedHabitSuggestionsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'personalizedHabitSuggestionsPrompt',
  input: {schema: PersonalizedHabitSuggestionsInputSchema},
  output: {schema: PersonalizedHabitSuggestionsOutputSchema},
  prompt: `You are a helpful AI assistant that provides personalized habit suggestions based on a user's existing habits and goals.

  Existing Habits: {{#each existingHabits}}{{{this}}}{{#unless @last}}, {{/unless}}{{/each}}
  Goals: {{{goals}}}

  Please provide a list of habit suggestions that align with the user's interests and help them improve their overall well-being.`,
});

const personalizedHabitSuggestionsFlow = ai.defineFlow(
  {
    name: 'personalizedHabitSuggestionsFlow',
    inputSchema: PersonalizedHabitSuggestionsInputSchema,
    outputSchema: PersonalizedHabitSuggestionsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
