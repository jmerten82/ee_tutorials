// The reaction duel on three channels: the human's reaction and the Teensy's.
export default () => {
  const ink = 'var(--cds-text-primary)', quiet = 'var(--cds-text-secondary)', tint = 'var(--cds-chart-reference-tint)', rule = 'var(--cds-chart-grid)';
  const x0 = 170, xL = 250, xB = 560, x1 = 736;
  return <svg viewBox='0 0 760 372' role='img' aria-label='The reaction duel on three scope channels' fontSize='13'>
    <defs><marker id='rd-arrow' viewBox='0 0 10 10' refX='9' refY='5' markerWidth='6' markerHeight='6' orient='auto-start-reverse'><path d='M0 0L10 5L0 10z' fill={ink}/></marker></defs>
    <text x='24' y='30' fontSize='15' fontWeight='600' fill={ink}>The reaction duel: you against the Teensy</text>
    <text x='24' y='50' fontSize='11.5' fill={quiet}>Three channels at 50 ms/div. The lamp starts the clock; your press stops it; the Teensy answers your press. Not to scale</text>
    {[[84, 'C1  LAMP', 'pin 5'], [154, 'C2  BTN', 'pin 4'], [224, 'C3  FAST', 'pin 6, the echo']].map(([y, a, b]) => <g key={a}>
      <rect x='24' y={y - 4} width='132' height='44' rx='4' fill={tint}/>
      <text x='32' y={y + 14} fontWeight='600' fill={ink}>{a}</text>
      <text x='32' y={y + 31} fontSize='11.5' fill={ink}>{b}</text>
      <line x1={x0} x2={x1} y1={y + 36} y2={y + 36} stroke={rule} strokeWidth='0.8' strokeDasharray='3 3'/>
    </g>)}
    <g fill='none' stroke={ink} strokeWidth='2'>
      <path d={`M${x0} 120H${xL}V88H${x1}`}/>
      <path d={`M${x0} 158H${xB}V190H${xB + 5}V158H${xB + 9}V190H${xB + 13}V158H${xB + 16}V190H${x1}`}/>
      <path d={`M${x0} 260H${xB + 1}V228H${x1}`}/>
    </g>
    <line x1={xL} x2={xL} y1='72' y2='296' stroke={ink} strokeWidth='1' strokeDasharray='4 3'/>
    <line x1={xB} x2={xB} y1='72' y2='296' stroke={ink} strokeWidth='1' strokeDasharray='4 3'/>
    <path d={`M${xL + 2} 288H${xB - 2}`} stroke={ink} strokeWidth='1.2' markerStart='url(#rd-arrow)' markerEnd='url(#rd-arrow)'/>
    <text x={(xL + xB) / 2} y='310' textAnchor='middle' fontWeight='600' fill={ink}>you: about a quarter of a second</text>
    <text x={xL} y='68' textAnchor='middle' fontSize='11.5' fill={ink}>trigger: lamp on</text>
    <text x={xB + 24} y='176' fontSize='11.5' fill={ink}>bounce</text>
    <text x={xB + 10} y='312' fontSize='11.5' fill={ink}>the Teensy: too fast to see here.</text>
    <text x={xB + 10} y='328' fontSize='11.5' fill={ink}>Zoom in to 100 ns/div</text>
    <text x='24' y='358' fontSize='11.5' fill={quiet}>The press bounces, but the echo rises only once: the interrupt handler ignores every edge after the first.</text>
  </svg>;
};
