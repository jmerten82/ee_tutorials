// The three trigger modes: what the scope draws when events are rare.
export default () => {
  const ink = 'var(--cds-text-primary)', quiet = 'var(--cds-text-secondary)', tint = 'var(--cds-chart-reference-tint)', rule = 'var(--cds-chart-grid)';
  const x0 = 176, x1 = 736, ev = [262, 478, 662], sw = 34, sh = 24;
  const fill = [196, 328, 394, 544, 610];
  // a little screen: with the event in it, or with a flat line
  const screen = (x, y, hit) => <g key={`${x}-${y}`}>
    <rect x={x - sw / 2} y={y} width={sw} height={sh} fill='#ffffff' stroke={ink} strokeWidth={hit ? 1.6 : 1}/>
    <path d={hit ? `M${x - 13} ${y + 18}H${x - 3}V${y + 6}H${x + 5}V${y + 18}H${x + 13}` : `M${x - 13} ${y + 18}H${x + 13}`} fill='none' stroke={ink} strokeWidth={hit ? 1.6 : 1}/>
  </g>;
  const lanes = [[146, 'Auto', 'never waits long'], [226, 'Normal', 'waits for ever'], [306, 'Single', 'waits, then stops']];
  return <svg viewBox='0 0 760 404' role='img' aria-label='What Auto, Normal and Single mode draw when events are rare' fontSize='13'>
    <text x='24' y='30' fontSize='15' fontWeight='600' fill={ink}>Three trigger modes: what happens while nothing happens</text>
    <text x='24' y='50' fontSize='11.5' fill={quiet}>Time runs from left to right. Each small box is one picture the scope draws. Not to scale</text>
    <rect x='24' y='70' width='136' height='44' rx='4' fill={tint}/>
    <text x='32' y='88' fontWeight='600' fill={ink}>The signal</text>
    <text x='32' y='105' fontSize='11.5' fill={ink}>an event now and then</text>
    <path d={`M${x0} 108` + ev.map(x => `H${x - 4}V78H${x + 4}V108`).join('') + `H${x1}`} fill='none' stroke={ink} strokeWidth='2'/>
    {ev.map(x => [[116, 142], [200, 222], [280, 294]].map(([a, b]) => <line key={`${x}-${a}`} x1={x} x2={x} y1={a} y2={b} stroke={rule} strokeWidth='1' strokeDasharray='3 3'/>))}
    {lanes.map(([y, a, b]) => <g key={a}>
      <rect x='24' y={y - 10} width='136' height='44' rx='4' fill={tint}/>
      <text x='32' y={y + 8} fontWeight='600' fill={ink}>{a}</text>
      <text x='32' y={y + 25} fontSize='11.5' fill={ink}>{b}</text>
    </g>)}
    {ev.map(x => screen(x, 146, true))}
    {fill.map(x => screen(x, 146, false))}
    <text x={x0} y='192' fontSize='11.5' fill={ink}>No trigger for a short time: it draws anyway. Between events you see flat lines.</text>
    {ev.map(x => screen(x, 226, true))}
    <line x1={ev[0] + 22} x2={ev[1] - 22} y1='238' y2='238' stroke={ink} strokeWidth='1' strokeDasharray='6 4'/>
    <line x1={ev[1] + 22} x2={ev[2] - 22} y1='238' y2='238' stroke={ink} strokeWidth='1' strokeDasharray='6 4'/>
    <line x1={ev[2] + 22} x2={x1} y1='238' y2='238' stroke={ink} strokeWidth='1' strokeDasharray='6 4'/>
    <text x={x0} y='272' fontSize='11.5' fill={ink}>Draws only on a trigger and keeps that picture until the next. Before the first event: nothing.</text>
    {screen(ev[0], 306, true)}
    <line x1={ev[0] + 22} x2={x1} y1='318' y2='318' stroke={ink} strokeWidth='3'/>
    <text x={ev[0] + 34} y='310' fontSize='11.5' fontWeight='600' fill={ink}>stopped: later events are ignored</text>
    <text x={x0} y='352' fontSize='11.5' fill={ink}>Draws the first trigger and stops. Press Single again for the next one.</text>
    <text x='24' y='388' fontSize='11.5' fill={quiet}>Auto is for finding a signal. Normal is for events that come and go. Single is for one event you want to keep.</text>
  </svg>;
};
