# spec-x

## 📌 项目速览

| 维度 | 内容 |
|---|---|
| **项目类型** | 工具型项目 |
| **关注等级** | 高 |
| **阻塞点** | 无 |
| **恢复条件** | 随时可继续 |
| **整理日期** | 2026-06-08 |

## Multica 项目信息

| 字段 | 内容 |
|---|---|
| **项目名称** | spec-x |
| **Multica 项目 ID** | `a2fbe5a1-997b-4ec9-8fcb-103ea5bf32fe` |
| **负责人** | `hcode`（agent，`3e993c67-e60d-46c2-923c-29aed495b645`） |
| **GitHub** | `https://github.com/Stanley-Zheong/spec-x.git` |
| **本地目录** | `/Users/laosanzheong/Documents/codebases/spec-x` |
| **运行环境** | Node.js >= 20.19，TypeScript 5.9，ESM；CLI 包名 `@spec-x/cli`，二进制 `spec-x`；测试使用 Vitest。 |

spec-x 是一个面向 AI 的**规格驱动开发（spec-driven development）**系统。它 fork 自 [OpenSpec](https://github.com/Fission-AI/OpenSpec) v1.3.1，在其基础上引入了 **GEARS** 需求格式与 **DIG** 文档结构，为 AI 辅助工程提供更结构化、更可预测的工作流。

包名：`@spec-x/cli` ｜ 二进制：`spec-x` ｜ 版本：`0.1.0`（fork 起点为 OpenSpec v1.3.1）

---

## 项目目标

让人类和 AI agent 围绕"规格"协同工作：每一次变更（change）都从提案出发，经过详细规格、技术设计，最终落到可执行任务，并在完成后归档成为项目的事实来源。spec-x 在 OpenSpec 的"提案→归档"工作流之上，强调：

- 用 **GEARS** 格式让需求对人和 AI 都精确可解析；
- 用 **DIG** 结构（Decisions / Iterations / Goals + 用户/开发/测试三视角）保证每次变更都有清晰的决策依据与可度量目标；
- 通过 **schema 自动发现**机制让团队可以定义自己的工作流，而无需改动核心代码。

## 核心功能

- **双 schema 工作流**：内置 `spec-driven`（经典 GWT/Given-When-Then）与 `gears-driven`（GEARS 格式）两套工作流，外加 `workspace-planning` 工作区规划 schema。
- **DIG 文档结构**：`scaffold` 命令一键生成 `specs/` 目录，含 decisions（ADR）、iterations（迭代记录 + Goals）、user/dev/test 三视角目录。
- **GEARS 需求格式**：`[Where 前置条件] [While 状态] [When 触发] The <主语> shall <行为>.`，每条需求至少包含一个 WHEN/THEN 场景。
- **Delta 规格**：以 ADDED / MODIFIED / REMOVED 跟踪需求变化，保留清晰的变更历史。
- **Schema 自动发现**：从 `schemas/<name>/schema.yaml` 自动识别工作流，支持团队自定义流程与 artifact 依赖图。
- **AI agent 指令注入**：`scaffold` 会把 `agent-specs.txt` 复制为 `specs/agent-instructions.md`，向 AI 工具注入 GEARS/DIG 规范。
- **多 AI 工具适配**：继承自 OpenSpec，支持为 Claude、Cursor、Copilot、Kiro、Junie、pi.dev 等工具生成命令与 skill（详见 `docs/supported-tools.md`）。
- **匿名遥测**：基于 PostHog，可通过环境变量关闭（在受限网络下会静默失败，不报错）。

## 技术架构

### 技术栈

- **语言/运行时**：TypeScript 5.9，Node.js ≥ 20.19，ESM 模块（`"type": "module"`）。
- **CLI 框架**：[commander](https://www.npmjs.com/package/commander) v14。
- **交互/UI**：`@inquirer/prompts`、`@inquirer/core`、`ora`（spinner）、`chalk`（着色）。
- **数据/校验**：`zod` v4（schema 校验）、`yaml`（schema 文件解析）、`fast-glob`（artifact 路径匹配）。
- **进程**：`cross-spawn`。
- **遥测**：`posthog-node`。
- **测试**：Vitest v3（含 `@vitest/ui`、coverage）。
- **质量**：ESLint v9 + typescript-eslint。
- **发布**：Changesets（`.changeset/`）。
- **环境**：提供 `flake.nix`（Nix devShell + 构建）与 `.devcontainer/`。

### 构建方式（build.js）

构建入口为 `build.js`（`pnpm build` → `node build.js`）：

1. 清空 `dist/`；
2. 用项目本地的 `tsc` 编译 TypeScript（配置见 `tsconfig.json`）；
3. 把非 TS 模板文件从 `src/scaffold/specs` 拷贝到 `dist/scaffold/specs`；
4. 把 `src/scaffold/agent-specs.txt` 拷贝到 `dist/scaffold/`，供 `scaffold` 命令运行时使用。

> 注意：`flake.nix` 仍保留了上游 OpenSpec 的元信息（pname/homepage/mainProgram = `openspec`），尚未随 fork 更新。

### CLI 结构

- 二进制入口 `bin/spec-x.js` → 加载 `dist/cli/index.js`。
- `src/cli/index.ts` 使用 commander 注册全部命令，并通过 `preAction`/`postAction` 钩子处理全局 `--no-color`、首次运行遥测提示与命令追踪。
- 命令分为：核心命令（`init`、`update`、`list`、`view`、`archive`、`validate`、`show`、`feedback`、`completion`），工作流命令（`status`、`instructions`、`templates`、`schemas`、`new change`），以及 spec-x 新增的 `scaffold`。
- 名词式命令（`change show/list/validate`）保留但已标记**弃用**，推荐使用动词优先命令（如 `spec-x list`、`spec-x validate --changes`）。

### 模块划分（src/）

- `cli/` — commander 命令注册与分发入口。
- `commands/` — 各命令实现（`change`、`spec`、`validate`、`show`、`schema`、`config`、`workspace`、`feedback`、`completion`，以及 `workflow/` 工作流命令组）。
- `core/` — 核心逻辑：`init`、`update`、`list`、`archive`、`view`、配置体系（`config`、`config-schema`、`global-config`、`project-config`）、`profiles`、`migration`、`legacy-cleanup`、`workspace/`、`specs-apply` 等。
- `scaffold/` — DIG 脚手架（`index.ts` 的 `scaffoldProject`）与模板、`agent-specs.txt`。
- `prompts/` — 交互式提示（如 `searchable-multi-select`）。
- `telemetry/` — PostHog 遥测封装与开关。
- `ui/` — 欢迎界面、ASCII 图案。
- `utils/` — 通用工具（change 元数据、文件系统、shell 检测、任务进度、匹配等）。
- `schemas/`（仓库根）— 三套工作流 schema 及其 markdown 模板（proposal / spec / design / tasks）。

## 当前进展

fork 自 OpenSpec v1.3.1，已完成 5 个阶段的改造，发布目标版本为 **v0.1.0**：

- **Phase 1 — 重命名与基础结构**：包名改为 `@spec-x/cli`，二进制改为 `spec-x`，替换所有 OpenSpec 引用，新增 `specs/` 目录结构与 `scaffold` 命令骨架。
- **Phase 2 — DIG 结构 + Scaffold**：`scaffold` 命令生成 decisions/iterations/user/dev/test 的 DIG 结构。
- **Phase 3 — GEARS Schema**：新增 `schemas/gears-driven/` schema 与 4 个模板，并通过 schema 自动发现验证。
- **Phase 4 — Agent 指令注入**：新增 `agent-specs.txt`，构建时拷贝到 dist，scaffold 时落地为 `agent-instructions.md`。
- **Phase 5 — 测试与清理**：删除遗留文件，重写 README。

genesis 计划文档（`docs/genesis/completion-tracker.md`）记录的验证结果：构建成功（TypeScript 5.9.3），测试 1511 个全部通过（76 个测试文件），3 个 schema 自动发现成功，scaffold 输出正确。

git 提交历史（`git log --oneline`）：

```
35cdaa9 docs: import genesis planning documents from bosspec
f1c309e Phase 5: Cleanup and documentation for spec-x v0.1.0
1523d94 Phase 4: Add GEARS/DIG agent instruction injection
9ed21e9 Phase 3: Add GEARS-driven schema and templates
33fdf69 Phase 2: Add DIG scaffold command with GEARS-ready templates
65894fd Phase 1: Rebrand OpenSpec → spec-x
77b9a6c Initial fork from OpenSpec v1.3.1
```

> `CHANGELOG.md` 的内容仍是上游 OpenSpec 的发布历史（最新条目为 1.3.1），尚未补充 spec-x 自己的 changeset 条目。

## TODO / 待办

> 以下基于现有代码与 genesis 文档观察整理，仓库中没有统一的 TODO 清单文件。

- **包元信息收尾**：`package.json` 的 `homepage`/`repository` 仍为占位 `https://github.com/your-org/spec-x`，需替换为真实仓库地址。
- **flake.nix 与 fork 对齐**：`pname`、`homepage`、`mainProgram` 仍指向 `openspec`，应更新为 `spec-x`。
- **AGENTS.md 为空**：根目录 `AGENTS.md` 为 0 字节，需补充 agent 协作说明。
- **CHANGELOG 起步**：为 v0.1.0 添加 spec-x 自己的 changeset，与上游历史区分。
- **遥测端点核对**：确认 PostHog 遥测指向 spec-x 自有项目而非上游（如有需要）。
- genesis 文档（`docs/genesis/implementation-plan.md`）末尾列出的清理与最终提交步骤，部分已随提交完成，可据实勾销。

## 注意事项

- **运行前需构建**：`bin/spec-x.js` 直接加载 `dist/`，因此运行 CLI 前必须先 `pnpm build`（`prepare`/`prepublishOnly` 已挂钩自动构建）。本地联调可用 `pnpm dev:cli`。
- **postinstall 脚本**：安装时会执行 `scripts/postinstall.js`。
- **包管理器**：仓库同时存在 `pnpm-lock.yaml` 与 `package-lock.json`；脚本以 pnpm 为准（`pnpm-workspace.yaml` 存在），Nix 构建使用 pnpm 9。建议统一使用 **pnpm**。
- **弃用命令**：`spec-x change ...` 系列会打印弃用警告，请改用动词优先命令。
- **遥测**：默认开启匿名遥测，可通过环境变量关闭（参见 OpenSpec 文档与 `src/telemetry/`）。在防火墙/离线环境下遥测会静默失败，不影响使用。
- **CHANGELOG/flake 元信息暂未与 fork 完全对齐**，阅读时以本 README 与 `package.json` 为准。

## 约束

- **Node 版本**：要求 Node.js ≥ 20.19.0（`engines` 字段强制）。
- **模块系统**：纯 ESM，无 CommonJS 回退。
- **GEARS 规格规则**：每条需求至少包含一个 WHEN/THEN 场景；MODIFIED 需包含完整更新内容，REMOVED 需包含 Reason 与 Migration。
- **artifact 依赖图**：schema 中 artifact 有明确依赖（如 `tasks` requires `specs` + `design`；`specs`/`design` requires `proposal`），生成顺序受其约束。
- **自定义 schema**：必须放在 `schemas/<name>/schema.yaml` 才能被自动发现。
- **许可证**：MIT（继承自 OpenSpec）。

## 文档索引

更多细节见 `docs/`：`getting-started.md`、`installation.md`、`cli.md`、`commands.md`、`concepts.md`、`workflows.md`、`customization.md`、`migration-guide.md`、`supported-tools.md`、`multi-language.md`；fork 设计与计划见 `docs/genesis/`。

## 快速开始

```bash
npx @spec-x/cli init          # 在项目中初始化 spec-x
spec-x scaffold               # 生成 specs/ 的 DIG 结构
spec-x new change my-feature  # 创建一个新 change
spec-x status                 # 查看进度
```

## License

MIT
