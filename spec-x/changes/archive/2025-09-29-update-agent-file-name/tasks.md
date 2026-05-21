# Update Agent Instruction File Name - Tasks

## 1. Rename Instruction File
- [x] Rename `spec-x/README.md` to `spec-x/AGENTS.md`
- [x] Update root references to new path

## 2. Update Templates
- [x] Rename `src/core/templates/readme-template.ts` to `agents-template.ts`
- [x] Update exported constant from `readmeTemplate` to `agentsTemplate`

## 3. Adjust CLI Commands
- [x] Modify `spec-x init` to generate `AGENTS.md`
- [x] Update `spec-x update` to refresh `AGENTS.md`
- [x] Ensure CLAUDE.md markers link to `@spec-x/AGENTS.md`

## 4. Update Specifications
- [x] Modify `cli-init` spec to reference `AGENTS.md`
- [x] Modify `cli-update` spec to reference `AGENTS.md`
- [x] Modify `spec-x-conventions` spec to include `AGENTS.md` in project structure

## 5. Validation
- [x] `pnpm test`
