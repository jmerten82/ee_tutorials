// The playground wiring as this course uses it: the same breadboard as in the Signal Playground course.
export default () => {
  const ink = 'var(--cds-text-primary)', quiet = 'var(--cds-text-secondary)', tint = 'var(--cds-chart-reference-tint)', rule = 'var(--cds-chart-grid)';
  // [pin label, series part, shunt part, test point, what the trainer puts there]
  const rows = [
    ['pin 1', null, null, 'UART', 'letters at 9600 baud (9)'],
    ['pin 2', '10 kΩ', '4.7 nF to GND', 'X', 'a 50 Hz sine with noise (5)'],
    ['pin 3', '10 kΩ', '4.7 nF to GND', 'Y', 'not used in this course'],
    ['pin 4', null, 'button to GND', 'BTN', 'your own one-off events (all stations)'],
    ['pin 5', null, '470 Ω and LED to GND', 'LAMP', 'flashes when the rare thing happens (2, 3, 6 to 9)'],
    ['pin 6', null, null, 'FAST', 'steady PWM, the event, the sync pulse (1, 3, 5)'],
    ['pin 8', '1 kΩ', null, null, null],
    ['pin 9', '1 kΩ', null, 'MIX', 'bursts and pulse trains (3, 4, 6 to 8, quiz)'],
    ['pin 10', null, null, 'CS', 'not used in this course'],
    ['pin 11', null, null, 'MOSI', 'not used in this course'],
    ['pin 12', '2.2 kΩ', '4.7 nF to GND', 'SND', 'not used in this course'],
    ['pin 13', null, null, 'SCK', 'not used in this course'],
    ['GND', null, null, 'GND', 'every ground clip, and nothing else'],
  ];
  let y = 84;
  const ys = rows.map(r => { const at = y; y += r[2] ? 46 : 30; return at; });
  const yA0 = ys[1] + 23;
  return <svg viewBox='0 0 760 588' role='img' aria-label='The playground wiring and the signals of the trigger trainer' fontSize='13'>
    <text x='24' y='30' fontSize='15' fontWeight='600' fill={ink}>The playground, and what the trigger trainer puts on each test point</text>
    <text x='24' y='50' fontSize='11.5' fill={quiet}>A wiring list, not a board layout. Each black dot is a jumper-wire test point for a probe; numbers in brackets are stations</text>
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
    <path d={`M300 ${ys[1]}V${yA0}H418`} fill='none' stroke={ink} strokeWidth='1.4' strokeDasharray='5 3'/>
    <circle cx='300' cy={ys[1]} r='3' fill={ink}/>
    <text x='424' y={yA0 + 4} fontSize='11.5' fill={ink}>jumper to pin 14 (A0): leave it in; not used here</text>
    <text x='24' y={y + 10} fontSize='11.5' fill={ink}>Nothing here is above 3.3 V, and nothing draws more than 4 mA from a pin. There is no 12 V supply in this course.</text>
  </svg>;
};
