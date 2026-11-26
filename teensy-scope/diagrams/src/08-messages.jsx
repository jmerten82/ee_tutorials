// The letter K (0x4B) as a UART frame and as an SPI byte.
export default () => {
  const ink = 'var(--cds-text-primary)', quiet = 'var(--cds-text-secondary)', tint = 'var(--cds-chart-reference-tint)', rule = 'var(--cds-chart-grid)';
  const x0 = 150, bw = 52, uy = 92, H = 40;
  const lsb = [1, 1, 0, 1, 0, 0, 1, 0], msb = [0, 1, 0, 0, 1, 0, 1, 1];
  let uart = `M${x0} ${uy}H${x0 + 30}V${uy + H}H${x0 + 30 + bw}`;
  lsb.forEach((b, i) => { uart += `V${b ? uy : uy + H}H${x0 + 30 + bw * (i + 2)}`; });
  uart += `V${uy}H736`;
  const sx = x0 + 60, cw = 56, cy = 252, sy = 318, my = 384, h2 = 30;
  let clk = `M${x0} ${sy + h2}`, mosi = `M${x0} ${my + h2}H${sx - 16}`;
  msb.forEach((b, i) => { const x = sx + i * cw; clk += `H${x + cw / 2 - 16}V${sy}H${x + cw - 16}V${sy + h2}`; mosi += `V${b ? my : my + h2}H${x + cw - 16}`; });
  clk += 'H736'; mosi += `V${my + h2}H736`;
  const cs = `M${x0} ${cy}H${sx - 30}V${cy + h2}H${sx + 8 * cw + 6}V${cy}H736`;
  return <svg viewBox='0 0 760 470' role='img' aria-label='The letter K as a UART frame and as an SPI byte' fontSize='13'>
    <text x='24' y='30' fontSize='15' fontWeight='600' fill={ink}>One letter, two languages: K (hex 4B, binary 0100 1011)</text>
    <text x='24' y='50' fontSize='11.5' fill={quiet}>UART needs one wire and an agreed speed. SPI brings its own clock, so the speed needs no agreement</text>
    <text x='24' y={uy + 16} fontWeight='600' fill={ink}>UART</text>
    <text x='24' y={uy + 33} fontSize='11.5' fill={ink}>pin 1, idle high</text>
    <path d={uart} fill='none' stroke={ink} strokeWidth='2'/>
    <text x={x0 + 30 + bw / 2} y={uy + H + 18} textAnchor='middle' fontSize='11.5' fontWeight='600' fill={ink}>start</text>
    {lsb.map((b, i) => <text key={'u' + i} x={x0 + 30 + bw * (i + 1.5)} y={uy + H + 18} textAnchor='middle' fontSize='11.5' fill={ink}>{b}</text>)}
    <text x={x0 + 30 + bw * 9.5} y={uy + H + 18} textAnchor='middle' fontSize='11.5' fontWeight='600' fill={ink}>stop</text>
    {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map(i => <line key={'t' + i} x1={x0 + 30 + bw * i} x2={x0 + 30 + bw * i} y1={uy - 8} y2={uy + H + 4} stroke={rule} strokeWidth='0.8' strokeDasharray='2 3'/>)}
    <text x={x0 + 30} y={uy + H + 40} fontSize='11.5' fill={ink}>Lowest bit first: read the bits right to left to get 0100 1011. One bit lasts 1 / baud rate.</text>
    <line x1='24' x2='736' y1='206' y2='206' stroke={rule} strokeWidth='1'/>
    <text x='24' y='232' fontWeight='600' fill={ink}>SPI</text>
    {[[cy, 'CS', 'pin 10'], [sy, 'SCK', 'pin 13'], [my, 'MOSI', 'pin 11']].map(([y, a, b]) => <g key={a}><text x='24' y={y + 14} fontSize='12' fontWeight='600' fill={ink}>{a}</text><text x='24' y={y + 29} fontSize='11.5' fill={ink}>{b}</text></g>)}
    <g fill='none' stroke={ink} strokeWidth='2'><path d={cs}/><path d={clk}/><path d={mosi}/></g>
    {msb.map((b, i) => <g key={'s' + i}>
      <line x1={sx + i * cw + cw / 2 - 16} x2={sx + i * cw + cw / 2 - 16} y1={sy - 6} y2={my + h2 + 4} stroke={rule} strokeWidth='0.8' strokeDasharray='2 3'/>
      <text x={sx + i * cw + cw / 2 - 16} y={my + h2 + 20} textAnchor='middle' fontSize='11.5' fill={ink}>{b}</text>
    </g>)}
    <text x={sx - 30} y={cy - 8} fontSize='11.5' fill={ink}>CS low: "this byte is for you"</text>
    <text x={x0} y='456' fontSize='11.5' fill={ink}>Highest bit first: read MOSI at each rising clock edge, left to right.</text>
  </svg>;
};
