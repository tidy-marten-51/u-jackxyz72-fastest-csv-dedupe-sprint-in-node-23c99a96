// CSV dedupe: header once, first occurrence of each row kept.
// Rows compare as whole lines: no CSV parsing.
import { readdirSync, readFileSync, writeFileSync } from 'node:fs';

const name = readdirSync('/input').find((f) => f.endsWith('.in'));
const text = readFileSync('/input/' + name, 'utf8');
const lines = text ? text.split('\n') : []; // one pass; empty stays empty
if (lines.at(-1) === '') lines.pop(); // ignore one trailing empty line
const bare = (s) => (s.endsWith('\r') ? s.slice(0, -1) : s); // CRLF to LF
const seen = new Set();
const out = lines.length ? [bare(lines[0])] : []; // header once, not in seen
for (let i = 1; i < lines.length; i++) {
  const row = bare(lines[i]);
  const before = seen.size;
  seen.add(row); // one Set lookup: size grows only for a new row
  if (seen.size > before) out.push(row); // keep first occurrence, in order
}
writeFileSync('/output/' + name.slice(0, -3) + '.out',
  out.length ? out.join('\n') + '\n' : '');
