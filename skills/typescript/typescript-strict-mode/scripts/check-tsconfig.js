#!/usr/bin/env node
/**
 * check-tsconfig.js — Zero-dependency strictness auditor for tsconfig.json.
 * Usage: node scripts/check-tsconfig.js [path/to/tsconfig.json]
 */

const fs = require('fs');
const path = require('path');

const tsconfigPath = path.resolve(process.argv[2] || path.join(process.cwd(), 'tsconfig.json'));
if (!fs.existsSync(tsconfigPath)) {
  console.error(`[ERROR] File not found: ${tsconfigPath}`);
  process.exit(1);
}

// Strip single-line and block JSONC comments before parsing
function stripJsonComments(src) {
  return src
    .replace(/\/\*[\s\S]*?\*\//g, '')
    .replace(/(^|[^:])\/\/.*$/gm, '$1')
    .replace(/,\s*([}\]])/g, '$1');
}

const parsed = JSON.parse(stripJsonComments(fs.readFileSync(tsconfigPath, 'utf8')));
const opts = parsed.compilerOptions || {};

const requiredFlags = [
  'strict',
  'noUncheckedIndexedAccess',
  'noImplicitReturns',
  'noFallthroughCasesInSwitch',
  'forceConsistentCasingInFileNames',
];

const recommendedFlags = [
  'exactOptionalPropertyTypes',
  'noUnusedLocals',
  'noUnusedParameters',
];

let missing = 0;
console.log(`Auditing ${tsconfigPath}\n`);

for (const flag of requiredFlags) {
  if (opts[flag] === true) {
    console.log(`  [OK]   ${flag}: true`);
  } else {
    console.log(`  [FAIL] ${flag} is not set to true`);
    missing++;
  }
}

for (const flag of recommendedFlags) {
  if (opts[flag] === true) {
    console.log(`  [OK]   ${flag}: true`);
  } else {
    console.log(`  [WARN] ${flag} recommended (not enabled)`);
  }
}

if (missing > 0) {
  console.log(`\n${missing} required strict compiler option(s) missing.`);
  process.exit(1);
}
console.log('\n[OK] All required strict TypeScript flags are enabled.');
