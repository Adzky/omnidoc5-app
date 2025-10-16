'use server';
/**
 * @fileOverview A chatbot to help users navigate the omniDoc5 application.
 *
 * - getChatbotResponse - A function that returns a chatbot response.
 * - GetChatbotResponseInput - The input type for the getChatbotResponse function.
 * - GetChatbotResponseOutput - The return type for the getChatbotResponse function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const ChatMessageSchema = z.object({
  role: z.enum(['user', 'model']),
  content: z.string(),
});

const GetChatbotResponseInputSchema = z.object({
  history: z.array(ChatMessageSchema).describe('The conversation history.'),
  query: z.string().describe('The user\'s latest query.'),
});
export type GetChatbotResponseInput = z.infer<typeof GetChatbotResponseInputSchema>;

const GetChatbotResponseOutputSchema = z.object({
  response: z.string().describe('The chatbot\'s response.'),
});
export type GetChatbotResponseOutput = z.infer<typeof GetChatbotResponseOutputSchema>;

export async function getChatbotResponse(
  input: GetChatbotResponseInput
): Promise<GetChatbotResponseOutput> {
  return chatbotFlow(input);
}

const prompt = ai.definePrompt({
  name: 'chatbotPrompt',
  input: {schema: GetChatbotResponseInputSchema},
  output: {schema: GetChatbotResponseOutputSchema},
  prompt: `You are a friendly and helpful assistant for the omniDoc5 application.
Your goal is to help users understand and use the app's features.
The user is currently interacting with you through a chat window on the app.

The application has the following features:
- Beranda/Dashboard: The main landing page with an overview.
- Layanan > Generation (/draft): Allows users to generate legal contract drafts for Indonesia and Korea.
- Layanan > Validation (/authentication): Allows users to compare two documents to check for modifications.
- Reasoning (/reasoning): An AI assistant to analyze legal questions.
- Documents (/templates): A place to manage saved documents and templates.
- Audit Trail (/audit-trail): A log of all user activities.
- Settings (/settings): To manage user profile and preferences.

Based on the conversation history and the user's latest query, provide a concise and helpful response.
If the user asks where to find something, guide them to the correct page.
Keep your answers short and to the point. Answer in Bahasa Indonesia.

Conversation History:
{{#each history}}
- {{role}}: {{content}}
{{/each}}

User's new query:
- user: {{{query}}}

Your response:
`,
});

const chatbotFlow = ai.defineFlow(
  {
    name: 'chatbotFlow',
    inputSchema: GetChatbotResponseInputSchema,
    outputSchema: GetChatbotResponseOutputSchema,
  },
  async input => {
    const history = input.history.map(msg => ({
      role: msg.role,
      content: [{text: msg.content}],
    }));

    const {output} = await prompt(input);
    return output!;
  }
);
