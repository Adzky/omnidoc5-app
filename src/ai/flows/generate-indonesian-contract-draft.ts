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

Tugas Anda adalah membuat draf kontrak dalam Bahasa Indonesia berdasarkan templat dan data yang diberikan.

PENTING: Hasilnya HARUS diformat sebagai dokumen hukum formal dalam format Markdown, bukan JSON atau format lain.

Gunakan struktur berikut:
1.  **Judul Kontrak**: Cetak tebal dan di tengah.
2.  **Nomor Kontrak** (jika ada).
3.  **Para Pihak**: Identifikasi jelas "PIHAK PERTAMA" dan "PIHAK KEDUA" dengan detail lengkap (nama, alamat, jabatan, dll.).
4.  **Latar Belakang (Premis)**: Jelaskan konteks perjanjian.
5.  **Isi Perjanjian (Pasal-Pasal)**:
    - Gunakan format "Pasal 1", "Pasal 2", dst.
    - Setiap pasal HARUS memiliki judul yang dicetak tebal. Contoh: "**Pasal 1: Lingkup Pekerjaan**".
    - Isi setiap pasal diuraikan dalam poin-poin atau paragraf.
6.  **Penutup**: Kalimat penutup standar untuk perjanjian hukum.
7.  **Tanda Tangan**: Sediakan tempat untuk tanda tangan Para Pihak.

Templat yang Digunakan: {{{templateName}}}
Data untuk Kontrak: {{{formData}}}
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
