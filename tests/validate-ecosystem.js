#!/usr/bin/env node
/**
 * validate-ecosystem.js
 * Cross-cutting ecosystem checks:
 * 1. Secret hygiene scan across core directories
 * 2. docs/*.json parity with repository component counts
 * 3. docs/index.html JS syntax (vm.Script), single markers & baseline a11y
 * 4. README.md coverage of all skills, MCPs, agents, rules, and plugins
 * 5. Installer scripts existence & syntax checks
 */

const fs = require('fs');
const path = require('path');
const vm = require('vm');
const { execFileSync } = require('child_process');

const ROOT = path.resolve(__dirname, '..');
const green  = (s) => `\x1b[32m${s}\x1b[0m`;
const red    = (s) => `\x1b[31m${s}\x1b[0m`;
const yellow = (s) => `\x1b[33m${s}\x1b[0m`;
const bold   = (s) => `\x1b[1m${s}\x1b[0m`;
const dim    = (s) => `\x1b[2m${s}\x1b[0m`;

let passCount = 0;
let failCount = 0;
let skipCount = 0;

function check(name, fn) {
  try {
    const result = fn();
    if (result && result.skipped) {
      skipCount++;
      console.log(`  ${yellow('○')} ${name} ${dim(`(${result.reason})`)}`);
    } else {
      passCount++;
      console.log(`  ${green('✓')} ${name}`);
    }
  } catch (e) {
    failCount++;
    console.log(`  ${red('✗')} ${name}\n    ${dim(e.message)}`);
  }
}

function walk(dir, filterExt) {
  const out = [];
  if (!fs.existsSync(dir)) return out;
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) out.push(...walk(full, filterExt));
    else if (!filterExt || filterExt.some((ext) => entry.name.endsWith(ext))) out.push(full);
  }
  return out;
}

function findNamed(dir, filename) {
  const out = [];
  if (!fs.existsSync(dir)) return out;
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) out.push(...findNamed(full, filename));
    else if (entry.name === filename) out.push(full);
  }
  return out;
}

console.log(bold('\n🔍 Running ecosystem-wide validation checks\n'));

// 1. Secret scan
check('Secret hygiene scan (no live credentials)', () => {
  const scanDirs = ['skills', 'mcps', 'agents', 'rules', 'plugins', 'scripts', 'docs'];
  const scanExts = ['.md', '.json', '.js', '.sh', '.ps1', '.html', '.yml', '.yaml'];
  const secretRegexes = [
    { name: 'AWS Access Key', re: /\bAKIA[0-9A-Z]{16}\b/ },
    { name: 'GitHub PAT', re: /\bgh[pousr]_[A-Za-z0-9]{20,}\b/ },
    { name: 'OpenAI Key', re: /\bsk-[A-Za-z0-9]{24,}\b/ },
    { name: 'Slack Token', re: /\bxox[baprs]-[A-Za-z0-9-]{20,}\b/ },
    { name: 'Private Key Header', re: /-----BEGIN (?:RSA |EC |OPENSSH )?PRIVATE KEY-----/ },
  ];
  const allowFiles = new Set([
    path.normalize('skills/safety/env-secret-safety/SKILL.md'),
    path.normalize('skills/ai-security/rag-data-leakage-prevention/SKILL.md'),
    path.normalize('skills/ai-security/ai-security-quality-checks/references/deterministic-and-context-checks.md'),
  ]);
  const findings = [];
  for (const dir of scanDirs) {
    for (const filePath of walk(path.join(ROOT, dir), scanExts)) {
      const rel = path.relative(ROOT, filePath);
      if (allowFiles.has(path.normalize(rel))) continue;
      const content = fs.readFileSync(filePath, 'utf8');
      for (const { name, re } of secretRegexes) {
        if (re.test(content)) findings.push(`${rel}: matched ${name}`);
      }
    }
  }
  if (findings.length > 0) throw new Error(findings.join('; '));
});

// 2. docs/*.json parity
check('docs/*.json counts match repository contents', () => {
  const actual = {
    skills: findNamed(path.join(ROOT, 'skills'), 'SKILL.md').length,
    mcps: findNamed(path.join(ROOT, 'mcps'), 'mcp.json').length,
    agents: findNamed(path.join(ROOT, 'agents'), 'agent.json').length,
    rules: fs.readdirSync(path.join(ROOT, 'rules')).filter((f) => f.endsWith('.md')).length,
    plugins: findNamed(path.join(ROOT, 'plugins'), 'plugin.json').length,
  };
  const mismatches = [];
  for (const [key, expectedCount] of Object.entries(actual)) {
    const jsonPath = path.join(ROOT, 'docs', `${key}.json`);
    if (!fs.existsSync(jsonPath)) {
      mismatches.push(`Missing docs/${key}.json`);
      continue;
    }
    const parsed = JSON.parse(fs.readFileSync(jsonPath, 'utf8'));
    const arr = parsed[key];
    if (!Array.isArray(arr) || arr.length !== expectedCount) {
      mismatches.push(`docs/${key}.json has ${arr?.length ?? 'invalid'} vs repo ${expectedCount}`);
    }
  }
  if (mismatches.length > 0) throw new Error(mismatches.join('; '));
});

