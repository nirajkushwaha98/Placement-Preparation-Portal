// A tiny Python tokenizer for the Learn page code blocks. No dependency.
// Returns lines of { text, type } where type is one of:
// keyword, builtin, string, comment, number, plain. Joining all text gives back the source.

const KEYWORDS = new Set([
  'def', 'class', 'return', 'if', 'elif', 'else', 'for', 'while', 'in', 'not', 'and', 'or',
  'is', 'None', 'True', 'False', 'import', 'from', 'break', 'continue', 'pass', 'as', 'with', 'lambda',
]);
const BUILTINS = new Set(['print', 'len', 'range', 'max', 'min', 'set', 'dict', 'list', 'deque']);

const TOKEN = /(#.*$)|("(?:[^"\\\n]|\\.)*"|'(?:[^'\\\n]|\\.)*')|(\b\d+(?:\.\d+)?\b)|(\b[A-Za-z_]\w*\b)/g;

export const highlightPython = (source) =>
  source.split('\n').map((line) => {
    const tokens = [];
    let last = 0;
    TOKEN.lastIndex = 0;
    let m = TOKEN.exec(line);
    while (m) {
      if (m.index > last) tokens.push({ text: line.slice(last, m.index), type: 'plain' });
      let type = 'plain';
      if (m[1] !== undefined) type = 'comment';
      else if (m[2] !== undefined) type = 'string';
      else if (m[3] !== undefined) type = 'number';
      else if (KEYWORDS.has(m[4])) type = 'keyword';
      else if (BUILTINS.has(m[4])) type = 'builtin';
      tokens.push({ text: m[0], type });
      last = m.index + m[0].length;
      m = TOKEN.exec(line);
    }
    if (last < line.length) tokens.push({ text: line.slice(last), type: 'plain' });
    return tokens;
  });
