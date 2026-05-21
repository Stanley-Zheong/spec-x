## MODIFIED Requirements
### Requirement: Slash Command Configuration
The init command SHALL generate slash command files for supported editors using shared templates.

#### Scenario: Generating slash commands for Claude Code
- **WHEN** the user selects Claude Code during initialization
- **THEN** create `.claude/commands/spec-x/proposal.md`, `.claude/commands/spec-x/apply.md`, and `.claude/commands/spec-x/archive.md`
- **AND** populate each file from shared templates so command text matches other tools
- **AND** each template includes instructions for the relevant spec-x workflow stage

#### Scenario: Generating slash commands for Cursor
- **WHEN** the user selects Cursor during initialization
- **THEN** create `.cursor/commands/spec-x-proposal.md`, `.cursor/commands/spec-x-apply.md`, and `.cursor/commands/spec-x-archive.md`
- **AND** populate each file from shared templates so command text matches other tools
- **AND** each template includes instructions for the relevant spec-x workflow stage

#### Scenario: Generating slash commands for Factory Droid
- **WHEN** the user selects Factory Droid during initialization
- **THEN** create `.factory/commands/spec-x-proposal.md`, `.factory/commands/spec-x-apply.md`, and `.factory/commands/spec-x-archive.md`
- **AND** populate each file from shared templates that include Factory-compatible YAML frontmatter for the `description` and `argument-hint` fields
- **AND** include the `$ARGUMENTS` placeholder in the template body so droid receives any user-supplied input
- **AND** wrap the generated content in spec-x managed markers so `spec-x update` can safely refresh the commands

#### Scenario: Generating slash commands for OpenCode
- **WHEN** the user selects OpenCode during initialization
- **THEN** create `.opencode/commands/spec-x-proposal.md`, `.opencode/commands/spec-x-apply.md`, and `.opencode/commands/spec-x-archive.md`
- **AND** populate each file from shared templates so command text matches other tools
- **AND** each template includes instructions for the relevant spec-x workflow stage

#### Scenario: Generating slash commands for Windsurf
- **WHEN** the user selects Windsurf during initialization
- **THEN** create `.windsurf/workflows/spec-x-proposal.md`, `.windsurf/workflows/spec-x-apply.md`, and `.windsurf/workflows/spec-x-archive.md`
- **AND** populate each file from shared templates (wrapped in spec-x markers) so workflow text matches other tools
- **AND** each template includes instructions for the relevant spec-x workflow stage

#### Scenario: Generating slash commands for Kilo Code
- **WHEN** the user selects Kilo Code during initialization
- **THEN** create `.kilocode/workflows/spec-x-proposal.md`, `.kilocode/workflows/spec-x-apply.md`, and `.kilocode/workflows/spec-x-archive.md`
- **AND** populate each file from shared templates (wrapped in spec-x markers) so workflow text matches other tools
- **AND** each template includes instructions for the relevant spec-x workflow stage

#### Scenario: Generating slash commands for Codex
- **WHEN** the user selects Codex during initialization
- **THEN** create global prompt files at `~/.codex/prompts/spec-x-proposal.md`, `~/.codex/prompts/spec-x-apply.md`, and `~/.codex/prompts/spec-x-archive.md` (or under `$CODEX_HOME/prompts` if set)
- **AND** populate each file from shared templates that map the first numbered placeholder (`$1`) to the primary user input (e.g., change identifier or question text)
- **AND** wrap the generated content in spec-x markers so `spec-x update` can refresh the prompts without touching surrounding custom notes

#### Scenario: Generating slash commands for GitHub Copilot
- **WHEN** the user selects GitHub Copilot during initialization
- **THEN** create `.github/prompts/spec-x-proposal.prompt.md`, `.github/prompts/spec-x-apply.prompt.md`, and `.github/prompts/spec-x-archive.prompt.md`
- **AND** populate each file with YAML frontmatter containing a `description` field that summarizes the workflow stage
- **AND** include `$ARGUMENTS` placeholder to capture user input
- **AND** wrap the shared template body with spec-x markers so `spec-x update` can refresh the content
- **AND** each template includes instructions for the relevant spec-x workflow stage
