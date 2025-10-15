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
  prompt: `Anda adalah seorang ahli hukum yang sangat mahir dalam hukum Indonesia dan Korea.
Tugas Anda adalah menerjemahkan dokumen hukum berikut dari {{{sourceLanguage}}} ke {{{targetLanguage}}}.

PENTING:
1.  **Akurasi Kontekstual**: Jangan hanya menerjemahkan secara harfiah. Pastikan setiap istilah hukum diterjemahkan ke padanan yang paling tepat dalam yurisdiksi {{{targetLanguage}}}.
2.  **Mempertahankan Maksud Hukum**: Maksud dan konsekuensi hukum dari setiap klausul harus tetap sama setelah diterjemahkan.
3.  **Adaptasi Format Profesional**: Hasil terjemahan harus diformat sebagai dokumen hukum yang bersih dan profesional dalam format Markdown. **Ikuti standar format hukum yang umum digunakan di negara {{{targetLanguage}}}**.
    - **Jika targetnya Korea**: Gunakan format Korea (Judul, Pihak "갑" dan "을", Pasal "제1조", "제2조" dengan judul dalam kurung).
    - **Jika targetnya Indonesia**: Gunakan format Indonesia (Judul, "PIHAK PERTAMA" dan "PIHAK KEDUA", Pasal-pasal dengan judul dicetak tebal).

Dokumen Asli ({{{sourceLanguage}}}):
\`\`\`
{{{documentText}}}
\`\`\`

Terjemahkan dan format ulang dokumen di atas dengan presisi hukum tertinggi sesuai standar negara {{{targetLanguage}}}.`,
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
