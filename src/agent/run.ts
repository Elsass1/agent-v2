import { generateText, type ModelMessage } from 'ai';
import { openai } from '@ai-sdk/openai';
import type { AgentCallbacks } from '../types.ts';
import 'dotenv/config';
import { SYSTEM_PROMPT } from './system/prompt.ts';

const MODEL_NAME = 'gpt-5-mini';

export const runAgent = async (
  userMessage: string,
  conversationHistory: ModelMessage[],
  callbacks: AgentCallbacks
) => {
  const { text, usage } = await generateText({
    model: openai(MODEL_NAME),
    prompt: userMessage,
    system: SYSTEM_PROMPT,
  });
  console.log(text);
};

runAgent('Hello, how are you? my name is Brice');
