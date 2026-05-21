# Installation

## Prerequisites

- **Node.js 20.19.0 or higher** — Check your version: `node --version`

## Package Managers

### npm

```bash
npm install -g @fission-ai/spec-x@latest
```

### pnpm

```bash
pnpm add -g @fission-ai/spec-x@latest
```

### yarn

```bash
yarn global add @fission-ai/spec-x@latest
```

### bun

Bun can install spec-x globally, but spec-x currently runs on Node.js.
You still need Node.js 20.19.0 or higher available on `PATH`.

```bash
bun add -g @fission-ai/spec-x@latest
```

## Nix

Run spec-x directly without installation:

```bash
nix run github:Fission-AI/spec-x -- init
```

Or install to your profile:

```bash
nix profile install github:Fission-AI/spec-x
```

Or add to your development environment in `flake.nix`:

```nix
{
  inputs = {
    nixpkgs.url = "github:NixOS/nixpkgs/nixos-unstable";
    spec-x.url = "github:Fission-AI/spec-x";
  };

  outputs = { nixpkgs, spec-x, ... }: {
    devShells.x86_64-linux.default = nixpkgs.legacyPackages.x86_64-linux.mkShell {
      buildInputs = [ spec-x.packages.x86_64-linux.default ];
    };
  };
}
```

## Verify Installation

```bash
spec-x --version
```

## Next Steps

After installing, initialize spec-x in your project:

```bash
cd your-project
spec-x init
```

See [Getting Started](getting-started.md) for a full walkthrough.
