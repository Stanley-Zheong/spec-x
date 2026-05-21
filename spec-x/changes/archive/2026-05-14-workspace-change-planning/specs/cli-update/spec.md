## ADDED Requirements

### Requirement: Repo update redirects from workspace planning homes
The repo-local `spec-x update` command SHALL not silently treat a workspace planning home as a repo-local spec-x project.

#### Scenario: Running update from a workspace root
- **GIVEN** the command runs from an spec-x workspace root
- **WHEN** the user runs `spec-x update`
- **THEN** spec-x SHALL not generate repo-local project files in the workspace root
- **AND** it SHALL tell the user to run `spec-x workspace update`

#### Scenario: Running update from inside a workspace planning directory
- **GIVEN** the command runs from a subdirectory of an spec-x workspace planning home
- **WHEN** the user runs `spec-x update`
- **THEN** spec-x SHALL not run repo-local update behavior
- **AND** it SHALL tell the user to run `spec-x workspace update`

#### Scenario: Running update from a repo-local project
- **GIVEN** the command runs from inside a repo-local spec-x project
- **WHEN** the user runs `spec-x update`
- **THEN** spec-x SHALL preserve existing repo-local update behavior
