#!/usr/bin/env node
/**
 * validate-rules.js
 * Validates every rule preset in rules/*.md against rule.schema.json.
 * Checks filename === name, duplicate names, and non-empty markdown body.
 */

const fs = require('fs');
const path = require('path');
const matter = require('gray-matter');
const Ajv = require('ajv');
const addFormats = require('ajv-formats');

const ROOT = path.resolve(__dirname, '..');
const SCHEMA_PATH = path.join(ROOT, 'rule.schema.json');
const RULES_DIR = path.join(ROOT, 'rules');

const green = (s) => `\x1b[32m${s}\x1b[0m`;
const red   = (s) => `\x1b[31m${s}\x1b[0m`;
const bold  = (s) => `\x1b[1m${s}\x1b[0m`;
const dim   = (s) => `\x1b[2m${s}\x1b[0m`;

if (!fs.existsSync(RULES_DIR)) {
  console.log(bold('\n🔍 No rules directory found.\n'));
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

console.log(bold('\n🔍 Validating rules/*.md against rule.schema.json\n'));

const ruleFiles = fs.readdirSync(RULES_DIR, { withFileTypes: true })
  .filter((e) => e.isFile() && e.name.endsWith('.md'))
  .map((e) => path.join(RULES_DIR, e.name))
  .sort();

for (const filePath of ruleFiles) {
  totalFiles++;
  const rel = path.relative(ROOT, filePath);
  const errors = [];

  try {
    const raw = fs.readFileSync(filePath, 'utf8');
    if (!raw.startsWith('---')) {
      errors.push('Missing YAML frontmatter (file must start with ---)');
    } else {
      const { data: fm, content } = matter(raw);
      if (!validate(fm)) {
        for (const e of validate.errors) {
          errors.push(`${e.instancePath || '(root)'}: ${e.message}`);
        }
      }
      const expectedName = path.basename(filePath, '.md');
      if (fm.name && fm.name !== expectedName) {
        errors.push(`name "${fm.name}" does not match filename "${expectedName}"`);
      }
      if (fm.name) {
        if (seenNames.has(fm.name)) {
          errors.push(`Duplicate rule name "${fm.name}" (already in ${seenNames.get(fm.name)})`);
        } else {
          seenNames.set(fm.name, rel);
        }
      }
      if (!content || content.trim().length < 50) {
        errors.push('Rule body is empty or too short (< 50 chars)');
      }
    }
  } catch (e) {
    errors.push(`Parse error: ${e.message}`);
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
console.log(bold(`\nResults: ${totalFiles} rule files checked`));
console.log(`  ${green(`✓ ${passCount} passed`)}`);
if (failCount > 0) {
  console.log(`  ${red(`✗ ${failCount} failed`)}`);
  process.exit(1);
}
console.log('\n' + green(bold('✅ All behavioral rules validated successfully!\n')));
process.exit(0);
