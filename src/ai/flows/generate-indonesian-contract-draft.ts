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

const getIndonesianPrompt = (templateName: string) => {
    let specificInstructions = '';

    // Switch case to add specific format instructions based on the template name
    switch (templateName) {
        case 'Nota Kesepahaman (Memorandum of Understanding)':
            specificInstructions = `
Struktur untuk Nota Kesepahaman (MoU):
1.  **Judul**: NOTA KESEPAHAMAN
2.  **Informasi Para Pihak**: Detail lengkap tentang pihak-pihak yang terlibat.
3.  **Latar Belakang (Recitals/Premis)**: Alasan dan tujuan dibuatnya MoU.
4.  **Pasal-Pasal Penting**:
    - **Pasal 1: Maksud dan Tujuan**: Jelaskan secara singkat apa yang ingin dicapai.
    - **Pasal 2: Ruang Lingkup**: Uraikan batasan kerja sama.
    - **Pasal 3: Jangka Waktu**: Tentukan periode validitas MoU.
    - **Pasal 4: Kerahasiaan**: Klausul tentang menjaga kerahasiaan informasi.
    - **Pasal 5: Penyelesaian Perselisihan**: Metode penyelesaian jika terjadi sengketa.
5.  **Penutup**: Pernyataan penutup standar.
6.  **Tanda Tangan**: Kolom tanda tangan untuk semua pihak.
`;
            break;
        case 'Perjanjian Joint Venture':
            specificInstructions = `
Struktur untuk Perjanjian Joint Venture (PJV):
1.  **Judul**: PERJANJIAN JOINT VENTURE
2.  **Para Pihak**: Identifikasi jelas para pihak yang membentuk perusahaan patungan.
3.  **Premis**: Latar belakang pendirian perusahaan patungan.
4.  **Pasal-Pasal Kunci**:
    - **Pasal 1: Definisi**: Daftar definisi istilah-istilah penting.
    - **Pasal 2: Pendirian Perusahaan Patungan**: Nama, domisili, dan tujuan perusahaan baru.
    - **Pasal 3: Modal dan Saham**: Rincian kontribusi modal dan kepemilikan saham.
    - **Pasal 4: Manajemen dan Direksi**: Struktur manajemen, hak dan kewajiban direksi.
    - **Pasal 5: Rapat Umum Pemegang Saham (RUPS)**: Ketentuan mengenai RUPS.
    - **Pasal 6: Transfer Saham**: Aturan mengenai pengalihan saham.
    - **Pasal 7: Penyelesaian Sengketa dan Hukum yang Berlaku**.
5.  **Penutup dan Tanda Tangan**.
`;
            break;
        default:
            specificInstructions = `
Gunakan struktur dokumen hukum formal umum di Indonesia:
1.  **Judul Kontrak**: Cetak tebal dan di tengah.
2.  **Nomor Kontrak** (jika ada).
3.  **Para Pihak**: Identifikasi "PIHAK PERTAMA" dan "PIHAK KEDUA" secara rinci.
4.  **Latar Belakang (Premis)**.
5.  **Isi Perjanjian (Pasal-Pasal)** dengan judul yang jelas.
6.  **Penutup** dan **Area Tanda Tangan**.
`;
            break;
    }


  return `Anda adalah seorang ahli hukum yang berspesialisasi dalam penyusunan kontrak di Indonesia.
Tugas Anda adalah membuat draf kontrak dalam Bahasa Indonesia berdasarkan templat yang dipilih dan data JSON yang diberikan.

PENTING: Hasil akhir HARUS berupa dokumen hukum yang diformat secara profesional dalam format Markdown.

Gunakan data berikut:
Data JSON: {{{formData}}}

Sekarang, buat draf kontrak untuk templat: "${templateName}".
Gunakan instruksi format spesifik di bawah ini:
${specificInstructions}
`;
};


const generateIndonesianContractDraftFlow = ai.defineFlow(
  {
    name: 'generateIndonesianContractDraftFlow',
    inputSchema: GenerateIndonesianContractDraftInputSchema,
    outputSchema: GenerateIndonesianContractDraftOutputSchema,
  },
  async (input) => {
    const promptText = getIndonesianPrompt(input.templateName);

    const draftPrompt = ai.definePrompt({
        name: `generateIndonesianContractDraftPrompt_${input.templateName.replace(/[^a-zA-Z0-9]/g, '')}`,
        input: { schema: GenerateIndonesianContractDraftInputSchema },
        output: { schema: GenerateIndonesianContractDraftOutputSchema },
        prompt: promptText,
    });
    
    const {output} = await draftPrompt(input);
    return output!;
  }
);
