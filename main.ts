// Entry program: writes the judged Node program (main.mjs, kept beside
// this file) to /output/entry.txt for the pairwise house judge.
import { mkdirSync, writeFileSync } from 'node:fs';

const program = `// CSV dedupe: header once, first occurrence of each row kept.
// Rows compare as whole lines: no CSV parsing.
import { readdirSync, readFileSync, writeFileSync } from 'node:fs';

const name = readdirSync('/input').find((f) => f.endsWith('.in'));
const text = readFileSync('/input/' + name, 'utf8');
const lines = text ? text.split('\\n') : []; // one pass; empty stays empty
if (lines.at(-1) === '') lines.pop(); // ignore one trailing empty line
const bare = (s) => (s.endsWith('\\r') ? s.slice(0, -1) : s); // CRLF to LF
const seen = new Set();
const out = lines.length ? [bare(lines[0])] : []; // header once, not in seen
for (let i = 1; i < lines.length; i++) {
  const row = bare(lines[i]);
  const before = seen.size;
  seen.add(row); // one Set lookup: size grows only for a new row
  if (seen.size > before) out.push(row); // keep first occurrence, in order
}
writeFileSync('/output/' + name.slice(0, -3) + '.out',
  out.length ? out.join('\\n') + '\\n' : '');
`;

const outDir = process.env.MAKEFUN_OUTPUT_DIR || '/output';
if (program.length < 1 || program.length > 1000) {
  throw new Error('entry text must be 1-1000 chars, got ' + program.length);
}
mkdirSync(outDir, { recursive: true });
writeFileSync(outDir + '/entry.txt', program);
