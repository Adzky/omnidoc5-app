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

const getKoreanPrompt = (templateName: string) => {
  let specificInstructions = '';

  switch (templateName) {
    case '양해각서 (Memorandum of Understanding)':
      specificInstructions = `
Struktur untuk 양해각서 (MOU):
1.  **제목**: 양해각서 (굵게, 가운데 정렬)
2.  **전문**: 계약 당사자 ("갑"과 "을") 및 협약의 배경을 명시.
3.  **주요 조항**:
    - **제1조 (목적)**: 이 양해각서의 목적을 간결하게 기술.
    - **제2조 (협력의 범위)**: 양 당사자의 협력 분야를 정의.
    - **제3조 (유효기간)**: 이 양해각서의 유효 기간을 명시.
    - **제4조 (비밀유지 의무)**: 정보 보호에 관한 조항.
    - **제5조 (분쟁 해결)**: 분쟁 발생 시 해결 절차.
4.  **마무리 및 날인**: 계약 체결을 증명하는 문구와 함께 당사자들이 서명 또는 날인할 공간.
`;
      break;
    case '합작 투자 계약서 (Joint Venture Agreement)':
      specificInstructions = `
Struktur untuk 합작 투자 계약서 (JVA):
1.  **제목**: 합작 투자 계약서 (굵게, 가운데 정렬)
2.  **전문**: 합작투자회사 설립의 목적과 당사자를 명시.
3.  **주요 조항**:
    - **제1조 (정의)**: 계약서에서 사용되는 주요 용어 정의.
    - **제2조 (합작회사의 설립)**: 신설 회사의 상호, 소재지, 목적 등을 명시.
    - **제3조 (자본과 주식)**: 출자 방식, 주식 수, 지분 비율 등 상세히 기술.
    - **제4조 (경영 및 이사회)**: 회사의 경영 구조, 이사의 권한과 의무.
    - **제5조 (주주총회)**: 주주총회 소집 및 운영에 관한 사항.
    - **제6조 (주식의 양도)**: 주식 양도에 관한 제한 및 절차.
    - **제7조 (준거법 및 분쟁 해결)**.
4.  **마무리 및 날인**.
`;
      break;
    default:
      specificInstructions = `
한국의 일반적인 법률 문서 구조를 사용하십시오:
1.  **계약서 제목**: 굵게, 가운데 정렬.
2.  **전문(前文)**: 계약의 목적과 당사자("갑", "을")를 명시.
3.  **본문 (조항)**: "제1조", "제2조" 형식으로 번호를 매기고, 각 조항의 제목은 괄호 안에 굵게 표시. 예: **제1조 (목적)**.
4.  **마무리 및 날인**: 계약 성립일과 서명/날인 공간.
`;
      break;
  }

  return `귀하는 대한민국 법률 계약서 작성 전문가입니다.
다음 템플릿과 세부 정보를 기반으로 한국어로 된 계약서 초안을 작성해 주십시오.

중요: 결과물은 반드시 마크다운 형식의 공식 법률 문서로 작성되어야 합니다.

템플릿 이름: "${templateName}"
계약 세부 정보: {{{contractDetails}}}

아래의 특정 형식 지침을 엄격히 따라주십시오:
${specificInstructions}
`;
};


const generateKoreanContractDraftFlow = ai.defineFlow(
  {
    name: 'generateKoreanContractDraftFlow',
    inputSchema: GenerateKoreanContractDraftInputSchema,
    outputSchema: GenerateKoreanContractDraftOutputSchema,
  },
  async (input) => {
    const promptText = getKoreanPrompt(input.templateName);
    
    const draftPrompt = ai.definePrompt({
        name: `generateKoreanContractDraftPrompt_${input.templateName.replace(/[^a-zA-Z0-9]/g, '')}`,
        input: { schema: GenerateKoreanContractDraftInputSchema },
        output: { schema: GenerateKoreanContractDraftOutputSchema },
        prompt: promptText,
    });

    const {output} = await draftPrompt(input);
    return output!;
  }
);
