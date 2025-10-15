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
  templateName: z
    .string()
    .describe('The name of the contract template to use.'),
  formData: z
    .string()
    .describe(
      'A JSON string containing the data to populate the contract template.'
    ),
});
export type GenerateIndonesianContractDraftInput = z.infer<
  typeof GenerateIndonesianContractDraftInputSchema
>;

const GenerateIndonesianContractDraftOutputSchema = z.object({
  contractDraft: z
    .string()
    .describe('The generated contract draft in Indonesian.'),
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
  name: 'generateIndonesianContractDraftPrompt',
  input: {
    schema: GenerateIndonesianContractDraftInputSchema,
  },
  output: {
    schema: GenerateIndonesianContractDraftOutputSchema,
  },
  prompt: `Anda adalah seorang ahli dalam penyusunan kontrak hukum di Indonesia.

Buatlah sebuah draf kontrak dalam Bahasa Indonesia berdasarkan templat dan data formulir berikut.

Pastikan hasilnya diformat dengan benar sebagai dokumen hukum dengan struktur yang jelas dan profesional. Gunakan format Markdown.

Struktur yang diinginkan:
1.  **Judul Kontrak** (dicetak tebal dan di tengah).
2.  **Identitas Para Pihak** (Pihak Pertama, Pihak Kedua, dst.) dengan detail yang relevan.
3.  **Latar Belakang/Premis** (jika ada).
4.  **Isi Perjanjian** yang diatur dalam **Pasal-Pasal** (misal: Pasal 1, Pasal 2, ...). Setiap pasal harus memiliki judul yang jelas.
5.  **Penutup**.

Nama Templat: {{{templateName}}}
Data Formulir: {{{formData}}}
`,
});

const generateIndonesianContractDraftFlow = ai.defineFlow(
  {
    name: 'generateIndonesianContractDraftFlow',
    inputSchema: GenerateIndonesianContractDraftInputSchema,
    outputSchema: GenerateIndonesianContractDraftOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
