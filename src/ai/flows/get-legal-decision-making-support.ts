'use server';
/**
 * @fileOverview Provides AI-driven legal reasoning support to assist in legal analysis and decision-making.
 *
 * - getLegalDecisionMakingSupport - A function that provides legal reasoning support.
 * - GetLegalDecisionMakingSupportInput - The input type for the getLegalDecisionMakingSupport function.
 * - GetLegalDecisionMakingSupportOutput - The return type for the getLegalDecisionMakingSupport function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GetLegalDecisionMakingSupportInputSchema = z.object({
  legalQuestion: z
    .string()
    .describe('The legal question for which reasoning support is needed.'),
  relevantContext: z
    .string()
    .optional()
    .describe('Relevant context or background information related to the legal question.'),
});
export type GetLegalDecisionMakingSupportInput = z.infer<
  typeof GetLegalDecisionMakingSupportInputSchema
>;

const GetLegalDecisionMakingSupportOutputSchema = z.object({
  reasoning: z.string().describe('The AI-driven legal reasoning and analysis.'),
  conclusion: z
    .string()
    .describe('The conclusion or recommended course of action based on the reasoning.'),
});
export type GetLegalDecisionMakingSupportOutput = z.infer<
  typeof GetLegalDecisionMakingSupportOutputSchema
>;

export async function getLegalDecisionMakingSupport(
  input: GetLegalDecisionMakingSupportInput
): Promise<GetLegalDecisionMakingSupportOutput> {
  return getLegalDecisionMakingSupportFlow(input);
}

const prompt = ai.definePrompt({
  name: 'getLegalDecisionMakingSupportPrompt',
  input: {schema: GetLegalDecisionMakingSupportInputSchema},
  output: {schema: GetLegalDecisionMakingSupportOutputSchema},
  prompt: `You are an AI-driven legal reasoning assistant. Provide legal reasoning and analysis for the given legal question, considering any relevant context provided.\n\nLegal Question: {{{legalQuestion}}}\n\nRelevant Context: {{{relevantContext}}}\n\nProvide your reasoning and a conclusion or recommended course of action. Make sure to format your answer in markdown, and use appropriate bullet points and section headings to organize your answer.`, 
});

const getLegalDecisionMakingSupportFlow = ai.defineFlow(
  {
    name: 'getLegalDecisionMakingSupportFlow',
    inputSchema: GetLegalDecisionMakingSupportInputSchema,
    outputSchema: GetLegalDecisionMakingSupportOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
