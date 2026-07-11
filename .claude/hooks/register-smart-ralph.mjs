#!/usr/bin/env node
// Merges ~/.claude/settings.json to register the smart-ralph marketplace
// (as a directory source pointing at the clone made by session-start.sh)
// and enable the ralph-specum plugin. Mirrors installer/src/marketplace.js's
// merge shape. Deep-merge only; never touches unrelated settings keys.

import { readFileSync, writeFileSync, renameSync, unlinkSync, existsSync, mkdirSync } from 'node:fs';
import { randomBytes } from 'node:crypto';
import { dirname, join } from 'node:path';
import { homedir } from 'node:os';

const smartRalphDir = process.argv[2];
if (!smartRalphDir) {
  console.error('usage: register-smart-ralph.mjs <smart-ralph-clone-dir>');
  process.exit(1);
}

const settingsPath = join(homedir(), '.claude', 'settings.json');

function atomicWriteJson(path, data) {
  const tmp = `${path}.tmp.${process.pid}.${randomBytes(4).toString('hex')}`;
  writeFileSync(tmp, JSON.stringify(data, null, 2) + '\n');
  try {
    renameSync(tmp, path);
  } catch (err) {
    try { unlinkSync(tmp); } catch { /* */ }
    throw new Error(`atomic write failed for ${path}: ${err.message}`);
  }
}

function tolerantJsonParse(raw) {
  try { return JSON.parse(raw); } catch { /* fall through */ }
  const stripped = raw
    .replace(/^﻿/, '')
    .replace(/\/\/[^\n]*$/gm, '')
    .replace(/\/\*[\s\S]*?\*\//g, '')
    .replace(/,(\s*[}\]])/g, '$1');
  return JSON.parse(stripped);
}

let settings = {};
if (existsSync(settingsPath)) {
  settings = tolerantJsonParse(readFileSync(settingsPath, 'utf8'));
} else {
  mkdirSync(dirname(settingsPath), { recursive: true });
}

settings.extraKnownMarketplaces = settings.extraKnownMarketplaces || {};
settings.extraKnownMarketplaces['smart-ralph'] = {
  source: { source: 'directory', path: smartRalphDir },
};
settings.enabledPlugins = settings.enabledPlugins || {};
settings.enabledPlugins['ralph-specum@smart-ralph'] = true;

atomicWriteJson(settingsPath, settings);
console.log(`registered ralph-specum@smart-ralph -> ${smartRalphDir}`);
