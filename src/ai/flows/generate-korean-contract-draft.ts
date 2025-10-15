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
  templateName: z.string().describe('The name of the contract template to use.'),
  contractDetails: z.string().describe('Specific details to include in the contract.'),
});
export type GenerateKoreanContractDraftInput = z.infer<typeof GenerateKoreanContractDraftInputSchema>;

const GenerateKoreanContractDraftOutputSchema = z.object({
  contractDraft: z.string().describe('The generated contract draft in Korean.'),
});
export type GenerateKoreanContractDraftOutput = z.infer<typeof GenerateKoreanContractDraftOutputSchema>;

export async function generateKoreanContractDraft(input: GenerateKoreanContractDraftInput): Promise<GenerateKoreanContractDraftOutput> {
  return generateKoreanContractDraftFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateKoreanContractDraftPrompt',
  input: {schema: GenerateKoreanContractDraftInputSchema},
  output: {schema: GenerateKoreanContractDraftOutputSchema},
  prompt: `You are an expert in Korean legal contracts. Generate a contract draft in Korean based on the following information:\n\nTemplate Name: {{{templateName}}}\nContract Details: {{{contractDetails}}}\n\nPlease provide the contract draft in a well-structured and legally sound manner. Ensure that the contract adheres to standard Korean legal practices and is suitable for use in South Korea. The output should be a professional legal document, so please use markdown for headings, subheadings, and lists to ensure it is well-structured.`,
});

const generateKoreanContractDraftFlow = ai.defineFlow(
  {
    name: 'generateKoreanContractDraftFlow',
    inputSchema: GenerateKoreanContractDraftInputSchema,
    outputSchema: GenerateKoreanContractDraftOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
