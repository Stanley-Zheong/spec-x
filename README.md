# spec-x

spec-x is an AI-native system for spec-driven development. It is a fork of OpenSpec that introduces the GEARS format and the DIG documentation structure to provide a more structured and predictable workflow for AI-assisted engineering.

## Quick Start

Initialize spec-x in your project and set up the DIG structure:

```bash
npx @spec-x/cli init          # Initialize in your project
spec-x scaffold               # Create specs/ directory with DIG structure
spec-x new change my-feature  # Create a new change
spec-x propose                # Propose a change (GEARS format)
spec-x status                 # Check progress
```

## Key Features

- **Two schemas**: Choose between spec-driven (classic GWT) and gears-driven (GEARS format) workflows.
- **DIG structure**: Organize documentation into Decisions (ADRs), Iterations (with Goals), and User/Dev/Test viewpoints.
- **GEARS format**: A structured requirement format: [Where] [When] The subject shall behavior.
- **Delta specs**: Track requirements as ADDED, MODIFIED, or REMOVED to maintain a clear history of changes.
- **Auto-discovery**: Custom schemas are automatically discovered from the schemas/<name>/schema.yaml directory.

## Schema System

spec-x uses an artifact graph system where each schema defines a specific workflow. A typical workflow moves from a proposal to detailed specs, then to technical design, and finally to implementation tasks. Schemas are auto-discovered, allowing teams to define their own custom processes and artifact relationships.

## GEARS Format Reference

The GEARS format provides a precise way to define requirements that both humans and AI can easily parse:

```markdown
[Where <precondition>]
[When <trigger>]
The <subject> shall <behavior>.

#### Scenario: <name>
- **WHEN** <action>
- **THEN** <expected result>
```

## DIG Structure

The DIG (Decisions, Iterations, Goals) structure ensures that every change has a clear rationale and measurable objectives:

```
specs/
├── decisions/       # Architecture Decision Records (ADRs)
├── iterations/      # Iteration Records with specific Goals
├── user/           # User-facing behavior specifications
├── dev/            # Implementation and technical specifications
└── test/           # Acceptance test specifications and plans
```

## Commands Overview

- **init**: Initialize spec-x in a new or existing project.
- **scaffold**: Create the recommended DIG directory structure and agent instructions.
- **new change**: Start a new feature or bugfix change request.
- **change/show**: Display details of the current or specified change.
- **list**: List all active and archived changes.
- **view**: Open a specific artifact for viewing.
- **validate**: Check specs and artifacts against their schema definitions.
- **archive**: Move completed changes to the archive.
- **propose**: Generate a formal proposal for a change using the GEARS format.
- **status**: Show the current state of the project and active changes.
- **instructions**: Manage AI agent instruction files.
- **schemas**: List and manage available schemas.
- **update**: Refresh project configuration and agent guidance.
- **feedback**: Provide feedback on the tool or specific specs.

## Differences from OpenSpec

spec-x evolves the OpenSpec foundation with several key enhancements:

- **Rebranded**: Fully transitioned to the spec-x identity.
- **GEARS Format**: Added the GEARS requirement format as a first-class alternative to GWT.
- **DIG Structure**: Introduced a standardized directory structure for decisions, iterations, and multi-viewpoint specs.
- **Scaffold Command**: Added a dedicated command to quickly set up the recommended project structure.
- **Agent Instructions**: Includes scaffolded instruction files to help AI agents follow the spec-x workflow.

## License

MIT
