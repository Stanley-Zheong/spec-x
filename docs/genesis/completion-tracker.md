# Spec-x 实施计划

## 策略

Clone OpenSpec → 初始化新 git 仓库 → 逐步修改为 spec-x。
OpenSpec 是 MIT 协议（`LICENSE`），可自由 fork 和修改。

## 完成状态

- [x] Phase 1: 重命名与基础结构调整 — 已完成
- [x] Phase 2: DIG 结构 + Scaffold 命令 — 已完成
- [x] Phase 3: GEARS Schema — 已完成
- [x] Phase 4: Agent 指令注入 — 已完成
- [x] Phase 5: 测试与清理 — 已完成

## Git 提交历史

```
f1c309e Phase 5: Cleanup and documentation for spec-x v0.1.0
1523d94 Phase 4: Add GEARS/DIG agent instruction injection
9ed21e9 Phase 3: Add GEARS-driven schema and templates
33fdf69 Phase 2: Add DIG scaffold command with GEARS-ready templates
65894fd Phase 1: Rebrand OpenSpec → spec-x
77b9a6c Initial fork from OpenSpec v1.3.1
```

## 验证结果

- ✅ Build: 成功 (TypeScript 5.9.3)
- ✅ Tests: 1511 全部通过 (76 test files)
- ✅ Schema auto-discovery: 3 schemas (spec-driven, gears-driven, workspace-planning)
- ✅ Scaffold: 正确创建 DIG 结构 + agent-instructions.md

---

## 实施步骤

---

## Phase 1：重命名与基础结构调整 ✅

### 1.1 全局重命名
- 包名: `@spec-x/cli`
- 二进制名: `spec-x`
- 所有 openspec/OpenSpec/OPENSPEC 引用已替换

### 1.2 目录结构调整
- `specs/` 目录结构包含 decisions/iterations/user/dev/test

### 1.3 新增脚手架模板
- `src/scaffold/specs/meta.md`
- `src/scaffold/specs/map.md`
- `src/scaffold/specs/decisions/000-spec-structure-format.md`
- `src/scaffold/specs/user/.gitkeep`
- `src/scaffold/specs/dev/.gitkeep`
- `src/scaffold/specs/test/.gitkeep`
- `src/scaffold/specs/iterations/000-template.md`

### 1.4 scaffold CLI 命令
- `src/scaffold/index.ts` — scaffoldProject 函数
- `src/cli/index.ts` — scaffold 命令注册

---

## Phase 2：DIG 结构集成 ✅

Scaffold 命令创建 `specs/` 目录含 DIG 结构：
- decisions/ — ADR 模板
- iterations/ — 迭代记录模板
- user/dev/test — 三视角目录

---

## Phase 3：GEARS Schema ✅

### 3.1 GEARS Schema 定义
- `schemas/gears-driven/schema.yaml`

### 3.2 GEARS 模板
- `schemas/gears-driven/templates/proposal.md`
- `schemas/gears-driven/templates/spec.md`
- `schemas/gears-driven/templates/design.md`
- `schemas/gears-driven/templates/tasks.md`

### 3.3 Schema 自动发现验证
- `spec-x schemas --json` 显示 3 个 schema (gears-driven, spec-driven, workspace-planning)
- `spec-x schema validate gears-driven` 通过验证

---

## Phase 4：Agent 指令注入 ✅

### 4.1 agent-specs.txt
- `src/scaffold/agent-specs.txt` — GEARS/DIG 格式参考
- `spec-x scaffold` 自动复制为 `specs/agent-instructions.md`

### 4.2 构建集成
- `build.js` 更新，自动复制 agent-specs.txt 到 dist

---

## Phase 5：测试与清理 ✅

### 5.1 删除遗留文件
- 已删除: README_OLD.md, openspec-parallel-merge-plan.md, WORKSPACE_REIMPLEMENTATION_*.md

### 5.2 README
- 已重写为 spec-x 介绍，包含 GEARS 格式参考、DIG 结构、Schema 系统概览

### 5.3 构建验证
- `node build.js` ✅
- `pnpm test` ✅ (1511 tests)
- `git status` ✅ (clean)

---

## 文件修改清单

### Phase 1（重命名 + scaffold）
```
MODIFY: package.json
MODIFY: src/index.ts
MODIFY: src/cli/cli.ts
MODIFY: src/core/config.ts
ADD:    src/commands/scaffold.ts
ADD:    src/scaffold/create-specs-structure.ts
ADD:    src/scaffold/copy-templates.ts
ADD:    src/scaffold/append-agent-specs.ts
ADD:    src/scaffold/bundled-scaffold.ts
ADD:    src/scaffold/specs/meta.md
ADD:    src/scaffold/specs/map.md
ADD:    src/scaffold/specs/decisions/000-spec-structure-format.md
ADD:    src/scaffold/specs/user/.gitkeep
ADD:    src/scaffold/specs/dev/.gitkeep
ADD:    src/scaffold/specs/test/.gitkeep
ADD:    src/scaffold/specs/iterations/.gitkeep
ADD:    src/scaffold/agent-specs.txt
ADD:    src/scaffold/update-merge-prompt.md
MODIFY: src/prompts/context-injection.ts
```

### Phase 2（DIG Scaffold）
```
MODIFY: src/cli/index.ts
ADD:    src/scaffold/index.ts
```

### Phase 3（GEARS Schema）
```
ADD:    schemas/gears-driven/schema.yaml
ADD:    schemas/gears-driven/templates/proposal.md
ADD:    schemas/gears-driven/templates/spec.md
ADD:    schemas/gears-driven/templates/design.md
ADD:    schemas/gears-driven/templates/tasks.md
```

### Phase 4（Agent 指令）
```
ADD:    src/scaffold/agent-specs.txt
MODIFY: src/scaffold/index.ts
MODIFY: build.js
```

### Phase 5（清理）
```
DELETE: README_OLD.md
DELETE: WORKSPACE_REIMPLEMENTATION_DIRECTION.md
DELETE: WORKSPACE_REIMPLEMENTATION_START_HERE.md
DELETE: openspec-parallel-merge-plan.md
MODIFY: README.md
```
