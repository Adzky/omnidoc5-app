'use client';
import { config } from 'dotenv';
config();

import '@/ai/flows/generate-indonesian-contract-draft.ts';
import '@/ai/flows/generate-korean-contract-draft.ts';
import '@/ai/flows/get-legal-decision-making-support.ts';
import '@/ai/flows/translate-legal-document.ts';
import '@/ai/flows/validate-legal-translation.ts';
import '@/ai/flows/chatbot.ts';