// 3. docs/index.html JS syntax, markers & a11y
check('docs/index.html inline JS syntax & single markers', () => {
  const html = fs.readFileSync(path.join(ROOT, 'docs', 'index.html'), 'utf8');
  for (const name of ['SKILLS', 'MCPS', 'AGENTS', 'RULES', 'PLUGINS']) {
    const s = html.split(`// __INITIAL_${name}_START__`).length - 1;
    const e = html.split(`// __INITIAL_${name}_END__`).length - 1;
    if (s !== 1 || e !== 1) throw new Error(`INITIAL_${name} marker count mismatch (start=${s}, end=${e})`);
  }
  const scriptRe = /<script(?![^>]*\bsrc=)[^>]*>([\s\S]*?)<\/script>/gi;
  let m, i = 0;
  while ((m = scriptRe.exec(html)) !== null) {
    i++;
    new vm.Script(m[1], { filename: `docs/index.html#script${i}` });
  }
  if (i === 0) throw new Error('No inline script block found in docs/index.html');
});

check('docs/index.html baseline accessibility checks', () => {
  const html = fs.readFileSync(path.join(ROOT, 'docs', 'index.html'), 'utf8');
  const issues = [];
  if (/href\s*=\s*["']javascript:/i.test(html)) issues.push('Contains javascript: pseudo-URL link');
  if (!/role\s*=\s*["']tablist["']/.test(html)) issues.push('Missing role="tablist"');
  if (!/role\s*=\s*["']dialog["']/.test(html)) issues.push('Missing role="dialog" on modal');
  if (!/aria-modal\s*=\s*["']true["']/.test(html)) issues.push('Missing aria-modal="true" on modal');
  if (!/aria-live\s*=\s*["']polite["']/.test(html)) issues.push('Missing aria-live region');
  if (!/prefers-reduced-motion/.test(html)) issues.push('Missing prefers-reduced-motion check');
  if (issues.length > 0) throw new Error(issues.join('; '));
});

// 4. README.md coverage
check('README.md lists all skills, MCPs, agents, rules, and plugins', () => {
  const readme = fs.readFileSync(path.join(ROOT, 'README.md'), 'utf8');
  const missing = [];
  for (const key of ['skills', 'mcps', 'agents', 'rules', 'plugins']) {
    const data = JSON.parse(fs.readFileSync(path.join(ROOT, 'docs', `${key}.json`), 'utf8'))[key];
    for (const item of data) {
      if (!readme.includes(item.path)) missing.push(`${key}: ${item.path}`);
    }
  }
  if (missing.length > 0) throw new Error(`Missing in README.md: ${missing.join(', ')}`);
});

// 5. Installer syntax checks
check('scripts/install.ps1 PowerShell AST syntax', () => {
  const psPath = path.join(ROOT, 'scripts', 'install.ps1');
  if (!fs.existsSync(psPath)) throw new Error('Missing scripts/install.ps1');
  if (process.platform === 'win32') {
    const cmd = `$errors=$null; [void][System.Management.Automation.Language.Parser]::ParseFile('${psPath.replace(/'/g, "''")}', [ref]$null, [ref]$errors); if ($errors.Count -gt 0) { $errors | ForEach-Object { Write-Error $_.Message }; exit 1 }`;
    execFileSync('powershell', ['-NoProfile', '-Command', cmd], { stdio: 'pipe' });
  } else {
    return { skipped: true, reason: 'PowerShell parser check skipped on non-Windows host' };
  }
});

check('scripts/install.sh bash syntax (bash -n)', () => {
  const shPath = path.join(ROOT, 'scripts', 'install.sh');
  if (!fs.existsSync(shPath)) throw new Error('Missing scripts/install.sh');
  try {
    // Use relative POSIX path so WSL bash / Git Bash on Windows do not strip backslashes
    execFileSync('bash', ['-n', 'scripts/install.sh'], { cwd: ROOT, stdio: 'pipe' });
  } catch (e) {
    if (e.code === 'ENOENT') return { skipped: true, reason: 'bash not installed in PATH' };
    throw new Error(e.stderr?.toString() || e.message);
  }
});

console.log('\n' + '─'.repeat(60));
console.log(bold(`\nResults: ${passCount + failCount + skipCount} ecosystem checks`));
console.log(`  ${green(`✓ ${passCount} passed`)}`);
if (skipCount > 0) console.log(`  ${yellow(`○ ${skipCount} skipped`)}`);
if (failCount > 0) {
  console.log(`  ${red(`✗ ${failCount} failed`)}`);
  process.exit(1);
}
console.log('\n' + green(bold('✅ Ecosystem checks completed cleanly!\n')));
process.exit(0);
