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
    name: `generateIndonesianContractDraftPrompt`,
    input: { schema: GenerateIndonesianContractDraftInputSchema },
    output: { schema: GenerateIndonesianContractDraftOutputSchema },
    prompt: `Anda adalah seorang ahli hukum yang berspesialisasi dalam penyusunan kontrak di Indonesia.
Tugas Anda adalah membuat draf kontrak dalam Bahasa Indonesia berdasarkan deskripsi yang diberikan.

PENTING: Hasil akhir HARUS berupa dokumen hukum yang diformat secara profesional dalam format Markdown. Analisis permintaan pengguna untuk menentukan jenis kontrak (misalnya, Nota Kesepahaman, Perjanjian Kerjasama, NDA) dan terapkan struktur yang sesuai.

Gunakan struktur dokumen hukum formal umum di Indonesia:
1.  **Judul Kontrak**: Cetak tebal dan di tengah.
2.  **Nomor Kontrak** (jika ada).
3.  **Para Pihak**: Identifikasi "PIHAK PERTAMA" dan "PIHAK KEDUA" secara rinci.
4.  **Latar Belakang (Premis)**.
5.  **Isi Perjanjian (Pasal-Pasal)** dengan judul yang jelas.
6.  **Penutup** dan **Area Tanda Tangan**.

Deskripsi Kontrak:
{{{contractDetails}}}

Sekarang, buat draf kontrak berdasarkan deskripsi di atas.`,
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
