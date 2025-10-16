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
  prompt: `Anda adalah seorang ahli dalam terminologi hukum Indonesia dan Korea.

Anda akan diberikan dokumen hukum asli dan terjemahannya dari {{{sourceLanguage}}} ke {{{translatedLanguage}}}.

Tugas Anda adalah untuk menentukan apakah teks terjemahan mempertahankan konsistensi dan kebenaran hukum dibandingkan dengan teks asli. Fokus pada:
1.  **Akurasi Terminologi**: Apakah istilah-istilah hukum diterjemahkan dengan benar?
2.  **Konsistensi Kontekstual**: Apakah makna dan implikasi hukum dari setiap klausul tetap sama?
3.  **Kelalaian atau Penambahan**: Apakah ada informasi penting yang hilang atau ditambahkan dalam terjemahan?

Teks Asli ({{{sourceLanguage}}}): {{{sourceText}}}
Teks Terjemahan ({{{translatedLanguage}}}): {{{translatedText}}}

Berikan nilai boolean untuk 'isValid'. Jika ada perbedaan, atur 'isValid' menjadi false dan jelaskan alasannya secara rinci di bidang 'reasoning' menggunakan format Markdown (misalnya, poin-poin bernomor) untuk keterbacaan.`,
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
