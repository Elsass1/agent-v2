import { tool } from 'ai';
import { z } from 'zod';

export const getDateTime = tool({
  // describe what the tool does. Scott recommends to explain what the tool is and when to use it.
  description:
    'return the current date and time. Useful when you need to know the current date and time.',
  inputSchema: z.object({}),
  // what code to run when the tool is called.
  execute: async () => {
    return new Date().toISOString();
  },
});
