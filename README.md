# RocketWorkflow 🚀

A visual multi-agent workflow builder for OpenClaw. Design, validate, and export agent workflows using an intuitive drag-and-drop interface.

## Screenshot

![RocketWorkflow Screenshot](docs/screenshot.jpg)

## Features

- **Visual Canvas** - Drag-and-drop workflow builder with React Flow
- **4 Node Types:**
  - 🤖 **Agent** - AI-powered task processors (Flash, DeepSeek, MiniMax, Ollama)
  - ⚡ **Trigger** - Start workflows manually, on schedule (cron), via WhatsApp, or webhook
  - 🔧 **Tool** - Execute shell commands, web search, web fetch, send messages, TTS
  - 🔀 **Router** - Conditional branching based on JavaScript expressions
- **Live Editing** - Click any node to edit its configuration in real-time
- **Variable Passing** - Define which variables flow between connected nodes
- **Validate & Execute** - Simulate workflow execution and see the execution path
- **Export Options:**
  - 📥 **JSON** - Backup and share workflow definitions
  - 🚀 **OpenClaw** - Generate executable shell scripts for OpenClaw

## Quick Start

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build
```

Access the app at: http://localhost:5177

## Usage

1. **Add Nodes** - Drag nodes from the left palette onto the canvas
2. **Connect Nodes** - Drag from an output handle to an input handle
3. **Edit Nodes** - Click any node to open the configuration panel
4. **Edit Connections** - Click any edge to manage variable passing
5. **Validate** - Click "Validate & Execute" to simulate the workflow
6. **Export** - Save as JSON or OpenClaw script

## Architecture

- **Frontend:** React + TypeScript + Vite
- **Visual Canvas:** @xyflow/react (React Flow)
- **Storage:** Local JSON/Markdown files (100% local-only)
- **Export:** JSON workflow definitions + OpenClaw shell scripts

## Local-Only Design

RocketWorkflow is designed to work entirely offline:
- No cloud dependencies
- No external API calls for data storage
- Workflows stored as local JSON files
- Export to OpenClaw for execution

## License

MIT
