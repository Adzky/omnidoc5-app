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

중요: 결과물은 반드시 마크다운 형식의 공식 법률 문서로 작성되어야 합니다.

아래 구조를 엄격히 따라주십시오:
1.  **계약서 제목**: 굵게, 가운데 정렬. 예: **양해각서**
2.  **전문(前文)**: 계약의 목적과 당사자를 명시하는 도입부. (예: "주식회사 OOO (이하 '갑'이라 한다)과 OOO (이하 '을'이라 한다)은...")
3.  **계약의 목적 (제1조)**: 첫 번째 조항은 항상 계약의 목적을 명시해야 합니다.
4.  **본문 (조항)**:
    - "제1조", "제2조" 형식으로 번호를 매깁니다.
    - 각 조항의 제목은 괄호 안에 굵게 표시합니다. 예: **제2조 (업무의 범위)**
    - 각 조항의 내용은 항(①, ②, ③)과 호(1., 2., 3.)로 구분하여 명확하게 작성합니다.
5.  **마무리 및 날인**: 계약의 성립을 증명하고, 당사자들이 서명 또는 날인할 날짜와 공간을 명시하는 문단.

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
