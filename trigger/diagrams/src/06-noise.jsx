// Noise at the trigger level: extra crossings, and the hysteresis band that removes them.
export default () => {
  const ink = 'var(--cds-text-primary)', quiet = 'var(--cds-text-secondary)', tint = 'var(--cds-chart-reference-tint)', rule = 'var(--cds-chart-grid)';
  const yT = 96, W = 330, H = 150, yLev = yT + H / 2, band = 26;
  // fixed "noise", in pixels, so the drawing is the same every time
  const n = [3, -9, 12, -4, 15, -13, 6, -16, 10, 14, -11, 4, -15, 13, -6, 16, -12, 8, -14, 11, -3, 9, -10, 5, 14, -8, 12, -15, 7, -5, 13, -12, 2];
  const pts = (x, up) => n.map((v, i) => {
    const f = i / (n.length - 1), base = up ? yT + H - 22 - f * (H - 44) : yT + 22 + f * (H - 44);
    return [x + 6 + f * (W - 12), base + v * 1.5];
  });
  // rising crossings of the level: from below the line (larger y) to above it
  const cross = p => p.slice(1).map((q, i) => [p[i], q]).filter(([a, b]) => a[1] > yLev && b[1] <= yLev)
    .map(([a, b]) => [a[0] + (b[0] - a[0]) * (a[1] - yLev) / (a[1] - b[1]), yLev]);
  const panels = [[24, true, 'Rising side of the sine'], [406, false, 'Falling side of the sine']];
  return <svg viewBox='0 0 760 372' role='img' aria-label='A noisy signal crossing the trigger level several times, with the hysteresis band' fontSize='13'>
    <text x='24' y='30' fontSize='15' fontWeight='600' fill={ink}>Noise makes extra trigger events</text>
    <text x='24' y='50' fontSize='11.5' fill={quiet}>Station 5, close to the trigger level, with a rising Edge trigger. Dots: the signal rises through the level. Not to scale</text>
    {panels.map(([x, up, title]) => {
      const p = pts(x, up);
      return <g key={x}>
        <text x={x} y={yT - 10} fontWeight='600' fill={ink}>{title}</text>
        <rect x={x} y={yT} width={W} height={H} fill='#ffffff' stroke={ink} strokeWidth='1.4'/>
        <rect x={x + 1} y={yLev - band} width={W - 2} height={band * 2} fill={tint}/>
        <line x1={x} x2={x + W} y1={yLev} y2={yLev} stroke={ink} strokeWidth='1' strokeDasharray='6 4'/>
        <path d={'M' + p.map(([a, b]) => `${a.toFixed(1)} ${b.toFixed(1)}`).join('L')} fill='none' stroke={ink} strokeWidth='1.6'/>
        {cross(p).map(([a, b]) => <circle key={a} cx={a.toFixed(1)} cy={b} r='4' fill={ink}/>)}
      </g>;
    })}
    <text x='24' y={yT + H + 22} fontSize='11.5' fill={ink}>Several rising crossings close together:</text>
    <text x='24' y={yT + H + 39} fontSize='11.5' fill={ink}>the trigger point jitters a little.</text>
    <text x='406' y={yT + H + 22} fontSize='11.5' fill={ink}>Rising crossings here too, though the sine is falling:</text>
    <text x='406' y={yT + H + 39} fontSize='11.5' fill={ink}>some pictures start here, and you see two sines.</text>
    <rect x='24' y={yT + H + 56} width='712' height='44' rx='4' fill={tint}/>
    <text x='36' y={yT + H + 74} fontSize='11.5' fill={ink}>Grey band: hysteresis. A crossing counts only if the signal comes from below the band and leaves it at the top.</text>
    <text x='36' y={yT + H + 91} fontSize='11.5' fill={ink}>Noise Reject makes the band wider. Noise taller than the band still gets through.</text>
  </svg>;
};
