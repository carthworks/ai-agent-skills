#!/usr/bin/env node
/**
 * validate-all.js
 * Runs all validation test suites across skills, MCPs, agents, rules, plugins, and ecosystem checks.
 */

const { execFileSync } = require('child_process');
const path = require('path');

const ROOT = path.resolve(__dirname, '..');

const suites = [
  { name: 'Skills', script: 'tests/validate-skills.js' },
  { name: 'MCPs', script: 'tests/validate-mcps.js' },
  { name: 'Agents', script: 'tests/validate-agents.js' },
  { name: 'Rules', script: 'tests/validate-rules.js' },
  { name: 'Plugins', script: 'tests/validate-plugins.js' },
  { name: 'Ecosystem', script: 'tests/validate-ecosystem.js' },
];

let hasFailures = false;

for (const suite of suites) {
  try {
    execFileSync(process.execPath, [path.join(ROOT, suite.script)], { stdio: 'inherit' });
  } catch {
    hasFailures = true;
  }
}

if (hasFailures) {
  console.error('\n❌ One or more validation suites failed.\n');
  process.exit(1);
} else {
  console.log('\n🎉 ALL DEVELOPER AGENT STACK VALIDATIONS PASSED!\n');
  process.exit(0);
}
