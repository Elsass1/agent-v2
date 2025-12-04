# Build an AI Agent from Scratch V2 Workshop

**Course by Scott Moss**

- View the [course notes](https://publish.obsidian.md/agents-v2/01-Intro-to-Agents)

## What this agent can do

An AI-powered general-purpose agent built from scratch in TypeScript that can:

- **Orchestrate tools** on your machine: reading and transforming files, calling APIs, executing shell commands
- **Maintain conversation history** with intelligent context management and compaction
- **Use tool calling** to select appropriate tools and generate correct arguments
- **Handle complex multi-step workflows** by chaining multiple tools together
- **Search the web** and incorporate live information into responses
- **Execute shell commands** with human approval for safety
- **Read and write files** with filesystem tools
- **Run evaluations** to test agent performance on single-turn and multi-turn tasks
- **Implement Human-in-the-Loop (HITL)** guardrails for sensitive operations

The agent intelligently decides which tools to use based on your requests, combining multiple tools in sequence to accomplish complex tasks.

## Product images

![the agent can search the web](public/agent-can-search-web.png)

![the agent has access to the terminal](public/agent-can-access-terminal.png)

![the agent can read the codebase](public/agent-can-read-codebase.png)

![the agent can access to his tools](public/checking-tools.png)

![human in the loop](public/HITL.png)

## How It Works

The agent uses modern AI SDK patterns to:

1. **Analyze user requests** and determine which tools are needed
2. **Execute tools in sequence**, passing results between them
3. **Maintain conversation memory** with intelligent context compaction
4. **Manage token limits** through summarization and retrieval
5. **Include approval flows** for sensitive operations like shell commands
6. **Generate human-like responses** based on tool outputs and conversation history

## Features

🤖 **AI Agent Core**: Built from scratch with tool-calling capabilities and conversation loop

🧠 **Context Management**: Intelligent message history compaction and token limit handling

🎯 **Tool Integration**: File system tools, web search, shell execution, and date/time utilities

📊 **Evaluation System**: Comprehensive testing framework for both single-turn and multi-turn agent performance

🛡️ **Human-in-the-Loop**: Approval flows for sensitive operations like shell commands

💬 **Interactive CLI**: Terminal interface with loading indicators and real-time tool execution

🔧 **TypeScript-First**: Full type safety with Zod schemas and modern development practices

## Prerequisites

- Node.js version 20+ or Bun v1.0.20+
- OpenAI API key (get one at [OpenAI Platform](https://platform.openai.com/api-keys))
- Basic familiarity with TypeScript and command line

## Setup

Clone, install dependencies, and build:

```bash
git clone <[repository-url](https://github.com/Elsass1/agent-v2.git)>
cd agents-v2
npm install
npm run build
# or
bun install && bun run build
```

## Environment Variables

Create a `.env` file in the root directory:

```bash
OPENAI_API_KEY='your-openai-api-key-here'
LMNR_API_KEY='your-lmnr-api-key-here'
```

## Usage

### Running the Agent

After building the project, start the interactive CLI:

```bash
npm start
```

The agent will start and you can begin asking questions. You can also pass a message directly:

```bash
npm start "What files are in the src directory?"
```

For development (with hot reload, skips the build step):

```bash
npm run dev
# or
bun run dev
```

### Running Evaluations

Test agent performance with built-in evaluations:

```bash
# Single-turn file tools evaluation
npm run eval:file-tools
# or
bun run eval:file-tools

# Single-turn shell tools evaluation
npm run eval:shell-tools
# or
bun run eval:shell-tools

# Multi-turn agent evaluation
npm run eval:agent
# or
bun run eval:agent
```

### Example Interactions

**File System Operations:**

```
User: "Show me all the TypeScript files in the src directory"
Agent: Uses file tools to list and read files, then summarizes the codebase structure
```

**Web Search Integration:**

```
User: "What's the latest news about AI agents?"
Agent: Calls web search tool, processes results, and provides summarized information
```

**Shell Command Execution:**

```
User: "Create a new directory called 'test' and list its contents"
Agent: Requests approval for shell command, executes mkdir and ls, shows results
```

**Multi-Tool Workflows:**

```
User: "Find all .ts files, count how many there are, then create a summary"
Agent: Chains file search, counting, and text generation tools
```

## Project Structure

```
src/
├── agent/
│   ├── context/
│   │   ├── compaction.ts      # Message history compaction and token management
│   │   ├── index.ts           # Context management utilities
│   │   ├── modelLimits.ts     # Token limits for different models
│   │   └── tokenEstimator.ts  # Token counting and estimation
│   ├── executeTools.ts        # Tool execution logic
│   ├── run.ts                 # Main agent loop and conversation handling
│   ├── system/
│   │   ├── filterMessages.ts  # Message filtering and processing
│   │   └── prompt.ts          # System prompts and instructions
│   └── tools/
│       ├── dateTime.ts        # Date/time utility tool
│       ├── file.ts            # File system operations
│       ├── index.ts           # Tool registry
│       ├── shell.ts           # Shell command execution
│       └── webSearch.ts       # Web search capabilities
├── cli.ts                     # Command line interface
├── index.ts                   # Main entry point
├── types.ts                   # TypeScript type definitions
└── ui/                        # React-based UI components
    ├── App.tsx
    ├── components/
    │   ├── Input.tsx
    │   ├── MessageList.tsx
    │   ├── Spinner.tsx
    │   ├── TokenUsage.tsx
    │   ├── ToolApproval.tsx
    │   └── ToolCall.tsx
    └── index.tsx

evals/                         # Evaluation system
├── agent-multiturn.eval.ts    # Multi-turn conversation evaluations
├── data/                      # Test data and scenarios
├── evaluators.ts              # Evaluation utilities
├── executors.ts               # Test execution logic
├── file-tools.eval.ts         # File system tool evaluations
├── mocks/                     # Mock implementations for testing
├── shell-tools.eval.ts        # Shell tool evaluations
├── types.ts                   # Evaluation types
└── utils.ts                   # Evaluation utilities

notes/                         # Course notes and documentation
└── [01-09]*.md                # Individual lesson notes
```

## Tools Included

### File System Tools

Read, write, search, and manipulate files and directories with full filesystem access.

### Web Search Tool

Search the web and incorporate live information into agent responses.

### Shell Tool

Execute system commands with human approval flows for safety.

### Date/Time Tool

Get current date and time information.

## Built With

- **TypeScript** - Type-safe development
- **AI SDK** - Modern AI integration (@ai-sdk/openai, ai)
- **Zod** - Schema validation and type safety
- **Ink** - React-based terminal interfaces
- **ShellJS** - Cross-platform shell command execution
- **LMNR** - Agent evaluation framework
- **Biome** - Fast code formatting and linting

## Course Information

This project is part of the "Build an AI Agent from Scratch V2" workshop by Scott Moss, available on Frontend Masters.

## Contributing

This is an educational project from the Frontend Masters course. Feel free to explore, modify, and learn from the codebase!

## License

This project is provided for educational purposes as part of the Frontend Masters "Build an AI Agent from Scratch V2" course by Scott Moss. All rights reserved.
