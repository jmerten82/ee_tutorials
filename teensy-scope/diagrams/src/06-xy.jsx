// Two voltages against time, and the same two against each other (XY mode).
export default () => {
  const ink = 'var(--cds-text-primary)', quiet = 'var(--cds-text-secondary)', tint = 'var(--cds-chart-reference-tint)', rule = 'var(--cds-chart-grid)';
  const N = 120, tx0 = 70, tw = 250;
  const tr = (y, f) => { let d = ''; for (let i = 0; i <= N; i++) d += `${i ? 'L' : 'M'}${(tx0 + (tw * i) / N).toFixed(1)} ${(y - 34 * f((4 * Math.PI * i) / N)).toFixed(1)}`; return d; };
  const heart = (cx, cy, r) => { let d = ''; for (let i = 0; i <= N; i++) { const t = (2 * Math.PI * i) / N; const x = Math.pow(Math.sin(t), 3), y = (13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t) + 2.5) / 14.5; d += `${i ? 'L' : 'M'}${(cx + r * x).toFixed(1)} ${(cy - r * y).toFixed(1)}`; } return d + 'z'; };
  const liss = (cx, cy, r) => { let d = ''; for (let i = 0; i <= 240; i++) { const t = (2 * Math.PI * i) / 240; d += `${i ? 'L' : 'M'}${(cx + r * Math.sin(3 * t)).toFixed(1)} ${(cy - r * Math.sin(2 * t)).toFixed(1)}`; } return d; };
  const box = (x, label) => <g>
    <rect x={x} y='86' width='120' height='120' fill='#ffffff' stroke={rule} strokeWidth='1'/>
    <line x1={x + 60} x2={x + 60} y1='86' y2='206' stroke={rule} strokeWidth='0.8' strokeDasharray='3 3'/>
    <line x1={x} x2={x + 120} y1='146' y2='146' stroke={rule} strokeWidth='0.8' strokeDasharray='3 3'/>
    <text x={x + 60} y='226' textAnchor='middle' fontSize='11.5' fill={ink}>{label}</text>
  </g>;
  return <svg viewBox='0 0 760 300' role='img' aria-label='Two signals against time and against each other in XY mode' fontSize='13'>
    <text x='24' y='30' fontSize='15' fontWeight='600' fill={ink}>Drawing with two pins: from time traces to XY</text>
    <text x='24' y='50' fontSize='11.5' fill={quiet}>Left: X and Y against time, as usual. Right: the scope plots C2 (up) against C1 (across), and time disappears</text>
    <text x='24' y='112' fontWeight='600' fill={ink}>C1  X</text>
    <text x='24' y='202' fontWeight='600' fill={ink}>C2  Y</text>
    <line x1={tx0} x2={tx0 + tw} y1='108' y2='108' stroke={rule} strokeWidth='0.8' strokeDasharray='3 3'/>
    <line x1={tx0} x2={tx0 + tw} y1='198' y2='198' stroke={rule} strokeWidth='0.8' strokeDasharray='3 3'/>
    <path d={tr(108, Math.cos)} fill='none' stroke={ink} strokeWidth='2'/>
    <path d={tr(198, Math.sin)} fill='none' stroke={ink} strokeWidth='2'/>
    <text x={tx0} y='258' fontSize='11.5' fill={ink}>Y is a quarter of a cycle behind X:</text>
    <text x={tx0} y='274' fontSize='11.5' fill={ink}>together they go round in a circle</text>
    {box(350, 'c: circle')}
    {box(486, 'l: Lissajous 3:2')}
    {box(622, 'h: heart')}
    <circle cx='410' cy='146' r='46' fill='none' stroke={ink} strokeWidth='2'/>
    <path d={liss(546, 146, 46)} fill='none' stroke={ink} strokeWidth='2'/>
    <path d={heart(682, 146, 46)} fill='none' stroke={ink} strokeWidth='2'/>
    <text x='350' y='258' fontSize='11.5' fill={ink}>Each picture is 256 points, redrawn 78 times a second.</text>
    <text x='350' y='274' fontSize='11.5' fill={ink}>The RC filters turn the PWM steps into smooth lines.</text>
  </svg>;
};
