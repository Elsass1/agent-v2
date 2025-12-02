import { tools } from './tools/index.ts';
export type ToolName = keyof typeof tools;

//here your could have another LLM summarize the tool outputs to prevent burning too much context tokens.
export const executeTools = async (name: ToolName, args: any) => {
  const tool = tools[name];

  if (!tool) {
    return 'Sorry, this tool is not ready yet, use something else or better, let the user know and ask him what other tool to use.';
  }

  const execute = tool.execute!;

  const result = await execute(args as any, {
    toolCallId: '',
    messages: [],
  });

  return String(result);
};
