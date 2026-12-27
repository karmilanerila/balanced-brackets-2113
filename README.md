# Balanced Brackets Checker

Reads UTF-8 lines from stdin and writes one lowercase `true`/`false`
verdict per line to stdout. Only `()[]{}` count; all other characters
are ignored. Brackets must close in reverse order on the same line;
an empty line is balanced.

Run: `bun main.ts < input.txt`
