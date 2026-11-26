// What the FFT shows for a sine, a square, a sawtooth and a three-note chord. Linear bar heights for clarity.
export default () => {
  const ink = 'var(--cds-text-primary)', quiet = 'var(--cds-text-secondary)', tint = 'var(--cds-chart-reference-tint)', rule = 'var(--cds-chart-grid)';
  const base = 220, W = 164, u = 15; // u = px per 440 Hz... one harmonic step
  const odd = [1, 3, 5, 7, 9].map(n => [n, 1 / n]);
  const all = [1, 2, 3, 4, 5, 6, 7, 8, 9].map(n => [n, 1 / n]);
  const panels = [
    [24, 's: sine', 'one peak: 440 Hz', [[1, 1]]],
    [208, 'q: square', 'odd harmonics only', odd],
    [392, 'w: sawtooth', 'every harmonic', all],
    [576, 'c: mystery chord', 'three peaks, three notes', [[1.2, 0.6], [2.7, 0.6], [4.6, 0.6]]],
  ];
  return <svg viewBox='0 0 760 300' role='img' aria-label='Spectra of a sine, a square wave, a sawtooth and a chord' fontSize='13'>
    <text x='24' y='30' fontSize='15' fontWeight='600' fill={ink}>Sound you can see: what the FFT shows</text>
    <text x='24' y='50' fontSize='11.5' fill={quiet}>Each bar is one sine wave inside the sound: frequency across, strength up. The scope's dB scale squeezes the heights together</text>
    {panels.map(([x, name, note, bars]) => <g key={name}>
      <rect x={x} y='70' width={W} height='150' fill='#ffffff' stroke={rule} strokeWidth='1'/>
      <line x1={x} x2={x + W} y1={base} y2={base} stroke={ink} strokeWidth='1.2'/>
      {bars.map(([n, a], i) => <rect key={'b' + i} x={x + 8 + n * u} y={base - a * 130} width='7' height={a * 130} fill={ink}/>)}
      <text x={x} y='242' fontWeight='600' fill={ink}>{name}</text>
      <text x={x} y='260' fontSize='11.5' fill={ink}>{note}</text>
    </g>)}
    <text x='24' y='286' fontSize='11.5' fill={quiet}>Square: harmonics 3, 5, 7 at 1/3, 1/5, 1/7 of the fundamental. Sawtooth: harmonics 2, 3, 4 at 1/2, 1/3, 1/4.</text>
  </svg>;
};
