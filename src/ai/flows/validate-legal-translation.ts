'use server';

/**
 * @fileOverview AI-powered tool to validate the contextual accuracy of translated legal documents between Indonesian and Korean.
 *
 * - validateLegalTranslation - A function that handles the legal translation validation process.
 * - ValidateLegalTranslationInput - The input type for the validateLegalTranslation function.
 * - ValidateLegalTranslationOutput - The return type for the validateLegalTranslation function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const ValidateLegalTranslationInputSchema = z.object({
  sourceLanguage: z.enum(['Indonesian', 'Korean']).describe('The original language of the legal document.'),
  translatedLanguage: z.enum(['Indonesian', 'Korean']).describe('The language the legal document was translated to.'),
  sourceText: z.string().describe('The original text of the legal document.'),
  translatedText: z.string().describe('The translated text of the legal document.'),
});
export type ValidateLegalTranslationInput = z.infer<typeof ValidateLegalTranslationInputSchema>;

const ValidateLegalTranslationOutputSchema = z.object({
  isValid: z.boolean().describe('Whether the translation is legally accurate and contextually correct.'),
  reasoning: z.string().describe('Explanation of why the translation is valid or invalid, highlighting any discrepancies.'),
});
export type ValidateLegalTranslationOutput = z.infer<typeof ValidateLegalTranslationOutputSchema>;

export async function validateLegalTranslation(input: ValidateLegalTranslationInput): Promise<ValidateLegalTranslationOutput> {
  return validateLegalTranslationFlow(input);
}

const prompt = ai.definePrompt({
  name: 'validateLegalTranslationPrompt',
  input: {schema: ValidateLegalTranslationInputSchema},
  output: {schema: ValidateLegalTranslationOutputSchema},
  prompt: `You are an expert in Indonesian and Korean legal terminology.

You will be provided with a legal document translated from {{{sourceLanguage}}} to {{{translatedLanguage}}}.

Your task is to determine if the translated text maintains legal consistency and correctness compared to the original text.

Original Text ({{{sourceLanguage}}}): {{{sourceText}}}
Translated Text ({{{translatedLanguage}}}): {{{translatedText}}}

Provide a boolean value for 'isValid'. If there are any discrepancies, set 'isValid' to false and clearly explain the reason in the 'reasoning' field.
`,
});

const validateLegalTranslationFlow = ai.defineFlow(
  {
    name: 'validateLegalTranslationFlow',
    inputSchema: ValidateLegalTranslationInputSchema,
    outputSchema: ValidateLegalTranslationOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
