// Four triggers that describe a fault, and the moment each one fires.
export default () => {
  const ink = 'var(--cds-text-primary)', quiet = 'var(--cds-text-secondary)', tint = 'var(--cds-chart-reference-tint)', rule = 'var(--cds-chart-grid)';
  const x0 = 236, x1 = 736, H = 40, step = 82, xo = x0 + 18 + 3 * step;
  const train = (y, odd) => {
    let d = `M${x0} ${y + H}`;
    for (let i = 0; i < 6; i++) {
      const x = x0 + 18 + i * step;
      if (i === 3 && odd === 'missing') continue;
      const w = i === 3 && odd === 'short' ? 4 : 20, top = i === 3 && odd === 'runt' ? y + H / 2 : y;
      d += `H${x}V${top}H${x + w}V${y + H}`;
    }
    return d + `H${x1}`;
  };
  // [y, fault, name, line 1, line 2, x of the trigger point, label]
  const lanes = [
    [92, 'short', 'Pulse', 'a pulse narrower (or wider)', 'than a time limit', xo + 4, 'fires at the end of the pulse'],
    [192, 'missing', 'Interval', 'two rising edges further apart', '(or closer) than a time limit', xo + step, 'fires at the late edge'],
    [292, 'missing', 'Dropout', 'no edge for longer', 'than a time limit', xo + 41, 'fires when the time runs out'],
    [392, 'runt', 'Runt', 'a pulse that crosses the lower', 'level but not the upper', xo + 20, 'fires when the pulse gives up'],
  ];
  return <svg viewBox='0 0 760 508' role='img' aria-label='Pulse, Interval, Dropout and Runt triggers on a pulse train, with the moment each fires' fontSize='13'>
    <text x='24' y='30' fontSize='15' fontWeight='600' fill={ink}>Four triggers that describe a fault, and when each one fires</text>
    <text x='24' y='50' fontSize='11.5' fill={quiet}>Stations 6, 7 and 8 on MIX: 10 µs pulses every 100 µs; one in ten thousand is odd. The triangle is the trigger point. Not to scale</text>
    {lanes.map(([y, odd, name, a, b, xt, label]) => <g key={name}>
      <rect x='24' y={y - 8} width='196' height={H + 34} rx='4' fill={tint}/>
      <text x='32' y={y + 10} fontWeight='600' fill={ink}>{name}</text>
      <text x='32' y={y + 32} fontSize='11.5' fill={ink}>{a}</text>
      <text x='32' y={y + 48} fontSize='11.5' fill={ink}>{b}</text>
      <line x1={x0} x2={x1} y1={y + H} y2={y + H} stroke={rule} strokeWidth='0.8' strokeDasharray='3 3'/>
      <path d={train(y, odd)} fill='none' stroke={ink} strokeWidth='2'/>
      <path d={`M${xt} ${y + H + 6}l-6 11h12z`} fill={ink}/>
      <text x={xt + 12} y={y + H + 20} fontSize='11.5' fontWeight='600' fill={ink}>{label}</text>
    </g>)}
    <path d={`M${xo - step} 284H${xo + 41}V${292 + H + 4}`} fill='none' stroke={ink} strokeWidth='1.2' strokeDasharray='2 3'/>
    <text x={xo - step + 30} y='279' fontSize='11.5' fill={ink}>time limit, from the last edge</text>
    <line x1={x0} x2={x1} y1='402' y2='402' stroke={ink} strokeWidth='1' strokeDasharray='6 4'/>
    <line x1={x0} x2={x1} y1='423' y2='423' stroke={ink} strokeWidth='1' strokeDasharray='6 4'/>
    <text x={x1} y='386' textAnchor='end' fontSize='11.5' fill={ink}>upper level, about 2.5 V</text>
    <text x={x0 + 4} y='450' fontSize='11.5' fill={ink}>lower level, about 0.8 V</text>
    <text x='24' y='492' fontSize='11.5' fill={quiet}>Interval and Dropout find the same missing pulse, but put the trigger point at different moments.</text>
  </svg>;
};
