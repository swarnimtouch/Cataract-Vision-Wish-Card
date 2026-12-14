// "Blur to clear" background: soft out-of-focus light on the left sharpens
// into crisp rings and dots on the right, like vision clearing after cataract
// surgery. A faint iris sits on the clear side and soft waves run along the
// bottom. Purely decorative, behind content.

// size in px; blur in px (0 = crisp). left/top are % of the viewport.
const BOKEH = [
  // cloudy side
  { left: '-4%', top: '16%', s: 220, blur: 18, c: 'var(--teal)', o: 0.22 },
  { left: '9%', top: '58%', s: 170, blur: 18, c: 'var(--coral)', o: 0.22 },
  { left: '3%', top: '84%', s: 120, blur: 18, c: 'var(--sun)', o: 0.4 },
  { left: '20%', top: '4%', s: 110, blur: 14, c: 'var(--sun)', o: 0.35 },
  { left: '27%', top: '80%', s: 80, blur: 10, c: 'var(--teal)', o: 0.18 },
  // sharpening
  { left: '42%', top: '8%', s: 56, blur: 6, c: 'var(--coral)', o: 0.25 },
  { left: '50%', top: '90%', s: 44, blur: 4, c: 'var(--sun)', o: 0.5 },
  { left: '58%', top: '12%', s: 30, blur: 2, c: 'var(--teal)', o: 0.3 },
];

// clear side: crisp rings and dots
const CRISP = [
  { left: '68%', top: '6%', s: 26, ring: true, c: 'var(--coral)' },
  { left: '74%', top: '88%', s: 12, c: 'var(--sun)' },
  { left: '80%', top: '80%', s: 40, ring: true, c: 'var(--teal)' },
  { left: '86%', top: '9%', s: 9, c: 'var(--teal)' },
  { left: '93%', top: '20%', s: 18, ring: true, c: 'var(--sun)' },
  { left: '63%', top: '94%', s: 7, c: 'var(--coral)' },
  { left: '96%', top: '92%', s: 10, c: 'var(--coral)' },
];

// iris fibres: alternating long and short spokes around the pupil
const SPOKES = Array.from({ length: 48 }, (_, i) => {
  const a = (i / 48) * Math.PI * 2;
  const r2 = i % 2 ? 100 : 108;
  const p = (r) => `${(200 + Math.cos(a) * r).toFixed(1)} ${(200 + Math.sin(a) * r).toFixed(1)}`;
  return `M${p(62)}L${p(r2)}`;
}).join('');

export default function BgArt() {
  return (
    <div className="bg-art" aria-hidden="true">
      {BOKEH.map((b, i) => (
        <span
          key={`b${i}`}
          className="bg-bokeh"
          style={{
            left: b.left,
            top: b.top,
            width: b.s,
            height: b.s,
            background: b.c,
            opacity: b.o,
            filter: `blur(${b.blur}px)`,
            animationDelay: `${-i * 2.3}s`,
          }}
        />
      ))}
      {CRISP.map((d, i) => (
        <span
          key={`c${i}`}
          className={`bg-crisp${d.ring ? ' ring' : ''}`}
          style={{ left: d.left, top: d.top, width: d.s, height: d.s, color: d.c, animationDelay: `${-i * 1.7}s` }}
        />
      ))}

      <svg className="bg-iris" viewBox="0 0 400 400" fill="none">
        <defs>
          <radialGradient id="bg-iris-glow" cx=".5" cy=".5" r=".5">
            <stop offset=".25" stopColor="#1e8c86" stopOpacity=".16" />
            <stop offset=".7" stopColor="#1e8c86" stopOpacity=".05" />
            <stop offset="1" stopColor="#1e8c86" stopOpacity="0" />
          </radialGradient>
        </defs>
        <circle cx="200" cy="200" r="200" fill="url(#bg-iris-glow)" />
        <g stroke="#1e8c86" strokeOpacity=".28">
          <circle cx="200" cy="200" r="190" strokeDasharray="2 7" />
          <circle cx="200" cy="200" r="150" />
          <circle cx="200" cy="200" r="110" strokeOpacity=".2" />
          <circle cx="200" cy="200" r="58" stroke="#f26b5b" strokeOpacity=".35" strokeWidth="1.5" />
        </g>
        <path d={SPOKES} stroke="#1e8c86" strokeOpacity=".18" />
        <path d="M168 170a44 44 0 0 1 30-18" stroke="#f6c35c" strokeOpacity=".9" strokeWidth="4" strokeLinecap="round" />
      </svg>

      <svg className="bg-wave" viewBox="0 0 1440 220" preserveAspectRatio="none">
        <path d="M0 150C240 95 480 190 760 140S1200 70 1440 120V220H0z" fill="#f26b5b" fillOpacity=".06" />
        <path d="M0 185C300 140 560 215 860 175S1260 130 1440 165V220H0z" fill="#1e8c86" fillOpacity=".07" />
        <path
          d="M0 150C240 95 480 190 760 140S1200 70 1440 120"
          stroke="#1e8c86"
          strokeOpacity=".25"
          strokeDasharray="3 8"
          fill="none"
          vectorEffect="non-scaling-stroke"
        />
      </svg>
    </div>
  );
}
