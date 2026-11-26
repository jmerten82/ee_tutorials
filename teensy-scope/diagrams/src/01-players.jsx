// Cover: the two players as game cards. Every number is from the PJRC board page or the Siglent data sheet.
export default () => {
  const ink = 'var(--cds-text-primary)', quiet = 'var(--cds-text-secondary)', tint = 'var(--cds-chart-reference-tint)', rule = 'var(--cds-chart-grid)';
  const cards = [
    [24, 'Teensy 4.1', 'the trickster: makes signals', [
      ['Brain', '600 MHz ARM Cortex-M7'],
      ['Outputs', '55 digital pins, 35 of them PWM'],
      ['Speaks', '8 serial, 3 SPI, 3 I2C, 3 CAN ports'],
      ['Senses', '18 analog inputs, 0 to 3.3 V'],
      ['Special move', 'four hardware timers, exact to the microsecond'],
      ['Weak spot', 'no pin survives more than 3.3 V'],
    ]],
    [392, 'SDS804X HD', 'the detective: sees signals', [
      ['Eyes', '4 channels, 70 MHz bandwidth'],
      ['Speed', '2 GSa/s: a sample every 0.5 ns'],
      ['Sharpness', '12 bit: 4096 levels'],
      ['Memory', '50 Mpts, and 80,000 frames of History'],
      ['Special move', 'triggers that wait for the odd one out'],
      ['Weak spot', 'edges faster than 5 ns all look like 5 ns'],
    ]],
  ];
  return <svg viewBox='0 0 760 396' role='img' aria-label='The two players: Teensy 4.1 and SDS804X HD' fontSize='13'>
    <text x='24' y='30' fontSize='15' fontWeight='600' fill={ink}>The two players</text>
    <text x='24' y='50' fontSize='11.5' fill={quiet}>One makes signals, the other catches them. Every game in this course is played between these two</text>
    {cards.map(([x, name, role, rows]) => <g key={name}>
      <rect x={x} y='66' width='344' height='318' rx='8' fill='#ffffff' stroke={ink} strokeWidth='1.5'/>
      <rect x={x} y='66' width='344' height='52' rx='8' fill={tint} stroke={ink} strokeWidth='1.5'/>
      <text x={x + 14} y='88' fontSize='15' fontWeight='600' fill={ink}>{name}</text>
      <text x={x + 14} y='107' fontSize='11.5' fill={ink}>{role}</text>
      {rows.map(([k, v], i) => <g key={k}>
        {i ? <line x1={x + 14} x2={x + 330} y1={124 + i * 43} y2={124 + i * 43} stroke={rule} strokeWidth='0.8'/> : null}
        <text x={x + 14} y={141 + i * 43} fontSize='11.5' fontWeight='600' fill={ink}>{k}</text>
        <text x={x + 14} y={158 + i * 43} fontSize='11.5' fill={ink}>{v}</text>
      </g>)}
    </g>)}
  </svg>;
};
