'use server';
/**
 * @fileOverview Generates a contract draft in Indonesian based on a template.
 *
 * - generateIndonesianContractDraft - A function that generates the contract draft.
 * - GenerateIndonesianContractDraftInput - The input type for the generateIndonesianContractDraft function.
 * - GenerateIndonesianContractDraftOutput - The return type for the generateIndonesianContractDraft function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateIndonesianContractDraftInputSchema = z.object({
  contractDetails: z.string().describe('The details of the contract to be drafted, described in natural language.'),
});
export type GenerateIndonesianContractDraftInput = z.infer<
  typeof GenerateIndonesianContractDraftInputSchema
>;

const GenerateIndonesianContractDraftOutputSchema = z.object({
  contractDraft: z
    .string()
    .describe('The generated contract draft in Indonesian, formatted in markdown.'),
});
export type GenerateIndonesianContractDraftOutput = z.infer<
  typeof GenerateIndonesianContractDraftOutputSchema
>;

export async function generateIndonesianContractDraft(
  input: GenerateIndonesianContractDraftInput
): Promise<GenerateIndonesianContractDraftOutput> {
  return generateIndonesianContractDraftFlow(input);
}

const prompt = ai.definePrompt({
    name: `generateIndonesianContractDraftPrompt`,
    input: { schema: GenerateIndonesianContractDraftInputSchema },
    output: { schema: GenerateIndonesianContractDraftOutputSchema },
    prompt: `You are a legal expert specializing in Indonesian contract drafting.
Your task is to create a professional contract draft in Bahasa Indonesia, formatted in Markdown, based on the provided details.
Analyze the user's request to determine the contract type (e.g., MOU, Partnership Agreement, NDA) and apply the appropriate formal structure.

Contract Details:
{{{contractDetails}}}

Generate the draft now.`,
});


const generateIndonesianContractDraftFlow = ai.defineFlow(
  {
    name: 'generateIndonesianContractDraftFlow',
    inputSchema: GenerateIndonesianContractDraftInputSchema,
    outputSchema: GenerateIndonesianContractDraftOutputSchema,
  },
  async (input) => {
    const {output} = await prompt(input);
    return output!;
  }
);
