#!/usr/bin/env node
import { readFileSync, writeFileSync, existsSync, mkdirSync } from 'node:fs';
import { resolve, dirname } from 'node:path';

function parseEnv(text) {
  const result = {};
  for (const line of text.split('\n')) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith('#')) continue;
    const eq = trimmed.indexOf('=');
    if (eq === -1) continue;
    const key = trimmed.slice(0, eq).trim();
    let val = trimmed.slice(eq + 1).trim();
    if (val.startsWith('"') && val.endsWith('"')) val = val.slice(1, -1);
    if (val.startsWith("'") && val.endsWith("'")) val = val.slice(1, -1);
    result[key] = val;
  }
  return result;
}

const root = process.cwd();
const envPath = resolve(root, 'frontend/.env');
let env = {};

if (existsSync(envPath)) {
  try {
    const text = readFileSync(envPath, 'utf8');
    env = parseEnv(text);
    console.log(`[env-to-ts] Loaded ${envPath}`);
  } catch (e) {
    console.warn(`[env-to-ts] Failed to read .env: ${e.message}`);
  }
} else {
  console.warn(`[env-to-ts] No frontend/.env found; using defaults`);
}

const apiBase = env.API_BASE_URL || '/api';
const outPath = resolve(root, 'frontend/apps/app/src/environments/environment.local.ts');
const outDir = dirname(outPath);
if (!existsSync(outDir)) mkdirSync(outDir, { recursive: true });
const ts = `export const environment = {\n  production: false,\n  API_BASE_URL: '${apiBase}'\n};\n`;
writeFileSync(outPath, ts, 'utf8');
console.log(`[env-to-ts] Wrote ${outPath} with API_BASE_URL=${apiBase}`);