// Font units of the self-hosted ascii-mono font (Noto Sans Mono subset).
const ADVANCE = 0.6; // every glyph is 600/1000 em wide
const BASELINE = 0.888; // baseline offset inside a line-height:1 row (ascent 1069, descent 293)
const FS = 100; // drawing size in SVG user units

interface AsciiArtProps {
  text: string;
  /** Largest on-screen font size in px; the art shrinks below this to fit its container. */
  maxFontSize?: number;
  className?: string;
}

/**
 * Figlet text drawn as SVG and scaled through the viewBox, so it always fits its
 * container. A <pre> with a small font-size overflows when the browser enforces a
 * minimum font size (the scaled SVG text is drawn at 100 units, above any minimum).
 */
export function AsciiArt({ text, maxFontSize = 11, className = '' }: AsciiArtProps) {
  const lines = text.split('\n');
  const cols = Math.max(...lines.map((l) => l.trimEnd().length));
  const width = cols * ADVANCE * FS;
  const height = lines.length * FS;

  return (
    <svg
      viewBox={`0 0 ${width} ${height}`}
      className={`ascii-art block w-full h-auto ${className}`}
      style={{ maxWidth: `${cols * ADVANCE * maxFontSize}px` }}
      fill="currentColor"
      aria-hidden="true"
    >
      {lines.map((line, i) => (
        <text key={i} x={0} y={i * FS + BASELINE * FS} style={{ fontSize: FS, whiteSpace: 'pre' }}>
          {line}
        </text>
      ))}
    </svg>
  );
}
