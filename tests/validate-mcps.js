#!/usr/bin/env node
/**
 * validate-mcps.js
 * Validates every mcp.json in mcps/ against mcp.schema.json.
 * Enforces folder/name matching, uniqueness, secret-free CLI args, and exact version pinning.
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

const NPX_PINNED_RE = /^(@[a-z0-9-~][a-z0-9-._~]*\/)?[a-z0-9-~][a-z0-9-._~]*@\d+\.\d+\.\d+(?:[-+][0-9A-Za-z.-]+)?$/;
const UVX_PINNED_RE = /^[A-Za-z0-9._-]+==\d+(?:\.\d+)+(?:[A-Za-z0-9._-]*)?$/;
const DOCKER_PINNED_RE = /(@sha256:[0-9a-f]{64}|:v?\d+\.\d+\.\d+(?:[-+][0-9A-Za-z.-]+)?)$/;

function validateVersionPinning(data, errors) {
  if (!Array.isArray(data.args) || data.args.length === 0) return;
  const cmd = String(data.command || '').toLowerCase();
  if (cmd === 'npx') {
    const pkgArg = data.args.find((a) => !String(a).startsWith('-'));
    if (!pkgArg || !NPX_PINNED_RE.test(String(pkgArg))) {
      errors.push(`Unpinned npx package "${pkgArg || '(missing)'}" — pin an exact semver version (e.g. pkg@1.2.3, never @latest or unpinned)`);
    }
  } else if (cmd === 'uvx') {
    const pkgArg = data.args.find((a) => !String(a).startsWith('-'));
    if (!pkgArg || !UVX_PINNED_RE.test(String(pkgArg))) {
      errors.push(`Unpinned uvx package "${pkgArg || '(missing)'}" — pin an exact version (e.g. pkg==1.2.3)`);
    }
  } else if (cmd === 'docker' && data.args[0] === 'run') {
    const imgArg = String(data.args[data.args.length - 1] || '');
    if (!imgArg || !DOCKER_PINNED_RE.test(imgArg)) {
      errors.push(`Unpinned docker image "${imgArg || '(missing)'}" — pin an exact version tag (e.g. :v1.2.3) or @sha256:... digest`);
    }
  }
}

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

  validateVersionPinning(data, errors);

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
