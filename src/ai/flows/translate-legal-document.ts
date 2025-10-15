'use server';

/**
 * @fileOverview Provides AI-powered translation of legal documents between Indonesian and Korean.
 *
 * - translateLegalDocument - Function to translate legal documents.
 * - TranslateLegalDocumentInput - Input type for the translation function.
 * - TranslateLegalDocumentOutput - Output type for the translation function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const TranslateLegalDocumentInputSchema = z.object({
  documentText: z.string().describe('The text content of the legal document to be translated.'),
  sourceLanguage: z.enum(['Indonesian', 'Korean']).describe('The original language of the document.'),
  targetLanguage: z.enum(['Indonesian', 'Korean']).describe('The desired language for the translated document.'),
});
export type TranslateLegalDocumentInput = z.infer<typeof TranslateLegalDocumentInputSchema>;

const TranslateLegalDocumentOutputSchema = z.object({
  translatedText: z.string().describe('The translated text of the legal document.'),
});
export type TranslateLegalDocumentOutput = z.infer<typeof TranslateLegalDocumentOutputSchema>;

export async function translateLegalDocument(input: TranslateLegalDocumentInput): Promise<TranslateLegalDocumentOutput> {
  return translateLegalDocumentFlow(input);
}

const translateLegalDocumentPrompt = ai.definePrompt({
  name: 'translateLegalDocumentPrompt',
  input: {schema: TranslateLegalDocumentInputSchema},
  output: {schema: TranslateLegalDocumentOutputSchema},
  prompt: `You are a legal expert proficient in both Indonesian and Korean law.
Translate the following legal document from {{sourceLanguage}} to {{targetLanguage}}.
Ensure the translation is accurate, contextually relevant, and maintains the original legal intent.

Original Document:
{{documentText}}`,
});

const translateLegalDocumentFlow = ai.defineFlow(
  {
    name: 'translateLegalDocumentFlow',
    inputSchema: TranslateLegalDocumentInputSchema,
    outputSchema: TranslateLegalDocumentOutputSchema,
  },
  async input => {
    const {output} = await translateLegalDocumentPrompt(input);
    return output!;
  }
);
