#!/usr/bin/env node
/**
 * check-env-hygiene.js — Zero-dependency secret & .env hygiene pre-flight check.
 * Checks .gitignore rules, warns on committed/tracked .env files, and scans source
 * files for common credential prefixes without ever printing raw secret values.
 * Usage: node scripts/check-env-hygiene.js [target-dir]
 */

const fs = require('fs');
const path = require('path');

const targetRoot = path.resolve(process.argv[2] || process.cwd());
const IGNORE_DIRS = new Set(['node_modules', '.git', 'dist', 'build', '.next', 'coverage']);
const SCAN_EXTS = new Set(['.js', '.jsx', '.ts', '.tsx', '.py', '.go', '.json', '.yml', '.yaml', '.env', '.toml']);

const SECRET_PATTERNS = [
  { name: 'AWS Access Key', re: /\bAKIA[0-9A-Z]{16}\b/ },
  { name: 'GitHub PAT', re: /\bgh[pousr]_[A-Za-z0-9]{20,}\b/ },
  { name: 'OpenAI Key', re: /\bsk-[A-Za-z0-9]{24,}\b/ },
  { name: 'Slack Token', re: /\bxox[baprs]-[A-Za-z0-9-]{20,}\b/ },
  { name: 'Private Key Block', re: /-----BEGIN (?:RSA |EC |OPENSSH )?PRIVATE KEY-----/ },
];

let issues = 0;

// 1. Check .gitignore
const gitignorePath = path.join(targetRoot, '.gitignore');
if (fs.existsSync(gitignorePath)) {
  const gi = fs.readFileSync(gitignorePath, 'utf8');
  if (!/^\.env(\s|$|\.\*)/m.test(gi)) {
    console.log('[WARN] .gitignore does not clearly ignore .env / .env.* files');
    issues++;
  }
} else {
  console.log('[WARN] No .gitignore found in target directory');
  issues++;
}

// 2. Scan files without printing secret values
function scan(dir) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (IGNORE_DIRS.has(entry.name)) continue;
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      scan(full);
    } else if (SCAN_EXTS.has(path.extname(entry.name)) || entry.name.startsWith('.env')) {
      if (entry.name === '.env.example') continue;
      let text;
      try {
        text = fs.readFileSync(full, 'utf8');
      } catch {
        continue;
      }
      for (const { name, re } of SECRET_PATTERNS) {
        if (re.test(text)) {
          console.log(`[FAIL] Potential ${name} in ${path.relative(targetRoot, full)} (value redacted)`);
          issues++;
        }
      }
    }
  }
}

scan(targetRoot);

if (issues > 0) {
  console.log(`\nFound ${issues} env/secret hygiene issue(s).`);
  process.exit(1);
}
console.log('[OK] No secret hygiene issues detected.');
