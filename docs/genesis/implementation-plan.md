# Spec-x Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Create a unified spec-driven development tool (spec-x) by cloning OpenSpec, rebranding it, and layering spex's GEARS format + DIG documentation structure on top.

**Architecture:** OpenSpec (~100 TypeScript source files, 264K lines) provides the proposal→design→tasks→archive workflow engine with schema-driven artifact graph. Spex (~10 source files) provides GEARS spec format and DIG directory structure. The merge is a fusion: rename all openspec references to spec-x, then add GEARS as a second schema alongside the existing spec-driven schema, with DIG templates in the scaffold command.

**Tech Stack:** TypeScript 5.9, Node.js ≥20.19.0, ESM, Commander 14, zod, pnpm, Vitest

---

## Phase 0: Baseline Verification

### Task 0.1: Verify Prerequisites

**Files:** (none)

- [ ] **Step 1: Check Node.js version**

```bash
node --version
# Expected: v20.19.0 or higher
# If lower: stop and upgrade
```

- [ ] **Step 2: Check pnpm is installed**

```bash
pnpm --version
# Expected: 8.x or higher
```

### Task 0.2: Clone and Build OpenSpec

**Files:**
- Create: `/tmp/openspec-work/` (temp working copy)

- [ ] **Step 1: Clone OpenSpec**

```bash
git clone --depth 1 https://github.com/Fission-AI/OpenSpec.git /tmp/openspec-work
```

- [ ] **Step 2: Install dependencies**

```bash
cd /tmp/openspec-work
pnpm install --frozen-lockfile
```

Expected: no errors, all dependencies resolved.

- [ ] **Step 3: Build the project**

```bash
node build.js
```

Expected: exit code 0, `dist/` directory created with compiled JS.

- [ ] **Step 4: Run tests to verify baseline**

```bash
pnpm test
```

Expected: all tests pass. Note the total count for regression checking.

---

## Phase 1: Create spec-x Repository

### Task 1.1: Copy and Initialize New Repo

**Files:**
- Create: `~/Documents/codebases/spec-x/`
- Delete: `/tmp/openspec-work/.git/`
- Create: `/tmp/openspec-work/.git/` (fresh)

- [ ] **Step 1: Copy OpenSpec to final location and init new git**

```bash
SPECX_DIR=~/Documents/codebases/spec-x
cp -R /tmp/openspec-work/. "$SPECX_DIR"/
cd "$SPECX_DIR"
rm -rf .git
git init
git add -A
git commit -m "Initial fork from OpenSpec v1.3.1"
```

Expected: fresh git repo with no history, all files committed.

### Task 1.2: Update package.json

**Files:**
- Modify: `~/Documents/codebases/spec-x/package.json`

- [ ] **Step 1: Update name, bin, description, homepage**

Change in `package.json`:
```json
{
  "name": "@spec-x/cli",
  "version": "0.1.0",
  "description": "AI-native system for spec-driven development — GEARS + DIG + proposal-to-archive workflow",
  "bin": {
    "spec-x": "./bin/spec-x.js"
  },
  "homepage": "https://github.com/your-org/spec-x",
  "repository": {
    "type": "git",
    "url": "https://github.com/your-org/spec-x"
  },
  "author": "spec-x Contributors"
}
```

- [ ] **Step 2: Update build output path references**

The `bin` entry changes from `./bin/openspec.js` → `./bin/spec-x.js`.

- [ ] **Step 3: Verify change**

```bash
cd ~/Documents/codebases/spec-x
node -e "const p = require('./package.json'); console.log(p.name, p.bin)"
# Expected: @spec-x/cli { 'spec-x': './bin/spec-x.js' }
```

### Task 1.3: Create bin/spec-x.js

**Files:**
- Create: `~/Documents/codebases/spec-x/bin/spec-x.js`
- Delete: `~/Documents/codebases/spec-x/bin/openspec.js`

- [ ] **Step 1: Create bin/spec-x.js**

```javascript
#!/usr/bin/env node
import '../dist/cli/index.js';
```

- [ ] **Step 2: Delete old binary**

```bash
rm ~/Documents/codebases/spec-x/bin/openspec.js
```

