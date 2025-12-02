import { generateText, stepCountIs, type ModelMessage } from 'ai';
import { openai } from '@ai-sdk/openai';
import { getTracer, Laminar } from '@lmnr-ai/lmnr';
import 'dotenv/config';
import { tools } from './tools/index.ts';
import { SYSTEM_PROMPT } from './system/prompt.ts';

import type { AgentCallbacks } from '../types.ts';
import { executeTools, type ToolName } from './executeTools.ts';

const MODEL_NAME = 'gpt-5-mini';

Laminar.initialize({
  projectApiKey: process.env.LMNR_API_KEY,
});

export async function runAgent(
  userMessage: string,
  conversationHistory: ModelMessage[],
  callbacks: AgentCallbacks
): Promise<any> {
  // Filter and check if we need to compact the conversation history before starting
  const { text, toolCalls } = await generateText({
    model: openai(MODEL_NAME),
    prompt: userMessage,
    system: SYSTEM_PROMPT,
    tools,
    // stopWhen: stepCountIs(1), // one shot interaction. Stops after one step.
  });
  console.log(text);

  toolCalls.forEach(async (tc) => {
    const result = await executeTools(tc.toolName as any, tc.input);
    console.log(result);
  });
}
runAgent('Hello, what is the current date and time?');
