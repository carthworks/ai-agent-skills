#!/usr/bin/env node
/**
 * validate-skills.js
 * Validates every SKILL.md in skills/ and community/ against skill.schema.json,
 * checks structural conventions, duplicate names, relative links, and quality advisories.
 * Exit 0 = all valid. Exit 1 = failures found.
 */

const fs = require('fs');
const path = require('path');
const matter = require('gray-matter');
const Ajv = require('ajv');
const addFormats = require('ajv-formats');

// ── Config ─────────────────────────────────────────────────────────────────
const ROOT = path.resolve(__dirname, '..');
const SCHEMA_PATH = path.join(ROOT, 'skill.schema.json');
const SKILL_DIRS = ['skills', 'community'];
const ALLOWED_SUBDIRS = new Set(['references', 'examples', 'resources', 'scripts', 'templates']);
const LONG_SKILL_LINE_THRESHOLD = 350;

// ── Helpers ─────────────────────────────────────────────────────────────────
const green  = (s) => `\x1b[32m${s}\x1b[0m`;
const red    = (s) => `\x1b[31m${s}\x1b[0m`;
const yellow = (s) => `\x1b[33m${s}\x1b[0m`;
const bold   = (s) => `\x1b[1m${s}\x1b[0m`;
const dim    = (s) => `\x1b[2m${s}\x1b[0m`;

function findSkillFiles(dir) {
  const results = [];
  if (!fs.existsSync(dir)) return results;
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) results.push(...findSkillFiles(full));
    else if (entry.name === 'SKILL.md') results.push(full);
  }
  return results;
}

function findStrayMarkdownFiles(dir, baseDir = dir) {
  const strays = [];
  if (!fs.existsSync(dir)) return strays;
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      if (ALLOWED_SUBDIRS.has(entry.name)) continue;
      strays.push(...findStrayMarkdownFiles(full, baseDir));
    } else if (entry.name.endsWith('.md') && entry.name !== 'SKILL.md') {
      const rel = path.relative(baseDir, full);
      const parts = rel.split(path.sep);
      const insideAllowed = parts.some((p) => ALLOWED_SUBDIRS.has(p));
      if (!insideAllowed) strays.push(full);
    }
  }
  return strays;
}

