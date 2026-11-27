// Holdoff: a burst has many edges; holdoff makes the scope deaf until the burst is over.
export default () => {
  const ink = 'var(--cds-text-primary)', quiet = 'var(--cds-text-secondary)', tint = 'var(--cds-chart-reference-tint)', rule = 'var(--cds-chart-grid)';
  const x0 = 176, x1 = 736, starts = [196, 386, 576], H = 40, hold = 136;
  const burst = (y) => {
    let d = `M${x0} ${y + H}`;
    starts.forEach(s => { for (let i = 0; i < 5; i++) d += `H${s + i * 22}V${y}H${s + i * 22 + 5 + i * 3}V${y + H}`; });
    return d + `H${x1}`;
  };
  const mark = (x, y) => <path key={`${x}-${y}`} d={`M${x} ${y}l-5 10h10z`} fill={ink}/>;
  return <svg viewBox='0 0 760 356' role='img' aria-label='A burst signal triggered without and with holdoff' fontSize='13'>
    <text x='24' y='30' fontSize='15' fontWeight='600' fill={ink}>Holdoff: one picture per burst</text>
    <text x='24' y='50' fontSize='11.5' fill={quiet}>Station 4: five pulses, each wider than the last, every 5 ms. Triangles mark edges that can start a picture. Not to scale</text>
    <rect x='24' y='78' width='136' height='60' rx='4' fill={tint}/>
    <text x='32' y='97' fontWeight='600' fill={ink}>Edge trigger</text>
    <text x='32' y='114' fontSize='11.5' fill={ink}>no holdoff: every</text>
    <text x='32' y='130' fontSize='11.5' fill={ink}>rising edge counts</text>
    <path d={burst(84)} fill='none' stroke={ink} strokeWidth='2'/>
    {starts.map(s => [0, 1, 2, 3, 4].map(i => mark(s + i * 22, 130)))}
    <text x={x0} y='164' fontSize='11.5' fill={ink}>The picture starts at any of the five pulses: it jumps, or shows several pulses on top of each other.</text>
    <rect x='24' y='198' width='136' height='60' rx='4' fill={tint}/>
    <text x='32' y='217' fontWeight='600' fill={ink}>Edge trigger</text>
    <text x='32' y='234' fontSize='11.5' fill={ink}>holdoff 2 ms: deaf</text>
    <text x='32' y='250' fontSize='11.5' fill={ink}>for the grey time</text>
    {starts.map(s => <rect key={s} x={s} y='196' width={hold} height='68' fill={tint}/>)}
    <path d={burst(204)} fill='none' stroke={ink} strokeWidth='2'/>
    {starts.map(s => mark(s, 250))}
    {starts.map(s => <text key={s} x={s + hold - 6} y='260' textAnchor='end' fontSize='11.5' fill={ink}>holdoff</text>)}
    <text x={x0} y='288' fontSize='11.5' fill={ink}>After a trigger the scope ignores edges for the holdoff time.</text>
    <text x={x0} y='305' fontSize='11.5' fill={ink}>The next edge it can see is the first of the next burst.</text>
    <text x='24' y='338' fontSize='11.5' fill={quiet}>Rule: holdoff longer than the burst (0.5 ms here), shorter than the time from one burst to the next (5 ms).</text>
  </svg>;
};
