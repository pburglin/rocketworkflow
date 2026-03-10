# PRD.md - RocketWorkflow

## 1. Vision
RocketWorkflow is a visual orchestration layer for OpenClaw. It allows users to design, deploy, and maintain complex multi-agent workflows using a "box-and-wire" visual interface. Instead of writing complex agent briefs manually, users can compose them visually.

## 2. Target Audience
- **Pedro (The Human)**: To automate complex multi-step tasks like resume tailoring, job searching, and system maintenance.
- **Power Users**: Users who want to visualize agent dependencies and data flows.

## 3. Core Features
- **Visual Canvas**: Drag-and-drop interface for agents, tools, and triggers.
- **Node-Based Architecture**:
  - **Agent Nodes**: Specialized sub-agents (e.g., PM, Developer, QA).
  - **Tool Nodes**: Direct tool invocations (e.g., shell, web_search, email).
  - **Router Nodes**: Logical branching based on agent output.
  - **Trigger Nodes**: Cron, WhatsApp inbound, or manual start.
- **State Preservation**: Save and resume complex workflow states.
- **Local-Only**: Strictly local implementation following the Rocket series architecture (no cloud dependencies).
- **Project Horizon Integration**: Status and logs reported back to the main dashboard.

## 4. Technical Stack (Proposed)
- **Frontend**: React + TypeScript + Vite (consistent with RocketMe/Project Horizon).
- **Visual Engine**: React Flow or similar local library.
- **Backend**: Node.js/Express (shared with Project Horizon or standalone).
- **Storage**: Local JSON/Markdown files.

## 5. Success Criteria
- [ ] Create a 3-agent workflow visually.
- [ ] Export workflow to a runnable OpenClaw script/config.
- [ ] Visual real-time monitoring of agent turns.
