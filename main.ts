// Balanced brackets checker: one true/false verdict per input line.
// Only () [] {} count; every other byte is ignored. Brackets must close
// in reverse order on the same line; an empty line is balanced.
import { readFileSync } from "node:fs";

const data: Buffer = readFileSync(0);
const out: string[] = [];
// Stack of expected closing byte codes for currently open brackets.
let stack = new Uint8Array(1024);
let depth = 0;
let ok = true;
let lineHasBytes = false;

for (let i = 0; i < data.length; i++) {
  const c = data[i];
  if (c === 10) { // '\n' ends a line
    out.push(ok && depth === 0 ? "true" : "false");
    depth = 0;
    ok = true;
    lineHasBytes = false;
    continue;
  }
  lineHasBytes = true;
  if (!ok) continue; // verdict already false; still need to find line end
  if (c === 40) { // (
    if (depth === stack.length) { const s = new Uint8Array(depth * 2); s.set(stack); stack = s; }
    stack[depth++] = 41;
  } else if (c === 91) { // [
    if (depth === stack.length) { const s = new Uint8Array(depth * 2); s.set(stack); stack = s; }
    stack[depth++] = 93;
  } else if (c === 123) { // {
    if (depth === stack.length) { const s = new Uint8Array(depth * 2); s.set(stack); stack = s; }
    stack[depth++] = 125;
  } else if (c === 41 || c === 93 || c === 125) {
    if (depth === 0 || stack[--depth] !== c) ok = false;
  }
  // all other bytes ignored
}
if (lineHasBytes) out.push(ok && depth === 0 ? "true" : "false");
if (out.length) process.stdout.write(out.join("\n") + "\n");

// One verdict per input line: only ()[]{} count, every other byte is ignored,
// closers must match in reverse order within the same line, and an empty line
// is balanced. The stack resets at each newline.
