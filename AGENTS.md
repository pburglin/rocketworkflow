# AGENTS.md - RocketWorkflow Roles

This file defines the roles for building RocketWorkflow.

## Orchestrator (Main Session)
- **Role**: Project lead, coordinates sub-agents, makes final architectural decisions.
- **Model**: deepseek (code-heavy), flash (research).

## Specialist Roles

### 1. Solution Architect
- **Responsibility**: Define data models, API contracts, and system boundaries.
- **Outputs**: `docs/ARCHITECTURE.md`, JSON schema for workflows.
- **Model**: deepseek.

### 2. Frontend Developer
- **Responsibility**: Implement React Flow canvas, node components, and UI.
- **Outputs**: All frontend code in `src/`.
- **Model**: deepseek (code generation).
- **Constraints**: Must use TypeScript. No external API calls except to local backend.

### 3. Backend Developer
- **Responsibility**: Implement workflow persistence API, export logic.
- **Outputs**: Backend API in `server/` or integrated with Project Horizon.
- **Model**: deepseek.

### 4. QA Engineer
- **Responsibility**: Validate workflow execution, edge cases, export format.
- **Outputs**: Test plans, bug reports.
- **Model**: flash (broad validation).

## Execution Model
1. **Architect** creates the blueprint.
2. **Frontend Dev** implements the visual canvas.
3. **Backend Dev** implements storage and export.
4. **QA** validates the full loop.
5. **Orchestrator** integrates with Project Horizon.

## Constraints
- Local-only: No cloud services.
- OpenClaw native: Must run within OpenClaw environment.
- Minimal dependencies: Prefer lightweight libraries.
