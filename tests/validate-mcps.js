#!/usr/bin/env node
/**
 * validate-mcps.js
 * Validates every mcp.json in mcps/ against mcp.schema.json.
 * Enforces folder/name matching, uniqueness, and secret-free CLI args.
 */

const fs = require('fs');
const path = require('path');
const Ajv = require('ajv');
const addFormats = require('ajv-formats');

const ROOT = path.resolve(__dirname, '..');
const SCHEMA_PATH = path.join(ROOT, 'mcp.schema.json');
const MCP_DIR = path.join(ROOT, 'mcps');

const green = (s) => `\x1b[32m${s}\x1b[0m`;
const red   = (s) => `\x1b[31m${s}\x1b[0m`;
const bold  = (s) => `\x1b[1m${s}\x1b[0m`;
const dim   = (s) => `\x1b[2m${s}\x1b[0m`;

const SECRET_ARG_PATTERNS = [
  { re: /^--(?:auth[-_]?token|api[-_]?key|password|secret|access[-_]?token)(?:=|$)/i, label: 'Secret passed via CLI flag (use env vars instead)' },
  { re: /:\/\/[^:/\s]+:[^@/\s]+@/, label: 'Inline credentials embedded in URL arg (use env var/placeholder instead)' },
];

function findMcpFiles(dir) {
  const results = [];
  if (!fs.existsSync(dir)) return results;
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) results.push(...findMcpFiles(full));
    else if (entry.name === 'mcp.json') results.push(full);
  }
  return results.sort();
}

const schema = JSON.parse(fs.readFileSync(SCHEMA_PATH, 'utf8'));
const ajv = new Ajv({ allErrors: true });
addFormats(ajv);
const validate = ajv.compile(schema);

let totalFiles = 0;
let passCount = 0;
let failCount = 0;
const seenNames = new Map();

console.log(bold('\n🔍 Validating mcp.json files against mcp.schema.json\n'));

for (const filePath of findMcpFiles(MCP_DIR)) {
  totalFiles++;
  const rel = path.relative(ROOT, filePath);
  const errors = [];
  let data;

  try {
    data = JSON.parse(fs.readFileSync(filePath, 'utf8'));
  } catch (e) {
    failCount++;
    console.log(`  ${red('✗')} ${rel}\n    ${dim(`JSON parse error: ${e.message}`)}`);
    continue;
  }

  if (!validate(data)) {
    for (const e of validate.errors) {
      errors.push(`${e.instancePath || '(root)'}: ${e.message}`);
    }
  }

  const expectedName = path.basename(path.dirname(filePath));
  if (data.name && data.name !== expectedName) {
    errors.push(`name "${data.name}" does not match folder "${expectedName}"`);
  }

  if (data.name) {
    if (seenNames.has(data.name)) {
      errors.push(`Duplicate MCP name "${data.name}" (already in ${seenNames.get(data.name)})`);
    } else {
      seenNames.set(data.name, rel);
    }
  }

  if (Array.isArray(data.args)) {
    for (const arg of data.args) {
      for (const { re, label } of SECRET_ARG_PATTERNS) {
        if (re.test(String(arg))) {
          errors.push(`${label}: "${arg}"`);
        }
      }
    }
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
console.log(bold(`\nResults: ${totalFiles} MCP files checked`));
console.log(`  ${green(`✓ ${passCount} passed`)}`);
if (failCount > 0) {
  console.log(`  ${red(`✗ ${failCount} failed`)}`);
  process.exit(1);
}
console.log('\n' + green(bold('✅ All MCP definitions validated successfully!\n')));
process.exit(0);
