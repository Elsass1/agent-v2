import { openai } from '@ai-sdk/openai';

/* OpenAI native web search tool */

export const webSearch = openai.tools.webSearch({});
