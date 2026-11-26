// Hide and seek: the three things the Teensy hides in a pulse train, and the trigger that finds each.
export default () => {
  const ink = 'var(--cds-text-primary)', quiet = 'var(--cds-text-secondary)', tint = 'var(--cds-chart-reference-tint)', rule = 'var(--cds-chart-grid)';
  const x0 = 236, x1 = 736, H = 44, step = 82;
  const train = (y, odd) => {
    let d = `M${x0} ${y + H}`;
    for (let i = 0; i < 6; i++) {
      const x = x0 + 18 + i * step;
      if (i === 3 && odd === 'missing') continue;
      const w = i === 3 && odd === 'short' ? 3 : 20, top = i === 3 && odd === 'runt' ? y + H / 2 : y;
      d += `H${x}V${top}H${x + w}V${y + H}`;
    }
    return d + `H${x1}`;
  };
  const xo = x0 + 18 + 3 * step;
  const lanes = [
    [90, 'short', 'Round 1: a short pulse', 'Pulse trigger: positive,', 'narrower than the rest'],
    [196, 'missing', 'Round 2: a missing pulse', 'Interval trigger: rising edges', 'further apart than the rest'],
    [302, 'runt', 'Round 3: a half-height pulse', 'Runt trigger: crosses the lower', 'level but not the upper'],
  ];
  return <svg viewBox='0 0 760 420' role='img' aria-label='Three things hidden in a pulse train and the trigger that finds each' fontSize='13'>
    <text x='24' y='30' fontSize='15' fontWeight='600' fill={ink}>Hide and seek: describe the odd one out, and trigger on that</text>
    <text x='24' y='50' fontSize='11.5' fill={quiet}>The MIX node: 10 µs pulses every 100 µs. One pulse in thousands is different. Not to scale</text>
    {lanes.map(([y, odd, a, b, c]) => <g key={odd}>
      <rect x='24' y={y - 6} width='196' height={H + 30} rx='4' fill={tint}/>
      <text x='32' y={y + 12} fontSize='12' fontWeight='600' fill={ink}>{a}</text>
      <text x='32' y={y + 34} fontSize='11.5' fill={ink}>{b}</text>
      <text x='32' y={y + 50} fontSize='11.5' fill={ink}>{c}</text>
      <line x1={x0} x2={x1} y1={y + H} y2={y + H} stroke={rule} strokeWidth='0.8' strokeDasharray='3 3'/>
      <path d={train(y, odd)} fill='none' stroke={ink} strokeWidth='2'/>
    </g>)}
    <text x={xo + 10} y='84' fontSize='11.5' fontWeight='600' fill={ink}>0.2 to 2 µs</text>
    <text x={xo + 10} y='222' textAnchor='middle' fontSize='11.5' fontWeight='600' fill={ink}>nothing</text>
    <line x1={x0} x2={x1} y1='313' y2='313' stroke={ink} strokeWidth='1' strokeDasharray='6 4'/>
    <line x1={x0} x2={x1} y1='335' y2='335' stroke={ink} strokeWidth='1' strokeDasharray='6 4'/>
    <text x={x1} y='296' textAnchor='end' fontSize='11.5' fill={ink}>upper level, about 2.5 V</text>
    <text x={x1} y='364' textAnchor='end' fontSize='11.5' fill={ink}>lower level, about 0.8 V</text>
    <text x={xo + 10} y='364' textAnchor='middle' fontSize='11.5' fontWeight='600' fill={ink}>1.65 V</text>
    <text x='24' y='404' fontSize='11.5' fill={quiet}>The half-height pulse appears when only one of the two pins behind the 1 kΩ resistors switches.</text>
  </svg>;
};
