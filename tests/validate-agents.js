#!/usr/bin/env node
/**
 * validate-agents.js
 * Validates every agent.json and AGENT.md in agents/ against agent.schema.json,
 * checks parity between agent.json and AGENT.md, folder/name matching, and uniqueness.
 */

const fs = require('fs');
const path = require('path');
const matter = require('gray-matter');
const Ajv = require('ajv');
const addFormats = require('ajv-formats');

const ROOT = path.resolve(__dirname, '..');
const SCHEMA_PATH = path.join(ROOT, 'agent.schema.json');
const AGENTS_DIR = path.join(ROOT, 'agents');

const green = (s) => `\x1b[32m${s}\x1b[0m`;
const red   = (s) => `\x1b[31m${s}\x1b[0m`;
const bold  = (s) => `\x1b[1m${s}\x1b[0m`;
const dim   = (s) => `\x1b[2m${s}\x1b[0m`;

if (!fs.existsSync(AGENTS_DIR)) {
  console.log(bold('\n🔍 No agents directory found.\n'));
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

console.log(bold('\n🔍 Validating agent.json & AGENT.md files against agent.schema.json\n'));

const agentDirs = fs.readdirSync(AGENTS_DIR, { withFileTypes: true })
  .filter((d) => d.isDirectory())
  .map((d) => path.join(AGENTS_DIR, d.name))
  .sort();

for (const dir of agentDirs) {
  const folderName = path.basename(dir);
  const jsonPath = path.join(dir, 'agent.json');
  const mdPath = path.join(dir, 'AGENT.md');
  let jsonData = null;

  if (fs.existsSync(jsonPath)) {
    totalFiles++;
    const rel = path.relative(ROOT, jsonPath);
    const errors = [];
    try {
      jsonData = JSON.parse(fs.readFileSync(jsonPath, 'utf8'));
      if (!validate(jsonData)) {
        for (const e of validate.errors) {
          errors.push(`${e.instancePath || '(root)'}: ${e.message}`);
        }
      }
      if (jsonData.name && jsonData.name !== folderName) {
        errors.push(`name "${jsonData.name}" does not match folder "${folderName}"`);
      }
      if (jsonData.name) {
        if (seenNames.has(jsonData.name)) {
          errors.push(`Duplicate agent name "${jsonData.name}" (already in ${seenNames.get(jsonData.name)})`);
        } else {
          seenNames.set(jsonData.name, rel);
        }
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

  if (fs.existsSync(mdPath)) {
    totalFiles++;
    const rel = path.relative(ROOT, mdPath);
    const errors = [];
    try {
      const raw = fs.readFileSync(mdPath, 'utf8');
      const { data: fm, content } = matter(raw);
      const mdObj = { ...fm, systemPrompt: content.trim() };
      if (!validate(mdObj)) {
        for (const e of validate.errors) {
          errors.push(`${e.instancePath || '(root)'}: ${e.message}`);
        }
      }
      if (fm.name && fm.name !== folderName) {
        errors.push(`name "${fm.name}" does not match folder "${folderName}"`);
      }
      if (jsonData) {
        for (const field of ['name', 'category', 'role']) {
          if (fm[field] !== jsonData[field]) {
            errors.push(`Parity mismatch with agent.json on "${field}": "${fm[field]}" vs "${jsonData[field]}"`);
          }
        }
        if (fm.metadata?.version !== jsonData.metadata?.version) {
          errors.push(`Parity mismatch on metadata.version: "${fm.metadata?.version}" vs "${jsonData.metadata?.version}"`);
        }
        const aTools = JSON.stringify([...(fm.toolsAllowed || [])].sort());
        const jTools = JSON.stringify([...(jsonData.toolsAllowed || [])].sort());
        if (aTools !== jTools) {
          errors.push(`Parity mismatch on toolsAllowed: ${aTools} vs ${jTools}`);
        }
      }
    } catch (e) {
      errors.push(`Markdown/YAML error: ${e.message}`);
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
}

console.log('\n' + '─'.repeat(60));
console.log(bold(`\nResults: ${totalFiles} agent files checked`));
console.log(`  ${green(`✓ ${passCount} passed`)}`);
if (failCount > 0) {
  console.log(`  ${red(`✗ ${failCount} failed`)}`);
  process.exit(1);
}
console.log('\n' + green(bold('✅ All subagents validated successfully!\n')));
process.exit(0);
