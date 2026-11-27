// Pre-trigger memory and the trigger position: before, around, after and long after the event.
export default () => {
  const ink = 'var(--cds-text-primary)', quiet = 'var(--cds-text-secondary)', tint = 'var(--cds-chart-reference-tint)', rule = 'var(--cds-chart-grid)';
  const xM = 24, wM = 712, xB = xM + wM * 0.5, yS = 178, W = 166, H = 84;
  // high intervals of station 3, in pixels from the event: three warm-up pulses, then the event
  const hi = [[-60, -54], [-48, -42], [-36, -30], [0, 30]];
  const trace = (x, t) => {
    let d = `M${x} ${yS + 62}`;
    hi.forEach(([a, b]) => { if (x + t + a > x + 2 && x + t + b < x + W - 2) d += `H${x + t + a}V${yS + 30}H${x + t + b}V${yS + 62}`; });
    return d + `H${x + W}`;
  };
  // [x, trigger point from the left edge, caption 1, caption 2]
  const views = [
    [24, 22, 'Trigger point left:', 'mostly what came after'],
    [206, 83, 'Trigger point centred:', 'the default; push the knob'],
    [388, 140, 'Trigger point right:', 'mostly what led up to it'],
  ];
  return <svg viewBox='0 0 760 344' role='img' aria-label='The acquisition memory with its pre-trigger part, and four trigger positions' fontSize='13'>
    <text x='24' y='30' fontSize='15' fontWeight='600' fill={ink}>The scope remembers what came before the trigger</text>
    <text x='24' y='50' fontSize='11.5' fill={quiet}>It records all the time and stops only after a trigger. The horizontal position knob chooses which part you see</text>
    <rect x={xM} y='74' width={wM * 0.5} height='36' fill={tint} stroke={ink} strokeWidth='1.4'/>
    <rect x={xB} y='74' width={wM * 0.5} height='36' fill='#ffffff' stroke={ink} strokeWidth='1.4'/>
    <text x={xM + 12} y='97' fill={ink}>pre-trigger: always full, oldest samples fall out</text>
    <text x={xB + 12} y='97' fill={ink}>post-trigger: filled after the trigger event</text>
    <path d={`M${xB} 72l-6 -11h12z`} fill={ink}/>
    <text x={xB + 12} y='68' fontSize='11.5' fontWeight='600' fill={ink}>trigger event</text>
    <text x={xM} y='130' fontSize='11.5' fill={ink}>Status Arm: filling the pre-trigger part.</text>
    <text x={xM + 250} y='130' fontSize='11.5' fill={ink}>Ready: full, waiting for the trigger.</text>
    <text x={xM + 480} y='130' fontSize='11.5' fill={ink}>Trig'd: filling the rest.</text>
    {views.map(([x, t, a, b]) => <g key={x}>
      <rect x={x} y={yS} width={W} height={H} fill='#ffffff' stroke={ink} strokeWidth='1.4'/>
      <line x1={x + t} x2={x + t} y1={yS} y2={yS + H} stroke={rule} strokeWidth='1' strokeDasharray='3 3'/>
      <path d={trace(x, t)} fill='none' stroke={ink} strokeWidth='1.8'/>
      <path d={`M${x + t} ${yS + 12}l-6 -11h12z`} fill={ink}/>
      <text x={x} y={yS + H + 20} fontSize='11.5' fontWeight='600' fill={ink}>{a}</text>
      <text x={x} y={yS + H + 37} fontSize='11.5' fill={ink}>{b}</text>
    </g>)}
    <rect x='570' y={yS} width={W} height={H} fill='#ffffff' stroke={ink} strokeWidth='1.4'/>
    <path d={`M570 ${yS + 62}H${570 + 78}V${yS + 30}H${570 + 88}V${yS + 62}H${570 + W}`} fill='none' stroke={ink} strokeWidth='1.8'/>
    <path d={`M572 ${yS + 7}l11 -6v12z`} fill={ink}/>
    <text x='570' y={yS + H + 20} fontSize='11.5' fontWeight='600' fill={ink}>Trigger point off screen:</text>
    <text x='570' y={yS + H + 37} fontSize='11.5' fill={ink}>a close look, long after it</text>
    <text x='24' y='328' fontSize='11.5' fill={quiet}>The signal is station 3: three warm-up pulses, the event, and (far to the right) a late echo. The top marker is the trigger point.</text>
  </svg>;
};
