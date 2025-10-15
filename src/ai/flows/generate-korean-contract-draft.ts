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
    name: `generateKoreanContractDraftPrompt`,
    input: { schema: GenerateKoreanContractDraftInputSchema },
    output: { schema: GenerateKoreanContractDraftOutputSchema },
    prompt: `귀하는 대한민국 법률 계약서 작성 전문가입니다.
다음 세부 정보를 기반으로 한국어로 된 계약서 초안을 작성해 주십시오.

중요: 결과물은 반드시 마크다운 형식의 공식 법률 문서로 작성되어야 합니다. 사용자의 요청을 분석하여 계약 유형(예: 양해각서, 합작 투자 계약서, NDA)을 결정하고 적절한 구조를 적용하십시오.

한국의 일반적인 법률 문서 구조를 사용하십시오:
1.  **계약서 제목**: 굵게, 가운데 정렬.
2.  **전문(前文)**: 계약의 목적과 당사자("갑", "을")를 명시.
3.  **본문 (조항)**: "제1조", "제2조" 형식으로 번호를 매기고, 각 조항의 제목은 괄호 안에 굵게 표시. 예: **제1조 (목적)**.
4.  **마무리 및 날인**: 계약 성립일과 서명/날인 공간.

계약 세부 정보:
{{{contractDetails}}}

이제 위의 세부 정보를 바탕으로 계약서 초안을 작성하십시오.
`,
});


const generateKoreanContractDraftFlow = ai.defineFlow(
  {
    name: 'generateKoreanContractDraftFlow',
    inputSchema: GenerateKoreanContractDraftInputSchema,
    outputSchema: GenerateKoreanContractDraftOutputSchema,
  },
  async (input) => {
    const {output} = await prompt(input);
    return output!;
  }
);
