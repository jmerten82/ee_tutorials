// The idea of the trigger: the same signal without and with a trigger.
export default () => {
  const ink = 'var(--cds-text-primary)', quiet = 'var(--cds-text-secondary)', tint = 'var(--cds-chart-reference-tint)', rule = 'var(--cds-chart-grid)';
  const yT = 78, W = 330, H = 176, xL = 24, xR = 406, yh = yT + 44, yl = yT + 132, yLev = yT + 88, xTrig = xR + W / 2;
  const wave = (xa, xb, off) => {
    const P = 82.5, D = 20.6;
    const ph = (((xa - off) % P) + P) % P;
    let high = ph < D, d = `M${xa} ${high ? yh : yl}`, next = xa + (high ? D - ph : P - ph);
    while (next < xb) {
      d += `H${next.toFixed(1)}V${high ? yl : yh}`;
      high = !high;
      next += high ? D : P - D;
    }
    return d + `H${xb}`;
  };
  const grid = x => <g key={x}>
    <rect x={x} y={yT} width={W} height={H} fill='#ffffff' stroke={ink} strokeWidth='1.4'/>
    <line x1={x + W / 2} x2={x + W / 2} y1={yT} y2={yT + H} stroke={rule} strokeWidth='0.6' strokeDasharray='2 4'/>
  </g>;
  return <svg viewBox='0 0 760 372' role='img' aria-label='The same signal without a trigger and with a trigger' fontSize='13'>
    <text x='24' y='30' fontSize='15' fontWeight='600' fill={ink}>The trigger decides where every picture starts</text>
    <text x='24' y='50' fontSize='11.5' fill={quiet}>The scope takes many pictures a second and draws them on top of each other. Screens drawn by function, not exact appearance</text>
    {grid(xL)}
    {grid(xR)}
    {[0, 17, 36, 58].map(off => <path key={off} d={wave(xL, xL + W, off)} fill='none' stroke={ink} strokeWidth='1'/>)}
    <path d={wave(xR, xR + W, xTrig)} fill='none' stroke={ink} strokeWidth='2'/>
    <line x1={xR} x2={xR + W} y1={yLev} y2={yLev} stroke={ink} strokeWidth='1' strokeDasharray='6 4'/>
    <path d={`M${xR + W + 4} ${yLev}l11 -6v12z`} fill={ink}/>
    <path d={`M${xTrig} ${yT + 12}l-6 -11h12z`} fill={ink}/>
    <circle cx={xTrig} cy={yLev} r='4.5' fill={ink}/>
    <text x={xL} y={yT - 8} fontWeight='600' fill={ink}>No trigger</text>
    <text x={xR} y={yT - 8} fontWeight='600' fill={ink}>Edge trigger: rising, level 1.65 V</text>
    <text x={xL} y={yT + H + 22} fontSize='11.5' fill={ink}>Each picture starts at some other point of the wave.</text>
    <text x={xL} y={yT + H + 39} fontSize='11.5' fill={ink}>Piled up, they are a smear.</text>
    <text x={xR} y={yT + H + 22} fontSize='11.5' fill={ink}>Each picture is placed so that the rising edge through</text>
    <text x={xR} y={yT + H + 39} fontSize='11.5' fill={ink}>the level sits at the trigger point. They all match.</text>
    <rect x='24' y={yT + H + 56} width='712' height='44' rx='4' fill={tint}/>
    <text x='36' y={yT + H + 74} fontSize='11.5' fill={ink}>Top marker: the trigger point, a moment in time. Right marker and dashed line: the trigger level, a voltage.</text>
    <text x='36' y={yT + H + 91} fontSize='11.5' fill={ink}>The dot is the trigger event: the signal crossed that voltage, in the chosen direction, at that moment.</text>
  </svg>;
};
