import { getDateTime } from './dateTime.ts';
import { readFile, writeFile, listFiles, deleteFile } from './file.ts';

// All tools combined for the agent
export const tools = {
  getDateTime,
  readFile,
  writeFile,
  listFiles,
  deleteFile,
};

export { readFile, writeFile, listFiles, deleteFile } from './file.ts';

export const fileTools = {
  readFile,
  writeFile,
  listFiles,
  deleteFile,
};
