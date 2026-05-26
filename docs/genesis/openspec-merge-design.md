# Spex × OpenSpec 合并设计方案

## 概述

将 [Spex](https://github.com/sublang-ai/spex)（GEARS 格式规范框架）与 [OpenSpec](https://github.com/Fission-AI/OpenSpec)（规范驱动开发工作流）合并为一个统一的新项目。

### 设计原则

1. **GEARS 为主，GWT 兼容** — 默认 spec 格式使用 Spex 的 GEARS 语法，同时保留 OpenSpec 的 GWT 格式作为可选的兼容 schema
2. **DIG 结构** — 文档体系包含 Decisions（决策记录）、Iterations（迭代记录）和 Goals（迭代目标）
3. **user/dev/test 三视角** — spec 按用户可见行为、实现需求、验收测试三个视角组织
4. **完整工作流** — 保留 OpenSpec 的 proposal → design → tasks → archive 循环
5. **全新命名** — 新项目取全新名称，不沿用 spex 或 openspec

## 合并范围

| 来源 | 保留 | 合并方式 |
|------|------|----------|
| Spex: GEARS 语法 | ✅ | 作为默认 spec 格式 |
| Spex: DIG (decisions/iterations/goals) | ✅ | 作为标准文档结构 |
| Spex: user/dev/test 分离 | ✅ | 作为 spec 组织方式 |
| Spex: meta.md（spec 的 spec） | ✅ | 继承并扩展 |
| Spex: map.md（spec 索引） | ✅ | 继承 |
| Spex: ADR 格式 | ✅ | 原样继承 |
| Spex: IR 格式（Goal/Deliverables/Tasks/Acceptance） | ✅ | 原样继承 |
| Spex: agent-specs.txt 注入 | ✅ | 与 OpenSpec 规则注入合并 |
| Spex: scaffold 命令 | ✅ | 合并进新 CLI |
| OpenSpec: proposal→design→tasks→archive 工作流 | ✅ | 核心工作流 |
| OpenSpec: Delta spec（ADDED/MODIFIED/REMOVED） | ✅ | GEARS 版本 |
| OpenSpec: Schema 系统 | ✅ | 扩展以支持 GEARS |
| OpenSpec: /opsx 系列 slash 命令 | ✅ | 适配新结构 |
| OpenSpec: CLI 框架 | ✅ | 扩展 |
| OpenSpec: config.yaml | ✅ | 扩展 |
| OpenSpec: changes/ 目录 | ✅ | 适配新的 specs/ 结构 |
| OpenSpec: 领域组织（auth/payments） | ✅ | 置于 user/dev/test 视角内部 |
| Boss: 沙箱功能 | ❌ | 不在合并范围 |

## 目录结构

```
project-root/
├── specs/                              # 规范源 (Source of Truth)
│   ├── decisions/                      # [D] 决策记录 (ADRs)
│   │   └── 000-spec-structure-format.md
│   ├── iterations/                     # [I+G] 迭代记录（含 Goal）
│   │   └── 000-initial-setup.md
│   ├── user/                           # 用户可见行为 (GEARS)
│   │   ├── auth/
│   │   │   └── spec.md
│   │   ├── payments/
│   │   │   └── spec.md
│   │   └── ...
│   ├── dev/                            # 实现需求 (GEARS)
│   │   ├── auth/
│   │   │   └── spec.md
│   │   └── ...
│   ├── test/                           # 验收测试 (GEARS)
│   │   ├── auth/
│   │   │   └── spec.md
│   │   └── ...
│   ├── map.md                          # 索引（按包组织）
│   └── meta.md                         # Spec 的 Spec
│
├── changes/                            # 变更目录
│   └── <change-name>/
│       ├── proposal.md                 # 提案
│       ├── design.md                   # 技术设计
│       ├── tasks.md                    # 实施清单
│       └── specs/                      # Delta specs (GEARS)
│           ├── user/
│           │   └── ui/spec.md
│           ├── dev/
│           └── test/
│
├── .<tool-name>/                       # 工具配置
│   ├── config.yaml
│   └── schemas/
│       ├── gears-driven/               # 默认 — GEARS schema
│       └── spec-driven/                # 兼容 — GWT schema
│
├── CLAUDE.md                           # Agent 指令
└── AGENTS.md
```

### 关键设计决策：领域 × 视角

**问题**：OpenSpec 按领域（auth/payments/ui）组织，Spex 按视角（user/dev/test）组织。

**决策**：视角（user/dev/test）为顶层，领域为第二层。

```
specs/
├── user/
│   ├── auth/spec.md
│   ├── payments/spec.md
│   └── ui/spec.md
├── dev/
│   ├── auth/spec.md
│   └── payments/spec.md
└── test/
    ├── auth/spec.md
    └── payments/spec.md
```

理由：
- 一个领域在 user、dev、test 三个视角都有对应的 spec
- 同一文件路径在不同视角下构成"包"（Spex META-9 概念）
- 便于自动化测试追溯（test 标注 Verifies: user/dev）

## GEARS 格式

### 标准语法

```markdown
[Where <静态前置条件>] [While <状态前置条件>] [When <触发事件>]
The <主体> shall <行为>.

#### Scenario: <场景名>
- WHEN <操作>
- THEN <预期结果>
- AND <附加结果>
```

### 示例

```markdown
### AUTH-1
[Where user authentication is enabled]
[When user submits valid credentials]
The system shall issue a JWT token with 1-hour expiry.

#### Scenario: Successful login
- WHEN user submits correct email and password
- THEN system returns 200 with JWT token
- AND token contains user id and role claims
```

### GEARS↔GWT 映射

| GWT | GEARS | 说明 |
|-----|-------|------|
| GIVEN | Where + While | 静态及状态前置条件 |
| WHEN | When | 触发事件 |
| THEN | shall | 必须行为 |

参见 Spex META-7。

### Spec Item ID 规则

- 格式：`<PACK>-<N>` (如 AUTH-1, UI-3)
- ID 发布后不可修改
- 新增使用更高编号
- PACK 为包名大写短形式

## Delta Specs（GEARS 版本）

### 格式

```markdown
## ADDED Items

### AUTH-3
[Where two-factor authentication is enabled]
[When user logs in with valid credentials]
The system shall prompt for a TOTP verification code.

#### Scenario: 2FA login flow
- WHEN user enters correct password
- THEN system returns 401 with "otp_required" challenge

## MODIFIED Items

### AUTH-1 (modified)
[Where user authentication is enabled]
[When user submits valid credentials]
The system shall issue a JWT token with 15-minute expiry.
(Previously: 1-hour)

## REMOVED Items

### AUTH-2
(Deprecated. Remember-me removed in favor of session refresh tokens.)
**Reason**: Security audit recommendation
**Migration**: Use refresh token flow
```

### Archive 行为

| Delta 类型 | Archive 行为 |
|------------|-------------|
| ADDED | 追加到对应的主 spec 文件 |
| MODIFIED | 替换对应的主 spec item |
| REMOVED | 从主 spec 删除对应 item |

## DIG 集成

### Decisions（决策记录）

ADR 格式，存放于 `specs/decisions/`：

```markdown
# DR-003: 选择 GEARS 作为默认 Spec 格式

Status: Accepted

Context: 需要一种机器可读且人类可写的需求描述格式。
GEARS 提供了结构化的前置条件 + 行为描述，比纯自然语言更精确。

Decision: 采用 GEARS 语法作为默认 spec 格式，
同时提供 GWT 兼容模式。

Consequences:
- 正面：需求更精确，AI 更容易解析
- 正面：前置条件显式化，减少歧义
- 负面：对新手有轻微学习曲线
```

### Iterations（迭代记录）

存放于 `specs/iterations/`，含 Goals：

```markdown
# IR-001: Add Dark Mode Support

## Goal
Allow users to switch between light and dark themes
to reduce eye strain during nighttime usage.

## Deliverables
- [ ] Theme toggle component
- [ ] CSS custom properties refactor
- [ ] LocalStorage persistence

## Tasks
1.1 Create ThemeContext with light/dark state
1.2 Define CSS variable tokens for both themes
1.3 Build ThemeToggle UI component
1.4 Wire up localStorage persistence

## Acceptance criteria
[Where dark mode is enabled]
[When user toggles theme]
The UI shall render dark color scheme.
```

### Proposal → IR 联动

```
proposal.md 的 Intent 字段 → IR 的 Goal
proposal 的 Scope → IR 的 Deliverables
tasks.md 的所有项目 → IR 的 Tasks
```

## CLI 命令表

| 命令 | 来源 | 功能 |
|------|------|------|
| `scaffold` | Spex | 初始化 specs/ 目录和 DIG 结构 |
| `init` | OpenSpec | 完整项目初始化 + 工作流配置 |
| `update` | OpenSpec | 更新 agent 指令和模板 |
| `propose` | OpenSpec | 创建变更提案 |
| `apply` | OpenSpec | 逐项完成任务 |
| `archive` | OpenSpec | 归档变更，合并 delta |
| `config` | OpenSpec | 查看/修改配置 |
| `list` / `ls` | OpenSpec | 列出活跃变更 |
| `validate` | OpenSpec | GEARS 语法校验 |
| `schema` | OpenSpec | schema 管理（init/fork/which） |

## Schema 定义

### gears-driven（默认）

```yaml
name: gears-driven
version: 1
description: |
  GEARS-driven development workflow.
  Specs use GEARS syntax with DIG structure.

artifacts:
  - id: proposal
    generates: proposal.md
    requires: []
    instruction: |
      Create proposal with Intent, Scope, Approach.
      Intent syncs to Iteration Goal.

  - id: specs
    generates: "specs/**/*.md"
    requires: [proposal]
    instruction: |
      Create delta specs using GEARS syntax.
      Use ## ADDED / MODIFIED / REMOVED sections.
      Each item needs PACK-NNN ID.

  - id: design
    generates: design.md
    requires: [proposal]

  - id: tasks
    generates: tasks.md
    requires: [specs, design]
    instruction: |
      Tasks sync back to IR in specs/iterations/.
```

### spec-driven（兼容）

保持 OpenSpec 原有的 GWT 格式，用于兼容现有用户。

## Agent 指令注入

合并 Spex 的 `agent-specs.txt` + OpenSpec 的 `rules-injection`：

```markdown
## Specs (Source of Truth)

- Canonical specs live in `specs/`. Start with `specs/map.md`.
- Specs use GEARS syntax:
  [Where <precondition>] [When <trigger>] The <subject> shall <behavior>.
- DIG structure: decisions/ (ADRs), iterations/ (with Goals).
- Three viewpoints: user/ (behavior), dev/ (implementation), test/ (acceptance).
- Before coding, read relevant spec files first.
- Run `<tool> validate` to check spec format.
```

## 实施路线

### Phase 1: 基础合并（1-2 周）

```
1. Fork OpenSpec 仓库
2. 新增 schemas/gears-driven/ 目录
   └── schema.yaml, templates/(proposal|spec|design|tasks).md
3. 替换 scaffold 模板为 GEARS 格式
   └── 添加 decisions/、iterations/、user/、dev/、test/
4. 添加 user/dev/test 三视角到 spec 生成逻辑
5. 实现 GEARS 语法校验器（validate 命令）
6. 更新 map.md、meta.md 模板
```

### Phase 2: 工作流融合（1-2 周）

```
1. Proposal → IR Goal 自动同步
2. Tasks 完成时自动更新 IR 状态
3. Archive 时合并 DIG 结构
4. Spex 的 scaffold 命令合并进 CLI
   └── 保持 idempotent 特性
5. Agent 指令注入整合
   └── 合并 agent-specs.txt + rules-injection
6. CLAUDE.md / AGENTS.md 模板更新
```

### Phase 3: 兼容与迁移（1 周）

```
1. GEARS↔GWT 双向转换工具
2. spec-driven schema 保持可用（完整兼容）
3. OpenSpec 现有用户迁移指南
   └── spec 格式转换脚本
   └── changes/ 目录适配
4. Spex 现有用户迁移指南
   └── 升级 CLI 命令
   └── 新增工作流能力
```

### Phase 4: 发布与生态（持续）

```
1. 全新命名和品牌
2. 文档和入门的更新
3. 社区通知（OpenSpec + Spex）
4. npm 发布
```

## 未解决问题

1. **命名** — 需要确定新项目的品牌名称
2. **仓库归属** — 独立仓库 vs Spex 组织 vs Fission-AI 组织
3. **slash 命令** — /opsx 系列命令是否改名
4. **向后兼容** — `openspec/` 目录需要保留 symlink 或配置迁移
5. **Archive 时 DIG 更新** — archive 时是否自动更新 iterations/ 的状态

## 参考

- [Spex: meta.md](https://github.com/sublang-ai/spex/blob/main/scaffold/specs/meta.md) — GEARS 格式定义
- [OpenSpec: Concepts](https://github.com/Fission-AI/OpenSpec/blob/main/docs/concepts.md) — OpenSpec 核心概念
- [Spex: GEARS 语法](https://sublang.ai/ref/gears-ai-ready-spec-syntax) — GEARS AI-Ready Spec Syntax
