#!/usr/bin/env node
const fs = require('node:fs');

const input = process.argv[2] || 'npm-audit.json';
let report;
try {
  report = JSON.parse(fs.readFileSync(input, 'utf8'));
} catch (error) {
  console.error(`Cannot read npm audit JSON at ${input}: ${error.message}`);
  process.exit(2);
}

const vulnerabilities = report.vulnerabilities || {};
const totals = report.metadata?.vulnerabilities || {};
const rows = Object.entries(vulnerabilities);

for (const [name, item] of rows) {
  const via = (item.via || []).map((entry) =>
    typeof entry === 'string'
      ? entry
      : `${entry.name}: ${entry.title} (${entry.range})`
  ).join('; ');
  console.log([
    item.severity.toUpperCase(),
    name,
    `direct=${item.isDirect}`,
    `range=${item.range}`,
    `fix=${JSON.stringify(item.fixAvailable)}`,
    `via=${via}`
  ].join(' | '));
}
console.log(`TOTAL ${JSON.stringify(totals)}`);

const summary = [
  '### Dependency security audit',
  '',
  `- Total: **${totals.total ?? rows.length}**`,
  `- Critical: **${totals.critical ?? 0}**`,
  `- High: **${totals.high ?? 0}**`,
  `- Moderate: **${totals.moderate ?? 0}**`,
  `- Low: **${totals.low ?? 0}**`,
  '',
  '| Package | Severity | Direct | Affected range | Fix available |',
  '|---|---|---:|---|---|',
  ...rows.map(([name, item]) =>
    `| ${name} | ${item.severity} | ${item.isDirect ? 'yes' : 'no'} | ${item.range} | ${item.fixAvailable ? JSON.stringify(item.fixAvailable) : 'no'} |`
  )
].join('\\n') + '\\n';

if (process.env.GITHUB_STEP_SUMMARY) {
  fs.appendFileSync(process.env.GITHUB_STEP_SUMMARY, summary);
} else {
  console.log(summary);
}
