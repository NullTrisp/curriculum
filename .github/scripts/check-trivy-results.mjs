import { appendFileSync, readFileSync } from 'node:fs';

const severities = ['CRITICAL', 'HIGH', 'MEDIUM', 'LOW', 'UNKNOWN'];
const blockingSeverities = new Set(['CRITICAL', 'HIGH']);
const [vulnerabilityReport, secretReport, baselineReport] = process.argv.slice(2);

function vulnerabilities(path) {
  const report = JSON.parse(readFileSync(path, 'utf8'));
  return (report.Results ?? []).flatMap(({ Target, Vulnerabilities }) =>
    (Vulnerabilities ?? []).map(finding => ({ ...finding, target: Target })));
}

function findingKey({ target, PkgName, InstalledVersion, VulnerabilityID, Severity }) {
  return JSON.stringify([target, PkgName, InstalledVersion, VulnerabilityID, Severity]);
}

function tableCell(value) {
  const text = String(value ?? '').trim().replace(/\s+/g, ' ') || '—';
  return text.replace(/[&<>\\|`*_[\]~]/g, character => `&#${character.charCodeAt(0)};`);
}

function writeSummary(findings, secrets, isPullRequest) {
  const counts = new Map(severities.map(severity => [severity, 0]));
  for (const { Severity } of findings) {
    const severity = counts.has(Severity) ? Severity : 'UNKNOWN';
    counts.set(severity, counts.get(severity) + 1);
  }
  const lines = [
    isPullRequest ? '## Trivy pull request findings' : '## Trivy vulnerabilities',
    '',
    isPullRequest
      ? 'New high or critical vulnerabilities relative to the pull request base.'
      : 'Download the full vulnerability report from the `trivy-vulnerabilities` artifact.',
    '',
    '| Severity | Findings |',
    '| --- | ---: |',
    ...Array.from(counts, ([severity, count]) => `| ${severity} | ${count} |`),
    `| **Total vulnerabilities** | **${findings.length}** |`,
    '',
    `Secrets detected: ${secrets.length}.`,
  ];
  const details = [
    ...secrets.map(({ target, rule, line }) => tableRow(['Secret', rule, '', '', '', `Line ${line || 'unknown'}`, target])),
    ...findings.map(({ Severity, VulnerabilityID, PkgName, InstalledVersion, FixedVersion, Title, target }) =>
      tableRow([Severity, VulnerabilityID, PkgName, InstalledVersion, FixedVersion, Title, target])),
  ];
  if (details.length) {
    lines.push('', '| Severity | Advisory or rule | Package | Installed | Fixed in | Issue or line | File |',
      '| --- | --- | --- | --- | --- | --- | --- |');

    // Reserve room for a truncation notice inside GitHub's 1 MiB step summary limit.
    const limit = 1024 * 1024 - 100;
    let bytes = Buffer.byteLength(lines.join('\n')) + 1;
    let shown = 0;
    for (const row of details) {
      bytes += Buffer.byteLength(row) + 1;
      if (bytes > limit) break;
      lines.push(row);
      shown++;
    }
    if (shown < details.length) lines.push('', `Showing ${shown} of ${details.length} findings.`);
  }
  appendFileSync(process.env.GITHUB_STEP_SUMMARY, `${lines.join('\n')}\n`);
}

function tableRow(cells) {
  return `| ${cells.map(tableCell).join(' | ')} |`;
}

function escapeCommand(value) {
  return String(value).replaceAll('%', '%25').replaceAll('\r', '%0D').replaceAll('\n', '%0A');
}

function annotate(title, message, file, line) {
  const properties = { title };
  if (file) properties.file = file;
  if (Number.isInteger(line) && line > 0) properties.line = line;
  const args = Object.entries(properties).map(([key, value]) =>
    `${key}=${escapeCommand(value).replaceAll(',', '%2C').replaceAll(':', '%3A')}`);
  console.log(`::error ${args.join(',')}::${escapeCommand(message)}`);
}

const isPullRequest = Boolean(baselineReport);
const baseline = isPullRequest ? new Set(vulnerabilities(baselineReport).map(findingKey)) : new Set();
const candidate = vulnerabilities(vulnerabilityReport);
const ordered = severities.flatMap(severity => candidate.filter(({ Severity }) =>
  (severities.includes(Severity) ? Severity : 'UNKNOWN') === severity));
const blocking = ordered.filter(finding => blockingSeverities.has(finding.Severity) && !baseline.has(findingKey(finding)));
const secrets = (JSON.parse(readFileSync(secretReport, 'utf8')).Results ?? [])
  .flatMap(({ Target, Secrets }) => (Secrets ?? []).map(({ RuleID, StartLine }) =>
    ({ target: Target, rule: RuleID, line: StartLine })));

writeSummary(isPullRequest ? blocking : ordered, secrets, isPullRequest);

const annotations = [
  ...secrets.map(({ target, rule, line }) => ({
    title: 'Trivy secret finding', message: `Detected secret rule: ${rule}.`, file: target, line,
  })),
  ...blocking.map(({ Severity, VulnerabilityID, PkgName, InstalledVersion, FixedVersion, Title, target }) => ({
    title: `Trivy ${Severity}: ${VulnerabilityID}`,
    message: `${PkgName} ${InstalledVersion}. Fixed in: ${FixedVersion || 'not listed'}.${Title ? ` ${Title}` : ''}`,
    file: target,
  })),
];
if (annotations.length) {
  const critical = blocking.filter(({ Severity }) => Severity === 'CRITICAL').length;
  annotate('Trivy scan blocked',
    `${critical} critical, ${blocking.length - critical} high, ${secrets.length} secrets. See the run summary for details.`);
  // GitHub Actions allows 10 error annotations per step, including the aggregate above.
  for (const { title, message, file, line } of annotations.slice(0, 9)) annotate(title, message, file, line);
  process.exitCode = 1;
}
