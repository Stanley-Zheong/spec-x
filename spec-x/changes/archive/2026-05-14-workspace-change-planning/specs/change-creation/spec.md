## ADDED Requirements

### Requirement: Workspace-aware change creation
Change creation SHALL support both repo-local and workspace planning homes.

#### Scenario: Creating a change from a workspace root
- **GIVEN** the command runs from an spec-x workspace root
- **WHEN** the user creates a new change
- **THEN** spec-x SHALL create the change under the workspace planning path
- **AND** it SHALL not create the change under a linked repo's `spec-x/changes/` directory
- **AND** it SHALL use the `workspace-planning` schema when no explicit schema is provided

#### Scenario: Creating a change from inside a workspace
- **GIVEN** the command runs from a subdirectory of an spec-x workspace planning home
- **WHEN** the user creates a new change
- **THEN** spec-x SHALL resolve the current workspace as the planning home
- **AND** it SHALL create the change under that workspace's planning path
- **AND** it SHALL use the `workspace-planning` schema when no explicit schema is provided

#### Scenario: Creating a change from inside a linked repo
- **GIVEN** a repo or folder is registered as a workspace link
- **AND** the command runs from inside that linked repo or folder rather than from the workspace planning home
- **WHEN** the user creates a new change without explicitly selecting a workspace
- **THEN** spec-x SHALL preserve repo-local change creation behavior for that location
- **AND** it SHALL not create a workspace-scoped change merely because the location is registered as a workspace link

#### Scenario: Preserving repo-local change creation
- **GIVEN** the command runs outside an spec-x workspace
- **WHEN** the user creates a new change in a repo-local spec-x project
- **THEN** spec-x SHALL continue to create the change under `spec-x/changes/`

#### Scenario: Rejecting invalid workspace affected areas
- **GIVEN** a workspace change creation request includes affected area names
- **WHEN** one or more names are not registered workspace links
- **THEN** spec-x SHALL reject those invalid affected areas
- **AND** it SHALL list the valid workspace link names

#### Scenario: Creating without affected areas
- **GIVEN** the user is still exploring scope
- **WHEN** the user creates a workspace change without affected areas
- **THEN** spec-x SHALL create the workspace change
- **AND** it SHALL allow affected areas to be identified later
