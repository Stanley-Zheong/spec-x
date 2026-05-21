/**
 * Static template strings for Bash completion scripts.
 * These are Bash-specific helper functions that never change.
 */

export const BASH_DYNAMIC_HELPERS = `# Dynamic completion helpers

_spec-x_complete_changes() {
  local changes
  changes=$(spec-x __complete changes 2>/dev/null | cut -f1)
  COMPREPLY=($(compgen -W "$changes" -- "$cur"))
}

_spec-x_complete_specs() {
  local specs
  specs=$(spec-x __complete specs 2>/dev/null | cut -f1)
  COMPREPLY=($(compgen -W "$specs" -- "$cur"))
}

_spec-x_complete_items() {
  local items
  items=$(spec-x __complete changes 2>/dev/null | cut -f1; spec-x __complete specs 2>/dev/null | cut -f1)
  COMPREPLY=($(compgen -W "$items" -- "$cur"))
}

_spec-x_complete_schemas() {
  local schemas
  schemas=$(spec-x __complete schemas 2>/dev/null | cut -f1)
  COMPREPLY=($(compgen -W "$schemas" -- "$cur"))
}`;
