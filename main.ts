import { readFileSync as R, readdirSync as D, writeFileSync as W, mkdirSync as M } from 'fs';
// Sort rows by second field, numeric-aware: zero-padding each digit
// run to 99 digits (rows are at most 100 chars) makes plain string
// comparison order digit runs by value with leading zeros equal,
// while a digit run still sorts between '/' and ':'.
const e = process.env;
const i = e.MAKEFUN_INPUT_DIR || '/input';
const o = e.MAKEFUN_OUTPUT_DIR || '/output';
const f = D(i)[0];
const rows = R(i + '/' + f, 'utf8').split('\n');
rows.pop();
M(o, { recursive: true });
W(
  o + '/' + f.replace(/in$/, 'out'),
  rows
    .map((r) => [r.split('\t')[1].replace(/\d+/g, (d) => d.padStart(99, '0')), r])
    .sort((a, b) => (a[0] > b[0] ? 1 : a[0] < b[0] ? -1 : 0))
    .map((r) => r[1])
    .join('\n') + '\n',
);
