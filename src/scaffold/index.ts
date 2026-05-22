import path from 'path';
import { promises as fs } from 'fs';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const SCAFFOLD_SPECS_DIR = path.resolve(__dirname, 'specs');
const AGENT_SPECS_SOURCE = path.resolve(__dirname, 'agent-specs.txt');

export interface ScaffoldOptions {
  targetDir?: string;
  force?: boolean;
}

export async function scaffoldProject(options: ScaffoldOptions = {}): Promise<void> {
  const targetDir = options.targetDir || process.cwd();
  const specDir = path.join(targetDir, 'specs');

  // Check if spec dir already exists
  try {
    await fs.access(specDir);
    if (!options.force) {
      console.log('specs/ already exists in target directory. Use --force to overwrite.');
      return;
    }
  } catch {
    // Directory doesn't exist — good to create
  }

  // Copy scaffold templates
  await fs.cp(SCAFFOLD_SPECS_DIR, specDir, {
    recursive: true,
    errorOnExist: false,
  });

  // Copy agent instructions reference file
  try {
    const agentSpecsDest = path.join(specDir, 'agent-instructions.md');
    await fs.copyFile(AGENT_SPECS_SOURCE, agentSpecsDest);
  } catch {
    // agent-specs.txt might not exist in dev; skip silently
  }

  console.log(`Created specs/ directory at ${specDir}`);
  console.log('  ├── meta.md          — Spec index with DIG structure overview');
  console.log('  ├── map.md           — Spec coverage map');
  console.log('  ├── decisions/       — Architecture Decision Records (ADRs)');
  console.log('  ├── iterations/      — Iteration Records with Goals');
  console.log('  ├── user/            — User-facing behavior specs');
  console.log('  ├── dev/             — Developer-facing implementation specs');
  console.log('  ├── test/            — Test/acceptance specs');
  console.log('  └── agent-instructions.md — GEARS/DIG reference for AI agents');
  console.log();
  console.log('Spec format: GEARS (GWT-compatible)');
  console.log('Structure:   DIG (Decisions, Iterations, Goals)');
}
