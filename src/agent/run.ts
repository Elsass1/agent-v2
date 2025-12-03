import { streamText, type ModelMessage } from 'ai';
import { openai } from '@ai-sdk/openai';
import { getTracer } from '@lmnr-ai/lmnr';
import { tools } from './tools/index.ts';
import { executeTools } from './executeTools.ts';
import { SYSTEM_PROMPT } from './system/prompt.ts';
import { Laminar } from '@lmnr-ai/lmnr';
import type { AgentCallbacks, ToolCallInfo } from '../types.ts';
import { filterCompatibleMessages } from './system/filterMessages.ts';
import {
  estimateMessagesTokens,
  getModelLimits,
  isOverThreshold,
  calculateUsagePercentage,
  compactConversation,
  DEFAULT_THRESHOLD,
} from './context/index.ts';

Laminar.initialize({
  projectApiKey: process.env.LMNR_API_KEY,
});

const MODEL_NAME = 'gpt-5-mini';

export async function runAgent(
  userMessage: string,
  conversationHistory: ModelMessage[],
  callbacks: AgentCallbacks
): Promise<ModelMessage[]> {
  //messages array
  // Filter and check if we need to compact the conversation history before starting
  let workingHistory = filterCompatibleMessages(conversationHistory);
  const preCheckTokens = estimateMessagesTokens([
    { role: 'system', content: SYSTEM_PROMPT },
    ...workingHistory,
    { role: 'user', content: userMessage },
  ]);
  const messages: ModelMessage[] = [
    { role: 'system', content: SYSTEM_PROMPT },
    ...workingHistory, //the conversation history so far
    { role: 'user', content: userMessage },
  ];

  const modelLimits = getModelLimits(MODEL_NAME);

  const precheckTokens = estimateMessagesTokens(messages);
  if (isOverThreshold(preCheckTokens.total, modelLimits.contextWindow)) {
    // Compact the conversation
    workingHistory = await compactConversation(workingHistory, MODEL_NAME);
  }

  //we are streaming as tokens come in so we need to piece them all together
  let fullResponse = '';

  while (true) {
    const result = streamText({
      model: openai(MODEL_NAME),
      messages,
      tools,
      experimental_telemetry: {
        isEnabled: true,
        tracer: getTracer(),
      },
    });

    // Report initial token usage
    const reportTokenUsage = () => {
      if (callbacks.onTokenUsage) {
        const usage = estimateMessagesTokens(messages);
        callbacks.onTokenUsage({
          inputTokens: usage.input,
          outputTokens: usage.output,
          totalTokens: usage.total,
          contextWindow: getModelLimits(MODEL_NAME).contextWindow,
          threshold: DEFAULT_THRESHOLD,
          percentage: calculateUsagePercentage(
            usage.total,
            getModelLimits(MODEL_NAME).contextWindow
          ),
        });
      }
    };

    reportTokenUsage();

    const toolCalls: ToolCallInfo[] = [];
    let currentText = '';
    let streamError: Error | null = null;

    try {
      for await (const chunk of result.fullStream) {
        //new token comes in, check the type of text
        if (chunk.type === 'text-delta') {
          currentText += chunk.text;
          callbacks.onToken(chunk.text);
        }

        if (chunk.type === 'tool-call') {
          const input = 'input' in chunk ? chunk.input : {};
          toolCalls.push({
            toolCallId: chunk.toolCallId,
            toolName: chunk.toolName,
            args: input as any,
          });
          callbacks.onToolCallStart(chunk.toolName, input);
        }
      }
    } catch (error) {
      streamError = error as Error;
      // If we have some text, continue processing
      // Otherwise, rethrow if it's not a "no output" error, SYSTEM ERROR
      if (
        !currentText &&
        !streamError.message.includes('No output generated')
      ) {
        throw streamError;
      }
    }

    fullResponse += currentText;

    // If stream errored with "no output" and we have no text, try to recover
    if (streamError && !currentText) {
      // Add a fallback response
      fullResponse =
        "I apologize, but I wasn't able to generate a response. Could you please try rephrasing your message?";
      callbacks.onToken(fullResponse);
      break;
    }

    const finishReason = await result.finishReason;

    if (finishReason !== 'tool-calls' || toolCalls.length === 0) {
      const responseMessages = await result.response;
      messages.push(...responseMessages.messages);
      break;
    }

    const responseMessages = await result.response;
    messages.push(...responseMessages.messages);
    reportTokenUsage();

    let rejected = false;

    // for parallel tool calls, we need to execute them all at once

    for (const tc of toolCalls) {
      const approved = await callbacks.onToolApproval(
        tc.toolName as any,
        tc.args
      );
      if (!approved) {
        rejected = true;
        break;
      }
      const result = await executeTools(tc.toolName as any, tc.args);
      callbacks.onToolCallEnd(tc.toolName, result);

      messages.push({
        role: 'tool',
        content: [
          {
            type: 'tool-result',
            toolCallId: tc.toolCallId,
            toolName: tc.toolName,
            output: { type: 'text', value: result },
          },
        ],
      });
    }

    if (rejected) {
      break;
    }
  }

  callbacks.onComplete(fullResponse);

  return messages;
}
