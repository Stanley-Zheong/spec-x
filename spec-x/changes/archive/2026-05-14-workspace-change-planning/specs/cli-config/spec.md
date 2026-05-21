## ADDED Requirements

### Requirement: Config profile applies to current workspace
The `spec-x config profile` command SHALL remain global while offering an explicit workspace apply path when run from inside an spec-x workspace.

#### Scenario: Config profile run inside a workspace
- **GIVEN** the command runs from inside an spec-x workspace
- **WHEN** the user changes profile or delivery settings with interactive `spec-x config profile`
- **THEN** spec-x SHALL save the global config changes
- **AND** it SHALL prompt: `Apply changes to this workspace now?`

#### Scenario: User confirms workspace apply
- **GIVEN** `spec-x config profile` changed global profile or delivery settings inside a workspace
- **WHEN** the user confirms the workspace apply prompt
- **THEN** spec-x SHALL run `spec-x workspace update` for the current workspace
- **AND** it SHALL not run repo-local `spec-x update` unless the current planning home is repo-local

#### Scenario: User declines workspace apply
- **GIVEN** `spec-x config profile` changed global profile or delivery settings inside a workspace
- **WHEN** the user declines the workspace apply prompt
- **THEN** spec-x SHALL explain that global config was updated
- **AND** it SHALL tell the user to run `spec-x workspace update` later to apply the profile to workspace-local skills
- **AND** it SHALL not modify workspace skill files

#### Scenario: No-op inside workspace
- **GIVEN** the command runs from inside an spec-x workspace
- **WHEN** `spec-x config profile` exits with no effective config changes
- **THEN** spec-x SHALL not prompt to apply changes
- **AND** it SHALL warn if workspace-local skills are out of sync with the current global profile
- **AND** the warning SHALL suggest `spec-x workspace update`

#### Scenario: Core preset shortcut inside a workspace
- **GIVEN** the command runs from inside an spec-x workspace
- **WHEN** the user runs `spec-x config profile core`
- **THEN** spec-x SHALL save the global config change without prompting to apply immediately
- **AND** it SHALL tell the user to run `spec-x workspace update` to apply the profile to workspace-local skills

#### Scenario: Core preset shortcut inside a repo project
- **GIVEN** the command runs from inside a repo-local spec-x project
- **WHEN** the user runs `spec-x config profile core`
- **THEN** spec-x SHALL preserve existing repo-local shortcut behavior
- **AND** it SHALL tell the user to run `spec-x update` to apply the profile to project files

#### Scenario: Workspace planning home wins over linked repo project
- **GIVEN** the command runs in a path under a workspace planning home where a repo-local spec-x project could also be detected
- **WHEN** spec-x decides which apply prompt to show
- **THEN** the nearest current planning home SHALL determine whether to offer `spec-x workspace update` or repo-local `spec-x update`
- **AND** spec-x SHALL not apply profile changes to a linked repo when the current planning home is the workspace

#### Scenario: Linked repo keeps repo-local profile behavior
- **GIVEN** a repo-local spec-x project is registered as a workspace link
- **AND** the command runs from inside that linked repo rather than from the workspace planning home
- **WHEN** spec-x decides which apply prompt or guidance to show
- **THEN** spec-x SHALL preserve repo-local `spec-x update` behavior for that repo
- **AND** it SHALL not offer `spec-x workspace update` unless the workspace is explicitly selected
