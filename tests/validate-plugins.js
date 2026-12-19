#!/usr/bin/env node
/**
 * validate-plugins.js
 * Validates every plugin.json in plugins/ against plugin.schema.json,
 * checks folder/name match, uniqueness, and verifies all referenced components exist.
 */

const fs = require('fs');
const path = require('path');
const Ajv = require('ajv');
const addFormats = require('ajv-formats');

const ROOT = path.resolve(__dirname, '..');
const SCHEMA_PATH = path.join(ROOT, 'plugin.schema.json');
const PLUGINS_DIR = path.join(ROOT, 'plugins');

const green = (s) => `\x1b[32m${s}\x1b[0m`;
const red   = (s) => `\x1b[31m${s}\x1b[0m`;
const bold  = (s) => `\x1b[1m${s}\x1b[0m`;
const dim   = (s) => `\x1b[2m${s}\x1b[0m`;

if (!fs.existsSync(PLUGINS_DIR)) {
  console.log(bold('\n🔍 No plugins directory found.\n'));
  process.exit(0);
}

const schema = JSON.parse(fs.readFileSync(SCHEMA_PATH, 'utf8'));
const ajv = new Ajv({ allErrors: true });
addFormats(ajv);
const validate = ajv.compile(schema);

let totalFiles = 0;
let passCount = 0;
let failCount = 0;
const seenNames = new Map();

function checkComponentList(list, expectedFile, label, errors) {
  if (!Array.isArray(list)) return;
  for (const ref of list) {
    const full = path.join(ROOT, ref);
    if (!fs.existsSync(full)) {
      errors.push(`Missing ${label} reference: "${ref}"`);
      continue;
    }
    if (expectedFile && !fs.existsSync(path.join(full, expectedFile))) {
      errors.push(`Invalid ${label} reference "${ref}" (missing ${expectedFile})`);
    }
  }
}

console.log(bold('\n🔍 Validating plugin.json files & component references\n'));

const pluginDirs = fs.readdirSync(PLUGINS_DIR, { withFileTypes: true })
  .filter((d) => d.isDirectory())
  .map((d) => path.join(PLUGINS_DIR, d.name))
  .sort();

for (const dir of pluginDirs) {
  const folderName = path.basename(dir);
  const jsonPath = path.join(dir, 'plugin.json');
  if (!fs.existsSync(jsonPath)) continue;

  totalFiles++;
  const rel = path.relative(ROOT, jsonPath);
  const errors = [];

  try {
    const data = JSON.parse(fs.readFileSync(jsonPath, 'utf8'));
    if (!validate(data)) {
      for (const e of validate.errors) {
        errors.push(`${e.instancePath || '(root)'}: ${e.message}`);
      }
    }
    if (data.name && data.name !== folderName) {
      errors.push(`name "${data.name}" does not match folder "${folderName}"`);
    }
    if (data.name) {
      if (seenNames.has(data.name)) {
        errors.push(`Duplicate plugin name "${data.name}" (already in ${seenNames.get(data.name)})`);
      } else {
        seenNames.set(data.name, rel);
      }
    }
    if (data.components) {
      checkComponentList(data.components.skills, 'SKILL.md', 'skill', errors);
      checkComponentList(data.components.mcps, 'mcp.json', 'mcp', errors);
      checkComponentList(data.components.agents, 'agent.json', 'agent', errors);
      checkComponentList(data.components.rules, null, 'rule', errors);
    }
  } catch (e) {
    errors.push(`JSON parse error: ${e.message}`);
  }

  if (errors.length === 0) {
    passCount++;
    console.log(`  ${green('✓')} ${rel}`);
  } else {
    failCount++;
    console.log(`  ${red('✗')} ${rel}`);
    for (const err of errors) console.log(`    ${dim(err)}`);
  }
}

console.log('\n' + '─'.repeat(60));
console.log(bold(`\nResults: ${totalFiles} plugin files checked`));
console.log(`  ${green(`✓ ${passCount} passed`)}`);
if (failCount > 0) {
  console.log(`  ${red(`✗ ${failCount} failed`)}`);
  process.exit(1);
}
console.log('\n' + green(bold('✅ All plugins & dependencies validated successfully!\n')));
process.exit(0);
