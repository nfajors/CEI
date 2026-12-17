#!/usr/bin/env node
/* Second opinion on the weekly link check. lychee speaks HTTP/2 whenever a server
   offers it, and some servers (columbiaredi.com, comochamber.com, masschallenge.org,
   futurefounders.com) answer with "HTTP/2 protocol error" although the page loads
   fine in a browser. Every link lychee could not load is tried again here with curl,
   over HTTP/1.1, the way a browser would ask for it. Only links that fail both times
   go in the report, so the "Broken links" issue lists pages that are really broken.

   Usage: node scripts/recheck-links.mjs lychee.json lychee-report.md
   Writes the Markdown report, and failed=true|false to $GITHUB_OUTPUT when set.
   Links that fail with a 4xx are written as "[404] <url>" so the pull-request check
   can tell a missing page from a site having a bad minute. */
import fs from 'node:fs';
import { execFileSync } from 'node:child_process';

const [input = 'lychee.json', output = 'lychee-report.md'] = process.argv.slice(2);
const stats = JSON.parse(fs.readFileSync(input, 'utf8'));
// Same rule as lychee's --accept: 2xx, plus 403 and 429 (sites that block robots or rate-limit).
const ok = code => (code >= 200 && code < 400) || code === 403 || code === 429;

function curl(url) {
  for (let attempt = 1; attempt <= 3; attempt++) {
    try {
      const out = execFileSync('curl', [
        '--http1.1', '--location', '--silent', '--show-error', '--output', '/dev/null',
        '--max-time', '30',
        '--header', 'Accept: text/html,application/xhtml+xml,*/*;q=0.8',
        '--write-out', '%{http_code}', url,
      ], { encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'] });
      const code = Number(out.trim());
      if (ok(code) || (code >= 400 && code < 500)) return { code };
    } catch (err) {
      if (attempt === 3) return { code: 0, error: (err.stderr || err.message).toString().trim().split('\n').pop() };
    }
    if (attempt < 3) execFileSync('sleep', [String(attempt * 5)]);
  }
  return { code: 0, error: 'no answer after three tries' };
}

const failures = [];  // { file, line, url, label }
const rescued = [];   // { url, was }
const seen = new Map();
for (const map of [stats.error_map || {}, stats.timeout_map || {}]) {
  for (const [file, entries] of Object.entries(map)) {
    for (const e of entries) {
      const lycheeCode = e.status?.code;
      const lycheeText = e.status?.text || 'Error';
      if (!seen.has(e.url)) seen.set(e.url, curl(e.url));
      const again = seen.get(e.url);
      if (ok(again.code)) {
        const r = rescued.find(r => r.url === e.url);
        if (!r) rescued.push({ url: e.url, was: lycheeText });
        else if (r.was.includes('(cached)')) r.was = lycheeText;  // keep the first real reason
        continue;
      }
      const code = again.code || lycheeCode;
      const label = code ? `[${code}]` : '[ERROR]';
      const why = again.code ? `HTTP ${again.code} on re-check` : `${lycheeText}; re-check: ${again.error}`;
      failures.push({ file, line: e.span?.line, url: e.url, label, why });
    }
  }
}

const lines = [];
if (failures.length) {
  const unique = new Set(failures.map(f => f.url)).size;
  lines.push(`${unique} link${unique === 1 ? '' : 's'} failed this week's check, both in lychee and again over HTTP/1.1 with curl.`, '');
  lines.push('Fix or replace each one in the file named, then close this issue (or let next Monday\'s run close it).', '');
  const byFile = Object.groupBy(failures, f => f.file);
  for (const [file, list] of Object.entries(byFile)) {
    lines.push(`### Errors in ${file}`, '');
    for (const f of list) lines.push(`* ${f.label} <${f.url}>${f.line ? ` (line ${f.line})` : ''} | ${f.why}`);
    lines.push('');
  }
} else {
  lines.push('Every link passed.', '');
}
if (rescued.length) {
  lines.push('<details><summary>' + `${rescued.length} link${rescued.length === 1 ? '' : 's'} failed in lychee but loaded on re-check (not broken)` + '</summary>', '');
  for (const r of rescued) lines.push(`* <${r.url}>: ${r.was.replace(/ \(error sending request.*$/, '')}`);
  lines.push('', '</details>', '');
}
lines.push(`Checked ${stats.total} links (${stats.unique ?? stats.total} unique); ${stats.excludes ?? 0} excluded.`);
fs.writeFileSync(output, lines.join('\n') + '\n');
console.log(lines.join('\n'));
if (process.env.GITHUB_OUTPUT) fs.appendFileSync(process.env.GITHUB_OUTPUT, `failed=${failures.length > 0}\n`);
