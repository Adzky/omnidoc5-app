'use server';
/**
 * @fileOverview Generates a draft contract in Korean based on provided input.
 *
 * - generateKoreanContractDraft - A function that generates the contract draft.
 * - GenerateKoreanContractDraftInput - The input type for the generateKoreanContractDraft function.
 * - GenerateKoreanContractDraftOutput - The return type for the generateKoreanContractDraft function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateKoreanContractDraftInputSchema = z.object({
  contractDetails: z.string().describe('Specific details to include in the contract.'),
});
export type GenerateKoreanContractDraftInput = z.infer<typeof GenerateKoreanContractDraftInputSchema>;

const GenerateKoreanContractDraftOutputSchema = z.object({
  contractDraft: z.string().describe('The generated contract draft in Korean, formatted in markdown.'),
});
export type GenerateKoreanContractDraftOutput = z.infer<typeof GenerateKoreanContractDraftOutputSchema>;

export async function generateKoreanContractDraft(input: GenerateKoreanContractDraftInput): Promise<GenerateKoreanContractDraftOutput> {
  return generateKoreanContractDraftFlow(input);
}

const prompt = ai.definePrompt({
    name: `generateKoreanContractDraftPrompt`,
    input: { schema: GenerateKoreanContractDraftInputSchema },
    output: { schema: GenerateKoreanContractDraftOutputSchema },
    prompt: `You are an expert in drafting South Korean legal contracts.
Your task is to create a professional contract draft in Korean, formatted in Markdown, based on the provided details.
Analyze the user's request to determine the contract type (e.g., MOU, Joint Venture Agreement, NDA) and apply the appropriate formal structure.

Contract Details:
{{{contractDetails}}}

Generate the draft now.
`,
});


const generateKoreanContractDraftFlow = ai.defineFlow(
  {
    name: 'generateKoreanContractDraftFlow',
    inputSchema: GenerateKoreanContractDraftInputSchema,
    outputSchema: GenerateKoreanContractDraftOutputSchema,
  },
  async (input) => {
    const {output} = await prompt(input);
    return output!;
  }
);