function stripCodeBlocksAndInlineCode(markdown) {
  // Remove fenced code blocks (``` or ~~~)
  const withoutFences = markdown.replace(/^(```|~~~)[\s\S]*?^\1[ \t]*$/gm, '');
  // Remove inline code spans
  return withoutFences.replace(/`[^`\n]+`/g, '');
}

function findBrokenRelativeLinks(filePath, content) {
  const cleaned = stripCodeBlocksAndInlineCode(content);
  const linkRe = /\[[^\]]*\]\(([^)]+)\)/g;
  const broken = [];
  let match;
  while ((match = linkRe.exec(cleaned)) !== null) {
    const rawTarget = match[1].trim().replace(/^<|>$/g, '');
    if (!rawTarget || /^(https?:|mailto:|#)/i.test(rawTarget)) continue;
    const targetPath = rawTarget.split('#')[0].split('?')[0].trim();
    if (!targetPath) continue;
    const resolved = path.resolve(path.dirname(filePath), targetPath);
    if (!fs.existsSync(resolved)) {
      broken.push(rawTarget);
    }
  }
  return broken;
}

// ── Setup AJV ───────────────────────────────────────────────────────────────
const schema = JSON.parse(fs.readFileSync(SCHEMA_PATH, 'utf8'));
const ajv = new Ajv({ allErrors: true });
addFormats(ajv);
const validate = ajv.compile(schema);

// ── Main ────────────────────────────────────────────────────────────────────
let totalFiles = 0;
let passCount  = 0;
let failCount  = 0;
let advisoryCount = 0;
const failures = [];
const seenNames = new Map();

console.log(bold('\n🔍 Validating SKILL.md files against skill.schema.json\n'));

for (const dir of SKILL_DIRS) {
  const basePath = path.join(ROOT, dir);
  const isCoreSkillsDir = dir === 'skills';

  // 1. Check for stray markdown files outside <skill>/SKILL.md or allowed subdirs
  if (isCoreSkillsDir) {
    const strays = findStrayMarkdownFiles(basePath);
    for (const strayPath of strays) {
      totalFiles++;
      failCount++;
      const rel = path.relative(ROOT, strayPath);
      const msg = 'Stray markdown file outside <skill-name>/SKILL.md or references/';
      failures.push({ file: rel, errors: [msg] });
      console.log(`  ${red('✗')} ${rel}`);
      console.log(`    ${dim(msg)}`);
    }
  }

  // 2. Validate every SKILL.md
  const skillFiles = findSkillFiles(basePath);
  for (const filePath of skillFiles) {
    totalFiles++;
    const rel = path.relative(ROOT, filePath);
    const fileErrors = [];
    const fileAdvisories = [];
    let raw;

    try {
      raw = fs.readFileSync(filePath, 'utf8');
    } catch (e) {
      failCount++;
      failures.push({ file: rel, errors: [`Could not read file: ${e.message}`] });
      console.log(`  ${red('✗')} ${rel}`);
      continue;
    }

    // Check frontmatter exists
    if (!raw.startsWith('---')) {
      failCount++;
      const msg = 'Missing YAML frontmatter (file must start with ---)';
      failures.push({ file: rel, errors: [msg] });
      console.log(`  ${red('✗')} ${rel}\n    ${dim(msg)}`);
      continue;
    }

    // Parse frontmatter
    let frontmatter;
    let body;
    try {
      const parsed = matter(raw);
      frontmatter = parsed.data;
      body = parsed.content;
    } catch (e) {
      failCount++;
      const msg = `YAML parse error: ${e.message}`;
      failures.push({ file: rel, errors: [msg] });
      console.log(`  ${red('✗')} ${rel}\n    ${dim(msg)}`);
      continue;
    }

    // Validate schema
    if (!validate(frontmatter)) {
      for (const e of validate.errors) {
        fileErrors.push(`${e.instancePath || '(root)'}: ${e.message}`);
      }
    }

    // Validate name matches folder (hard fail in skills/, warning in community/)
    const expectedName = path.basename(path.dirname(filePath));
    if (frontmatter.name && frontmatter.name !== expectedName) {
      const msg = `name "${frontmatter.name}" doesn't match folder "${expectedName}"`;
      if (isCoreSkillsDir) fileErrors.push(msg);
      else fileAdvisories.push(msg);
    }

    // Check duplicate skill names across all dirs
    if (frontmatter.name) {
      if (seenNames.has(frontmatter.name)) {
        fileErrors.push(`Duplicate skill name "${frontmatter.name}" (already defined in ${seenNames.get(frontmatter.name)})`);
      } else {
        seenNames.set(frontmatter.name, rel);
      }
    }

    // Check relative markdown links resolve to existing files
    const brokenLinks = findBrokenRelativeLinks(filePath, body);
    for (const link of brokenLinks) {
      fileErrors.push(`Broken relative link: ${link}`);
    }

    // Non-blocking quality advisories
    const lineCount = raw.split(/\r?\n/).length;
    const refsDir = path.join(path.dirname(filePath), 'references');
    if (lineCount > LONG_SKILL_LINE_THRESHOLD && !fs.existsSync(refsDir)) {
      fileAdvisories.push(`Advisory: ${lineCount} lines without references/ (consider progressive disclosure)`);
    }
    if (!Array.isArray(frontmatter.metadata?.tags) || frontmatter.metadata.tags.length === 0) {
      fileAdvisories.push('Advisory: missing metadata.tags');
    }

    if (fileErrors.length > 0) {
      failCount++;
      failures.push({ file: rel, errors: fileErrors });
      console.log(`  ${red('✗')} ${rel}`);
      for (const err of fileErrors) {
        console.log(`    ${dim(err)}`);
      }
    } else {
      passCount++;
      console.log(`  ${green('✓')} ${rel}`);
    }

    for (const adv of fileAdvisories) {
      advisoryCount++;
      console.log(`    ${yellow('⚠')} ${dim(adv)}`);
    }
  }
}

// ── Summary ─────────────────────────────────────────────────────────────────
console.log('\n' + '─'.repeat(60));
console.log(bold(`\nResults: ${totalFiles} files checked`));
console.log(`  ${green(`✓ ${passCount} passed`)}`);
if (advisoryCount > 0) {
  console.log(`  ${yellow(`⚠ ${advisoryCount} advisory(s)`)}`);
}
if (failCount > 0) {
  console.log(`  ${red(`✗ ${failCount} failed`)}`);
  console.log('\n' + red(bold('Validation failed. Fix the errors above before merging.\n')));
  process.exit(1);
} else {
  console.log('\n' + green(bold('✅ All skills validated successfully!\n')));
  process.exit(0);
}
