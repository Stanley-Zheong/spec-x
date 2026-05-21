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
