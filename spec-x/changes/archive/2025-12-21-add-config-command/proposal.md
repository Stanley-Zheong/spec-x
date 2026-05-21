## Why

Users need a way to view and modify their global spec-x settings without manually editing JSON files. The `global-config` spec provides the foundation, but there's no user-facing interface to interact with the config. A dedicated `spec-x config` command provides discoverability and ease of use.

## What Changes

Add `spec-x config` subcommand with the following operations:

```bash
spec-x config path                          # Show config file location
spec-x config list [--json]                 # Show all current settings
spec-x config get <key>                     # Get a specific value (raw, scriptable)
spec-x config set <key> <value> [--string]  # Set a value (auto-coerce types)
spec-x config unset <key>                   # Remove a key (revert to default)
spec-x config reset --all [-y]              # Reset everything to defaults
spec-x config edit                          # Open config in $EDITOR
```

**Key design decisions:**
- **Key naming**: Use camelCase to match JSON structure (e.g., `featureFlags.someFlag`)
- **Nested keys**: Support dot notation for nested access
- **Type coercion**: Auto-detect types by default; `--string` flag forces string storage
- **Scriptable output**: `get` prints raw value only (no labels) for easy piping
- **Zod validation**: Use zod for config schema validation and type safety
- **Future-proofing**: Reserve `--scope global|project` flag for potential project-local config

**Example usage:**
```bash
$ spec-x config path
/Users/me/.config/spec-x/config.json

$ spec-x config list
featureFlags: {}

$ spec-x config set featureFlags.enableTelemetry false
Set featureFlags.enableTelemetry = false

$ spec-x config get featureFlags.enableTelemetry
false

$ spec-x config list --json
{
  "featureFlags": {}
}

$ spec-x config unset featureFlags.enableTelemetry
Unset featureFlags.enableTelemetry (reverted to default)

$ spec-x config edit
# Opens $EDITOR with config.json
```

## Impact

- Affected specs: New `cli-config` capability
- Affected code:
  - New `src/commands/config.ts`
  - New `src/core/config-schema.ts` (zod schema)
  - Update CLI entry point to register config command
- Dependencies: Requires `global-config` spec (already implemented)
