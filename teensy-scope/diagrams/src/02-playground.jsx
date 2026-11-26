// The playground wiring: one breadboard build for every game. Drawn as a wiring list, not a board layout.
export default () => {
  const ink = 'var(--cds-text-primary)', quiet = 'var(--cds-text-secondary)', tint = 'var(--cds-chart-reference-tint)', rule = 'var(--cds-chart-grid)';
  // [pin label, series part, shunt part, test point, used in]
  const rows = [
    ['pin 1', null, null, 'UART', 'TX1: secret messages (6, 8)'],
    ['pin 2', '10 kΩ', '4.7 nF to GND', 'X', 'drawing, sine (4, 5, 8)'],
    ['pin 3', '10 kΩ', '4.7 nF to GND', 'Y', 'drawing (4)'],
    ['pin 4', null, 'button to GND', 'BTN', 'reaction duel (2)'],
    ['pin 5', null, '470 Ω and LED to GND', 'LAMP', 'heartbeat, duel (0, 2)'],
    ['pin 6', null, null, 'FAST', 'speed trap, echo (0, 1, 2, 8)'],
    ['pin 8', '1 kΩ', null, null, null],
    ['pin 9', '1 kΩ', null, 'MIX', 'hide and seek (3, 8)'],
    ['pin 10', null, null, 'CS', 'SPI chip select (6)'],
    ['pin 11', null, null, 'MOSI', 'SPI data (6)'],
    ['pin 12', '2.2 kΩ', '4.7 nF to GND', 'SND', 'MQS sound (7)'],
    ['pin 13', null, null, 'SCK', 'SPI clock (6)'],
    ['GND', null, null, 'GND', 'every ground clip, and nothing else'],
  ];
  let y = 84;
  const ys = rows.map(r => { const at = y; y += r[2] ? 46 : 30; return at; });
  const xA0 = ys[1] + 23;
  return <svg viewBox='0 0 760 588' role='img' aria-label='The playground wiring and its test points' fontSize='13'>
    <text x='24' y='30' fontSize='15' fontWeight='600' fill={ink}>The playground: build it once, play every game</text>
    <text x='24' y='50' fontSize='11.5' fill={quiet}>A wiring list, not a board layout. Each black dot is a jumper-wire test point for a probe; numbers in brackets are lessons</text>
    {rows.map(([pin, series, shunt, tp, use], i) => <g key={pin}>
      <rect x='24' y={ys[i] - 11} width='64' height='22' rx='4' fill={tint} stroke={ink} strokeWidth='1'/>
      <text x='56' y={ys[i] + 4} textAnchor='middle' fontSize='11.5' fontWeight='600' fill={ink}>{pin}</text>
      <line x1='88' x2={tp ? 330 : 262} y1={ys[i]} y2={ys[i]} stroke={ink} strokeWidth='1.4'/>
      {series ? <g><rect x='132' y={ys[i] - 10} width='72' height='20' fill='#ffffff' stroke={ink} strokeWidth='1.4'/><text x='168' y={ys[i] + 4} textAnchor='middle' fontSize='11.5' fill={ink}>{series}</text></g> : null}
      {shunt ? <g><circle cx='262' cy={ys[i]} r='3' fill={ink}/><line x1='262' x2='262' y1={ys[i]} y2={ys[i] + 14} stroke={ink} strokeWidth='1.4'/><text x='254' y={ys[i] + 26} textAnchor='end' fontSize='11.5' fill={ink}>{shunt}</text></g> : null}
      {tp ? <g><circle cx='336' cy={ys[i]} r='6' fill={ink}/><text x='350' y={ys[i] + 4} fontWeight='600' fill={ink}>{tp}</text><text x='418' y={ys[i] + 4} fontSize='11.5' fill={quiet}>{use}</text></g> : null}
    </g>)}
    <line x1='262' x2='262' y1={ys[6]} y2={ys[7]} stroke={ink} strokeWidth='1.4'/>
    <circle cx='262' cy={ys[7]} r='3' fill={ink}/>
    <text x='418' y={ys[6] + 4} fontSize='11.5' fill={quiet}>two pins, two equal resistors: 0 V, 1.65 V or 3.3 V</text>
    <path d={`M300 ${ys[1]}V${xA0}H418`} fill='none' stroke={ink} strokeWidth='1.4' strokeDasharray='5 3'/>
    <circle cx='300' cy={ys[1]} r='3' fill={ink}/>
    <text x='424' y={xA0 + 4} fontSize='11.5' fill={ink}>jumper to pin 14 (A0): the Teensy's own "probe" (5)</text>
    <text x='24' y={y + 10} fontSize='11.5' fill={ink}>Nothing here is above 3.3 V, and nothing draws more than 4 mA from a pin. There is no 12 V supply in this course.</text>
  </svg>;
};
