// What a 70 MHz scope makes of a square wave: sums of odd harmonics with a smooth roll-off around 70 MHz.
export default () => {
  const ink = 'var(--cds-text-primary)', quiet = 'var(--cds-text-secondary)', tint = 'var(--cds-chart-reference-tint)', rule = 'var(--cds-chart-grid)';
  const W = 216, top = 84, tall = 130;
  const wave = (x0, mhz) => {
    let d = '';
    for (let i = 0; i <= 216; i++) {
      const t = (2 * i) / 216; // two cycles
      let v = 0;
      for (let n = 1; n * mhz < 400; n += 2) v += (Math.sin(2 * Math.PI * n * t) / n) * Math.exp(-0.35 * Math.pow((n * mhz) / 70, 2));
      v *= 4 / Math.PI;
      d += `${i ? 'L' : 'M'}${x0 + i} ${(top + tall / 2 - v * 44).toFixed(1)}`;
    }
    return d;
  };
  const panels = [
    [24, 1, '1 MHz', 'Dozens of harmonics fit below', '70 MHz: a clean square'],
    [272, 10, '10 MHz', 'Only the 3rd and 5th fit:', 'the corners go round'],
    [520, 37.5, '37.5 MHz', 'The 3rd harmonic is 112.5 MHz:', 'gone. A sine is left'],
  ];
  return <svg viewBox='0 0 760 300' role='img' aria-label='A square wave on a 70 MHz scope at 1, 10 and 37.5 MHz' fontSize='13'>
    <text x='24' y='30' fontSize='15' fontWeight='600' fill={ink}>The speed trap: where the detective gets short-sighted</text>
    <text x='24' y='50' fontSize='11.5' fill={quiet}>The same 3.3 V square wave from pin 6, as a 70 MHz scope draws it. Two cycles each; a sketch of the idea, not a measurement</text>
    {panels.map(([x, mhz, name, l1, l2]) => <g key={name}>
      <rect x={x} y={top - 14} width={W} height={tall + 28} fill='#ffffff' stroke={rule} strokeWidth='1'/>
      <line x1={x} x2={x + W} y1={top + tall / 2} y2={top + tall / 2} stroke={rule} strokeWidth='0.8' strokeDasharray='3 3'/>
      <path d={wave(x, mhz)} fill='none' stroke={ink} strokeWidth='2'/>
      <text x={x} y={top + tall + 38} fontWeight='600' fill={ink}>{name}</text>
      <text x={x} y={top + tall + 56} fontSize='11.5' fill={ink}>{l1}</text>
      <text x={x} y={top + tall + 72} fontSize='11.5' fill={ink}>{l2}</text>
    </g>)}
  </svg>;
};