- [ ] **Step 3: Make new binary executable**

```bash
chmod +x ~/Documents/codebases/spec-x/bin/spec-x.js
```

### Task 1.4: Global Rename — CLI Entry Point

**Files:**
- Modify: `~/Documents/codebases/spec-x/src/cli/index.ts`

- [ ] **Step 1: Rename CLI program name**

In `src/cli/index.ts`, change:
```typescript
program
  .name('openspec')
  .description('AI-native system for spec-driven development')
  .version(version);
```
to:
```typescript
program
  .name('spec-x')
  .description('Spec-driven development with GEARS format and DIG documentation structure')
  .version(version);
```

- [ ] **Step 2: Rename comment references from "openspec" to "spec-x"**

Search for all comments containing "openspec" in this file and update:
- `// Shutdown telemetry after command completes` → (no change needed, that's fine)
- `// Hidden alias: 'experimental' -> 'init' for backwards compatibility` → keep as-is
- Update: `'openspec/commands/', findWorkspaceRoot` → `'spec-x/'`

Wait — this is getting too granular for a single-step plan. Let me take a different approach for the rename.

### Task 1.4: Sweeping Search-and-Replace (openspec → spec-x)

**Files:**
- All `.ts`, `.md`, `.json`, `.js`, `.yaml` files in the repo

> This task sweeps across ALL files. Each search-and-replace is one bash command. After the sweep, we build and fix edge cases.

- [ ] **Step 1: Sweep rename in source code**

```bash
cd ~/Documents/codebases/spec-x
# Core: package names, binary names, command names
find . -type f \( -name "*.ts" -o -name "*.js" -o -name "*.json" -o -name "*.md" -o -name "*.yaml" -o -name "*.yml" \) \
  ! -path "./node_modules/*" ! -path "./.git/*" ! -path "./dist/*" \
  -exec sed -i '' 's/OpenSpec/spec-x/g' {} \;
```

- [ ] **Step 2: Lowercase sweep (openspec → spec-x)**

```bash
find . -type f \( -name "*.ts" -o -name "*.js" -o -name "*.json" -o -name "*.md" -o -name "*.yaml" -o -name "*.yml" \) \
  ! -path "./node_modules/*" ! -path "./.git/*" ! -path "./dist/*" \
  -exec sed -i '' 's/openspec/spec-x/g' {} \;
```

- [ ] **Step 3: Uppercase sweep (OPENSPEC → SPECX)**

```bash
find . -type f \( -name "*.ts" -o -name "*.js" -o -name "*.json" -o -name "*.md" \) \
  ! -path "./node_modules/*" ! -path "./.git/*" ! -path "./dist/*" \
  -exec sed -i '' 's/OPENSPEC/SPECX/g' {} \;
```

- [ ] **Step 4: Verify no remaining openspec references**

```bash
cd ~/Documents/codebases/spec-x
grep -r "openspec" --include="*.ts" --include="*.js" --include="*.json" --include="*.md" \
  --exclude-dir=node_modules --exclude-dir=.git --exclude-dir=dist . | grep -v "node_modules" | grep -v "openspec-parallel" | head -20
```

Expected: 0 matches (the only remaining could be changelog references or git history — we have none since we re-inited).

- [ ] **Step 5: Build and check for compilation errors**

```bash
cd ~/Documents/codebases/spec-x
node build.js 2>&1 | head -50
```

Expected: build succeeds. If errors, fix them individually.

### Task 1.5: Fix Sweep Residuals

**Files:** (any files with compilation errors from Task 1.4 Step 5)

> The sweeping sed may have corrupted some references. Fix each issue found during build.

- [ ] **Step 1: Fix specific build errors one at a time**

Run build, capture first error, fix, repeat:
```bash
node build.js 2>&1 | head -20
```

Common fix areas:
1. **Import paths**: `from '../../spec-x/...'` should be `from '../../spec/...'` — some paths contain `openspec` as directory names
2. **Config constants**: `OPENSPEC_DIR_NAME` constant may need updating
3. **CLI command references**: Help text, command descriptions mentioning old name
4. **URL references**: GitHub URLs pointing to Fission-AI/OpenSpec

- [ ] **Step 2: Repeat build until clean**

Run `node build.js` — fix each error until exit code 0.

### Task 1.6: Run Tests (Post-Rename)

**Files:** (none — running test suite)

- [ ] **Step 1: Run test suite**

```bash
cd ~/Documents/codebases/spec-x
pnpm test 2>&1 | tail -30
```

Expected: all tests pass (same count as Phase 0 baseline).

- [ ] **Step 2: Fix test failures**

If any tests fail, fix each individually. Common issues:
- Snapshot files referencing "openspec"
- Test fixtures with old directory names
- Expected output strings with old binary name

- [ ] **Step 3: Commit Phase 1 result**

```bash
cd ~/Documents/codebases/spec-x
git add -A
git commit -m "Phase 1: Rebrand OpenSpec v1.3.1 → spec-x v0.1.0"
```

---

## Phase 2: Add DIG Directory Structure + Scaffold Command

### Task 2.1: Create DIG Directory Template Files

**Files:**
- Create: `~/Documents/codebases/spec-x/src/scaffold/`

- [ ] **Step 1: Create scaffold directory**

```bash
mkdir -p ~/Documents/codebases/spec-x/src/scaffold/specs/{decisions,iterations,user,dev,test}
```

- [ ] **Step 2: Create meta.md template**

```markdown
File: src/scaffold/specs/meta.md

# Spec Index

This directory contains the complete specification for this project,
organized using the DIG (Decisions, Iterations, Goals) structure.

## Structure

- `decisions/` — Architecture Decision Records (ADRs)
- `iterations/` — Iteration Records with Goals and task tracking
- `user/` — User-facing behavior specifications
- `dev/` — Developer-facing implementation specifications
- `test/` — Test/acceptance specifications

## Format

Specs use **GEARS** format:

[Where <precondition>]
[When <trigger>]
The <subject> shall <behavior>.

### Scenario: <name>
- **WHEN** <action>
- **THEN** <expected result>
```

- [ ] **Step 3: Create map.md template**

```markdown
File: src/scaffold/specs/map.md

# Spec Map

| Area | User Spec | Dev Spec | Test Spec | Status |
|------|-----------|----------|-----------|--------|
```

- [ ] **Step 4: Create ADR template**

```markdown
File: src/scaffold/specs/decisions/000-spec-structure-format.md

# ADR-000: Spec Structure Format

**Status:** Proposed
**Date:** YYYY-MM-DD

## Context

[Describe the problem or decision context]

## Decision

[Describe the decision made]

## Consequences

[Describe the consequences of this decision]
```

- [ ] **Step 5: Create iteration template**

```markdown
File: src/scaffold/specs/iterations/000-template.md

# IR-000: [Iteration Goal]

**Goal:** [One-sentence description of what this iteration achieves]

## Tasks

- [ ] Task 1: [Description]
- [ ] Task 2: [Description]

## Status

[In Progress / Completed / Cancelled]
```

- [ ] **Step 6: Create .gitkeep files**

```bash
touch ~/Documents/codebases/spec-x/src/scaffold/specs/{user,dev,test}/.gitkeep
```

### Task 2.2: Create Scaffold Logic

**Files:**
- Create: `~/Documents/codebases/spec-x/src/scaffold/index.ts`

- [ ] **Step 1: Create scaffold function**

```typescript
File: src/scaffold/index.ts

import path from 'path';
import { promises as fs } from 'fs';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const SCAFFOLD_SPECS_DIR = path.resolve(__dirname, 'specs');

export interface ScaffoldOptions {
  targetDir?: string;
  force?: boolean;
}

export async function scaffoldProject(options: ScaffoldOptions = {}): Promise<void> {
  const targetDir = options.targetDir || process.cwd();
  const specDir = path.join(targetDir, 'specs');

  // Check if spec dir already exists
  try {
    await fs.access(specDir);
    if (!options.force) {
      console.log('specs/ already exists. Use --force to overwrite.');
      return;
    }
  } catch {
    // Directory doesn't exist — good to create
  }

  // Copy scaffold templates
  await fs.cp(SCAFFOLD_SPECS_DIR, specDir, {
    recursive: true,
    // Don't overwrite if force is false (already checked above)
    errorOnExist: false,
  });

  console.log(`Created specs/ directory at ${specDir}`);
}
```

### Task 2.3: Register Scaffold Command in CLI

**Files:**
- Modify: `~/Documents/codebases/spec-x/src/cli/index.ts`

- [ ] **Step 1: Add scaffold import and command**

Add near other imports in `src/cli/index.ts`:
```typescript
import { scaffoldProject } from '../scaffold/index.js';
```

Add after the `new` command block (around line 523, before `program.parse()`):
```typescript
program
  .command('scaffold')
  .description('Create specs/ directory with DIG structure (decisions, iterations, user, dev, test)')
  .option('--force', 'Overwrite existing specs/ directory')
  .option('-d, --dir <path>', 'Target directory (default: current directory)')
  .action(async (options?: { force?: boolean; dir?: string }) => {
    try {
      await scaffoldProject({
        targetDir: options?.dir,
        force: options?.force,
      });
    } catch (error) {
      console.error(`Error: ${(error as Error).message}`);
      process.exit(1);
    }
  });
```

### Task 2.4: Build and Verify Scaffold Command

- [ ] **Step 1: Build**

```bash
cd ~/Documents/codebases/spec-x
node build.js
```

Expected: build succeeds.

- [ ] **Step 2: Test scaffold in temp dir**

```bash
TMPDIR=$(mktemp -d)
cd $TMPDIR
~/Documents/codebases/spec-x/bin/spec-x.js scaffold
ls -R specs/
# Expected: specs/ with decisions/ iterations/ user/ dev/ test/ + meta.md + map.md
```

- [ ] **Step 3: Test idempotency (scaffold again should not fail)**

```bash
cd $TMPDIR
~/Documents/codebases/spec-x/bin/spec-x.js scaffold
# Expected: "specs/ already exists" message
rm -rf $TMPDIR
```

- [ ] **Step 4: Commit**

```bash
cd ~/Documents/codebases/spec-x
git add -A
git commit -m "Phase 2: Add DIG scaffold command with GEARS-ready templates"
```

---

## Phase 3: Add GEARS-Driven Schema

### Task 3.1: Create GEARS Schema Definition

**Files:**
- Create: `~/Documents/codebases/spec-x/schemas/gears-driven/schema.yaml`

- [ ] **Step 1: Create schema directory and schema file**

```bash
mkdir -p ~/Documents/codebases/spec-x/schemas/gears-driven/templates
```

```yaml
File: schemas/gears-driven/schema.yaml

name: gears-driven
version: 1
description: GEARS-driven development with DIG structure — uses GEARS format for specs, DIG for documentation organization
artifacts:
  - id: proposal
    generates: proposal.md
    description: Initial proposal document outlining the change
    template: proposal.md
    instruction: |
      Create the proposal document that establishes WHY this change is needed.

      Sections:
      - **Intent**: What problem does this solve? Maps to the IR Goal.
      - **Scope**: What areas are affected (user/dev/test viewpoints)
      - **Approach**: High-level approach

      Each proposed spec requirement should be expressible in GEARS format.
      Keep it concise (1-2 pages).
    requires: []

  - id: specs
    generates: "specs/**/*.md"
    description: Detailed specifications in GEARS format
    template: spec.md
    instruction: |
      Create specification files using GEARS syntax:

      [Where <precondition>] [While <state>] [When <trigger>]
      The <subject> shall <behavior>.

      Organize by viewpoint:
      - specs/user/<domain>/spec.md — user-facing behavior
      - specs/dev/<domain>/spec.md — implementation requirements
      - specs/test/<domain>/spec.md — acceptance criteria

      Delta operations:
      - ## ADDED Items: new requirements
      - ## MODIFIED Items: changed requirements (include full updated content)
      - ## REMOVED Items: deprecated requirements (include Reason + Migration)

      Each requirement MUST have at least one Scenario with WHEN/THEN steps.
    requires:
      - proposal

  - id: design
    generates: design.md
    description: Technical design document
    template: design.md
    instruction: |
      Create the design document explaining HOW to implement the change.
      Same format as spec-driven schema design phase.
    requires:
      - proposal

  - id: tasks
    generates: tasks.md
    description: Implementation checklist
    template: tasks.md
    instruction: |
      Create trackable implementation tasks grouped by area.
      Same format as spec-driven schema tasks phase.
    requires:
      - specs
      - design

apply:
  requires: [tasks]
  tracks: tasks.md
  instruction: |
    Read context files, work through pending tasks, mark complete as you go.
```

### Task 3.2: Create GEARS Templates

**Files:**
- Create: `~/Documents/codebases/spec-x/schemas/gears-driven/templates/proposal.md`
- Create: `~/Documents/codebases/spec-x/schemas/gears-driven/templates/spec.md`
- Create: `~/Documents/codebases/spec-x/schemas/gears-driven/templates/design.md`
- Create: `~/Documents/codebases/spec-x/schemas/gears-driven/templates/tasks.md`

- [ ] **Step 1: Create proposal.md template**

```markdown
File: schemas/gears-driven/templates/proposal.md

# Proposal: {Change Name}

## Intent

[What problem does this solve? Why now? This maps to the Iteration Goal.]

## Scope

- **User specs affected:** [list user/ domains]
- **Dev specs affected:** [list dev/ domains]
- **Test specs affected:** [list test/ domains]

## Approach

[High-level approach. 1-3 paragraphs.]

## Impact

[Affected code, APIs, dependencies, or systems.]
```

- [ ] **Step 2: Create spec.md template**

```markdown
File: schemas/gears-driven/templates/spec.md

## ADDED Requirements

### Requirement: {requirement-name}

[Where <precondition>]
[When <trigger>]
The <system> shall <behavior>.

#### Scenario: {scenario-name}
- **WHEN** <action>
- **THEN** <expected result>

## MODIFIED Requirements

## REMOVED Requirements
```

- [ ] **Step 3: Copy design and task templates from spec-driven schema**

```bash
cp ~/Documents/codebases/spec-x/schemas/spec-driven/templates/design.md \
   ~/Documents/codebases/spec-x/schemas/gears-driven/templates/design.md
cp ~/Documents/codebases/spec-x/schemas/spec-driven/templates/tasks.md \
   ~/Documents/codebases/spec-x/schemas/gears-driven/templates/tasks.md
```

### Task 3.3: Register GEARS Schema in Schema Discovery

**Files:**
- Modify: `~/Documents/codebases/spec-x/src/core/schemas/` (the schema discovery mechanism)

> Note: `schemas/` directories are auto-discovered by OpenSpec's schema resolution system (`schemas/<name>/schema.yaml` at the project root). Copying the files is usually sufficient, but check if there's a registry.

- [ ] **Step 1: Check schema auto-discovery**

```bash
cd ~/Documents/codebases/spec-x
grep -r "schema" --include="*.ts" src/core/schemas/ | grep -i "discover\|scan\|find\|list" | head -10
```

If auto-discovered, no code change needed — the schema directory is automatically picked up.

- [ ] **Step 2: If needed, add schema to registry**

Only if Task 3.3 Step 1 shows a manual registry. For OpenSpec's current code, examine `src/core/artifact-graph/schema.ts`.

### Task 3.4: Build and Verify GEARS Schema

- [ ] **Step 1: Build**

```bash
cd ~/Documents/codebases/spec-x
node build.js
```

Expected: build succeeds.

- [ ] **Step 2: Test schema discovery**

```bash
cd ~/Documents/codebases/spec-x
node bin/spec-x.js schemas --json
# Expected: includes both "spec-driven" and "gears-driven"
```

- [ ] **Step 3: Run full test suite**

```bash
pnpm test 2>&1 | tail -20
```

Expected: all tests pass.

- [ ] **Step 4: Commit**

```bash
git add -A
git commit -m "Phase 3: Add GEARS-driven schema and templates"
```

---

## Phase 4: Agent Specs Integration

### Task 4.1: Create Agent Specs Content

**Files:**
- Create: `~/Documents/codebases/spec-x/src/scaffold/agent-specs.txt`

- [ ] **Step 1: Create agent-specs.txt**

```markdown
File: src/scaffold/agent-specs.txt

## Specs (Source of Truth)

- Canonical specs live in `specs/`. Start with `specs/map.md`.
- Specs use **GEARS syntax**:
  [Where <precondition>] [When <trigger>]
  The <subject> shall <behavior>.
- **DIG structure**: `decisions/` for ADRs, `iterations/` with Goals.
- **Three viewpoints**: `user/`, `dev/`, `test/`.
- Before coding, read relevant spec files first.
```

### Task 4.2: Integrate Agent Specs Injection

**Files:**
- Modify: `~/Documents/codebases/spec-x/src/core/init.ts` (the CLAUDE.md/AGENTS.md generation)

- [ ] **Step 1: Find where agent instructions are written**

```bash
cd ~/Documents/codebases/spec-x
grep -l "CLAUDE.md\|AGENTS.md\|agent-specs" src/**/*.ts
```

Modify the relevant instruction generation file(s) to include GEARS/DIG content.

- [ ] **Step 2: Add GEARS instructions to the agent injection logic**

In the instruction generation code, append GEARS-specific content found in `src/scaffold/agent-specs.txt`.

### Task 4.3: Build and Verify Agent Instructions

- [ ] **Step 1: Build**

```bash
cd ~/Documents/codebases/spec-x
node build.js
```

- [ ] **Step 2: Test init in temp dir**

```bash
TMPDIR=$(mktemp -d)
cd $TMPDIR
~/Documents/codebases/spec-x/bin/spec-x.js init .
# Check that CLAUDE.md or AGENTS.md contains GEARS instructions
grep -i "GEARS\|shall\|DIG\|decisions" CLAUDE.md 2>/dev/null || \
grep -i "GEARS\|shall\|DIG\|decisions" AGENTS.md 2>/dev/null
```

- [ ] **Step 3: Commit**

```bash
cd ~/Documents/codebases/spec-x
git add -A
git commit -m "Phase 4: Add GEARS/DIG agent instruction injection"
```

---

## Phase 5: Cleanup and Polish

### Task 5.1: Remove Legacy Files

**Files:**
- Delete: `~/Documents/codebases/spec-x/README_OLD.md`
- Delete: `~/Documents/codebases/spec-x/openspec-parallel-merge-plan.md`
- Delete: `~/Documents/codebases/spec-x/WORKSPACE_REIMPLEMENTATION_*.md`

- [ ] **Step 1: Remove legacy files**

```bash
cd ~/Documents/codebases/spec-x
rm -f README_OLD.md openspec-parallel-merge-plan.md \
     WORKSPACE_REIMPLEMENTATION_DIRECTION.md \
     WORKSPACE_REIMPLEMENTATION_START_HERE.md
```

### Task 5.2: Update README.md

**Files:**
- Modify: `~/Documents/codebases/spec-x/README.md`

- [ ] **Step 1: Revise README for spec-x**

Rewrite the README to describe spec-x as the unified tool, covering:
- What spec-x is (OpenSpec workflow + GEARS format + DIG structure)
- Quick start guide (init + scaffold + propose workflow)
- GEARS format reference
- Schema system overview
- Difference from OpenSpec

### Task 5.3: Run Final Verification

- [ ] **Step 1: Clean build**

```bash
cd ~/Documents/codebases/spec-x
rm -rf dist
node build.js
pnpm test
```

Expected: exit code 0, all tests pass.

- [ ] **Step 2: Verify git state**

```bash
cd ~/Documents/codebases/spec-x
git status
# Expected: clean working tree
```

- [ ] **Step 3: Final commit**

```bash
git add -A
git commit -m "Phase 5: Cleanup and documentation for spec-x v0.1.0"
```

---

## Risk Register

| Risk | Likelihood | Mitigation |
|------|-----------|------------|
| Sweeping sed breaks import paths | High | Build after each sweep, fix iteratively |
| 80 existing tests reference "openspec" strings | Medium | Tests may need snapshot updates |
| Schema auto-discovery requires code changes | Low | Check schema registration code in Phase 3 |
| Agent instruction injection is deeply coupled | Medium | Examine init.ts before Phase 4 |
| `@fission-ai/openspec` package name referenced in telemetry | Low | Sweep will catch it |

## Total Estimate: 20-30 atomic tasks, ~4-6 hours execution
