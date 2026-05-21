# Delta for CLI Init

## MODIFIED Requirements
### Requirement: Slash Command Configuration
The init command SHALL generate slash command files for supported editors using shared templates.

#### Scenario: Generating slash commands for Antigravity
- **WHEN** the user selects Antigravity during initialization
- **THEN** create `.agent/workflows/spec-x-proposal.md`, `.agent/workflows/spec-x-apply.md`, and `.agent/workflows/spec-x-archive.md`
- **AND** ensure each file begins with YAML frontmatter that contains only a `description: <stage summary>` field followed by the shared spec-x workflow instructions wrapped in managed markers
- **AND** populate the workflow body with the same proposal/apply/archive guidance used for other tools so Antigravity behaves like Windsurf while pointing to the `.agent/workflows/` directory

#### Scenario: Generating slash commands for Claude Code
- **WHEN** the user selects Claude Code during initialization
- **THEN** create `.claude/commands/spec-x/proposal.md`, `.claude/commands/spec-x/apply.md`, and `.claude/commands/spec-x/archive.md`
- **AND** populate each file from shared templates so command text matches other tools
- **AND** each template includes instructions for the relevant spec-x workflow stage

#### Scenario: Generating slash commands for CodeBuddy Code
- **WHEN** the user selects CodeBuddy Code during initialization
- **THEN** create `.codebuddy/commands/spec-x/proposal.md`, `.codebuddy/commands/spec-x/apply.md`, and `.codebuddy/commands/spec-x/archive.md`
- **AND** populate each file from shared templates so command text matches other tools
- **AND** each template includes instructions for the relevant spec-x workflow stage

#### Scenario: Generating slash commands for Cline
- **WHEN** the user selects Cline during initialization
- **THEN** create `.clinerules/workflows/spec-x-proposal.md`, `.clinerules/workflows/spec-x-apply.md`, and `.clinerules/workflows/spec-x-archive.md`
- **AND** populate each file from shared templates so command text matches other tools
- **AND** include Cline-specific Markdown heading frontmatter
- **AND** each template includes instructions for the relevant spec-x workflow stage

#### Scenario: Generating slash commands for Crush
- **WHEN** the user selects Crush during initialization
- **THEN** create `.crush/commands/spec-x/proposal.md`, `.crush/commands/spec-x/apply.md`, and `.crush/commands/spec-x/archive.md`
- **AND** populate each file from shared templates so command text matches other tools
- **AND** include Crush-specific frontmatter with spec-x category and tags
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

#### Scenario: Generating slash commands for Gemini CLI
- **WHEN** the user selects Gemini CLI during initialization
- **THEN** create `.gemini/commands/spec-x/proposal.toml`, `.gemini/commands/spec-x/apply.toml`, and `.gemini/commands/spec-x/archive.toml`
- **AND** populate each file as TOML that sets a stage-specific `description = "<summary>"` and a multi-line `prompt = """` block with the shared spec-x template
- **AND** wrap the spec-x managed markers (`<!-- SPECX:START -->` / `<!-- SPECX:END -->`) inside the `prompt` value so `spec-x update` can safely refresh the body between markers without touching the TOML framing
- **AND** ensure the slash-command copy matches the existing proposal/apply/archive templates used by other tools

#### Scenario: Generating slash commands for iFlow CLI
- **WHEN** the user selects iFlow CLI during initialization
- **THEN** create `.iflow/commands/spec-x-proposal.md`, `.iflow/commands/spec-x-apply.md`, and `.iflow/commands/spec-x-archive.md`
- **AND** populate each file from shared templates so command text matches other tools
- **AND** include YAML frontmatter with `name`, `id`, `category`, and `description` fields for each command
- **AND** wrap the generated content in spec-x managed markers so `spec-x update` can safely refresh the commands
- **AND** each template includes instructions for the relevant spec-x workflow stage

#### Scenario: Generating slash commands for RooCode
- **WHEN** the user selects RooCode during initialization
- **THEN** create `.roo/commands/spec-x-proposal.md`, `.roo/commands/spec-x-apply.md`, and `.roo/commands/spec-x-archive.md`
- **AND** populate each file from shared templates so command text matches other tools
- **AND** include simple Markdown headings (e.g., `# spec-x: Proposal`) without YAML frontmatter
- **AND** wrap the generated content in spec-x managed markers where applicable so `spec-x update` can safely refresh the commands
- **AND** each template includes instructions for the relevant spec-x workflow stage
