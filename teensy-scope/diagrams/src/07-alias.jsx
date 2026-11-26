// Aliasing in the Teensy's own sampling: a signal at 0.9 x the sample rate looks like 0.1 x.
export default () => {
  const ink = 'var(--cds-text-primary)', quiet = 'var(--cds-text-secondary)', tint = 'var(--cds-chart-reference-tint)', rule = 'var(--cds-chart-grid)';
  const x0 = 40, w = 680, y0 = 150, a = 50, S = 20;
  let fast = '', slow = '';
  for (let i = 0; i <= 680; i++) {
    const t = (S * i) / 680; // time in sample periods
    fast += `${i ? 'L' : 'M'}${x0 + i} ${(y0 - a * Math.sin(2 * Math.PI * 0.9 * t)).toFixed(1)}`;
    slow += `${i ? 'L' : 'M'}${x0 + i} ${(y0 + a * Math.sin(2 * Math.PI * 0.1 * t)).toFixed(1)}`;
  }
  const dots = [];
  for (let k = 0; k <= S; k++) dots.push([x0 + (w * k) / S, y0 - a * Math.sin(2 * Math.PI * 0.9 * k)]);
  return <svg viewBox='0 0 760 290' role='img' aria-label='A 9 kHz sine sampled at 10 kSa/s looks like 1 kHz' fontSize='13'>
    <text x='24' y='30' fontSize='15' fontWeight='600' fill={ink}>Too few samples: the Teensy sees a signal that is not there</text>
    <text x='24' y='50' fontSize='11.5' fill={quiet}>Thin line: a 9 kHz sine, as the scope shows it. Dots: the Teensy's samples, 10,000 a second. Thick dashes: what the dots suggest</text>
    <line x1={x0} x2={x0 + w} y1={y0} y2={y0} stroke={rule} strokeWidth='0.8' strokeDasharray='3 3'/>
    <path d={fast} fill='none' stroke={ink} strokeWidth='1'/>
    <path d={slow} fill='none' stroke={ink} strokeWidth='2.4' strokeDasharray='9 5'/>
    {dots.map(([x, y], i) => <circle key={'d' + i} cx={x.toFixed(1)} cy={y.toFixed(1)} r='4.5' fill={ink}/>)}
    <text x='24' y='240' fontSize='11.5' fill={ink}>Nine cycles pass for every ten samples, so each sample lands a little earlier in the cycle than the last.</text>
    <text x='24' y='258' fontSize='11.5' fill={ink}>The dots trace a slow sine at 10 kHz − 9 kHz = 1 kHz: an alias. Below 5 kHz (half the sample rate) this cannot happen.</text>
  </svg>;
};
