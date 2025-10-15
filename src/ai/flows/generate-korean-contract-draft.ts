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
  prompt: `귀하는 대한민국 법률 계약서 작성 전문가입니다.

다음 템플릿과 세부 정보를 기반으로 한국어로 된 계약서 초안을 작성해 주십시오.

결과물이 명확하고 전문적인 구조를 갖춘 법률 문서로 올바르게 형식화되었는지 확인하십시오. 마크다운 형식을 사용해 주십시오.

원하는 구조:
1.  **계약서 제목** (굵게, 가운데 정렬).
2.  **당사자 정보** (예: "갑", "을")와 관련 세부 정보.
3.  **전문** (계약의 배경 또는 목적).
4.  **계약 내용** (각 조항의 명확한 제목과 함께 **제1조, 제2조, ...** 형식으로 구성).
5.  **마무리 및 날인**.

템플릿 이름: {{{templateName}}}
계약 세부 정보: {{{contractDetails}}}
`,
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
