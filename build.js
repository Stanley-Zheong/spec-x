#!/usr/bin/env node

import { execFileSync } from 'child_process';
import { existsSync, rmSync, cpSync } from 'fs';
import { createRequire } from 'module';
import path from 'path';
import { fileURLToPath } from 'url';

const require = createRequire(import.meta.url);

const runTsc = (args = []) => {
  const tscPath = require.resolve('typescript/bin/tsc');
  execFileSync(process.execPath, [tscPath, ...args], { stdio: 'inherit' });
};

console.log('🔨 Building spec-x...\n');

// Clean dist directory
if (existsSync('dist')) {
  console.log('Cleaning dist directory...');
  rmSync('dist', { recursive: true, force: true });
}

// Run TypeScript compiler (use local version explicitly)
console.log('Compiling TypeScript...');
try {
  runTsc(['--version']);
  runTsc();

  // Copy non-TS template files from src to dist
  const __dirname = path.dirname(fileURLToPath(import.meta.url));
  const srcScaffoldDir = path.resolve(__dirname, 'src', 'scaffold');
  const distScaffoldDir = path.resolve(__dirname, 'dist', 'scaffold');
  const srcSpecsDir = path.resolve(srcScaffoldDir, 'specs');
  const distSpecsDir = path.resolve(distScaffoldDir, 'specs');
  if (existsSync(srcSpecsDir)) {
    console.log('Copying scaffold templates...');
    cpSync(srcSpecsDir, distSpecsDir, { recursive: true, force: true });
  }
  // Copy agent-specs.txt for scaffold command
  const agentSpecsSrc = path.resolve(srcScaffoldDir, 'agent-specs.txt');
  const agentSpecsDest = path.resolve(distScaffoldDir, 'agent-specs.txt');
  if (existsSync(agentSpecsSrc)) {
    cpSync(agentSpecsSrc, agentSpecsDest, { force: true });
  }

  console.log('\n✅ Build completed successfully!');
} catch (error) {
  console.error('\n❌ Build failed!');
  process.exit(1);
}
