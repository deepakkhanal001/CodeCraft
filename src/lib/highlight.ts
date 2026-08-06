const ESCAPE_MAP: Record<string, string> = {
  "&": "&amp;",
  "<": "&lt;",
  ">": "&gt;",
  '"': "&quot;",
  "'": "&#39;",
};

function escapeHtml(input: string): string {
  return input.replace(/[&<>"']/g, (c) => ESCAPE_MAP[c]);
}

type Token = [className: string, text: string];
type TokenMapper = (groups: string[]) => Token[] | null;

function highlightSegments(code: string, re: RegExp, map: TokenMapper): string {
  const out: string[] = [];
  let lastIndex = 0;
  let match: RegExpExecArray | null;

  re.lastIndex = 0;

  while ((match = re.exec(code)) !== null) {
    if (match.index > lastIndex) {
      out.push(escapeHtml(code.slice(lastIndex, match.index)));
    }
    const tokens = map(match.slice(1));
    if (tokens) {
      for (const [cls, text] of tokens) {
        out.push(`<span class="${cls}">${escapeHtml(text)}</span>`);
      }
    } else {
      out.push(escapeHtml(match[0]));
    }
    lastIndex = match.index + match[0].length;
    if (match[0].length === 0) {
      re.lastIndex += 1;
    }
  }

  if (lastIndex < code.length) {
    out.push(escapeHtml(code.slice(lastIndex)));
  }

  return out.join("");
}

const CSS_TOKEN_RE =
  /(\/\*[\s\S]*?\*\/)|(@[\w-]+)|("(?:[^"\\\n]|\\.)*"|'(?:[^'\\\n]|\\.)*')|(#[0-9a-fA-F]{3,8}\b)|(-?\d*\.?\d+(?:px|rem|em|%|vh|vw|vmin|vmax|s|ms|deg|fr|ch|ex)?\b)|([\w-]+(?=\s*:))/g;

export function highlightCss(code: string): string {
  return highlightSegments(code, CSS_TOKEN_RE, (g) => {
    if (g[0]) return [["tok-comment", g[0]]];
    if (g[1]) return [["tok-at", g[1]]];
    if (g[2]) return [["tok-string", g[2]]];
    if (g[3]) return [["tok-hex", g[3]]];
    if (g[4]) return [["tok-number", g[4]]];
    if (g[5]) return [["tok-property", g[5]]];
    return null;
  });
}

const HTML_TOKEN_RE =
  /(<!--[\s\S]*?-->)|(<\/?)([a-zA-Z][\w-]*)|([\w-]+)(=)("(?:[^"\\\n]|\\.)*"|'(?:[^'\\\n]|\\.)*')|(>)/g;

export function highlightHtml(code: string): string {
  return highlightSegments(code, HTML_TOKEN_RE, (g) => {
    if (g[0]) return [["tok-comment", g[0]]];
    if (g[1] || g[2]) {
      const tokens: Token[] = [];
      if (g[1]) tokens.push(["tok-punct", g[1]]);
      if (g[2]) tokens.push(["tok-tag", g[2]]);
      return tokens;
    }
    if (g[3] || g[4] || g[5]) {
      const tokens: Token[] = [];
      if (g[3]) tokens.push(["tok-attr", g[3]]);
      if (g[4]) tokens.push(["tok-punct", g[4]]);
      if (g[5]) tokens.push(["tok-string", g[5]]);
      return tokens;
    }
    if (g[6]) return [["tok-punct", g[6]]];
    return null;
  });
}
