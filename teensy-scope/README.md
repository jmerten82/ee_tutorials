# Signal Playground: Teensy 4.1 Meets the SDS804X HD

*Nine games for two instruments: the Teensy 4.1 makes signals, hides things in them and keeps secrets; the Siglent SDS804X HD finds them out. Last updated 2026-11-27.*

**Shopping list:** see [Everything you need for all lessons](#everything-you-need-for-all-lessons). If you have done the Teensy and oscilloscope courses, you already own nearly all of it.

**Printable version:** print [`teensy-scope-course.pdf`](teensy-scope-course.pdf). It has the whole course, high-contrast drawings, cut-out reference cards and a score sheet. You can also read [`teensy-scope-course.html`](teensy-scope-course.html) in a browser. The drawings live in [`diagrams/`](diagrams/) as SVG, with high-contrast print versions in [`diagrams/print/`](diagrams/print/); their sources are in [`diagrams/src/`](diagrams/src/). From the repository root, `node tools/render-diagrams.mjs teensy-scope` rebuilds the drawings and `node tools/build-course.mjs teensy-scope` rebuilds the HTML and the PDF.

## How to use this course

This course puts your two best instruments on the same bench and lets them play against each other. The Teensy 4.1 is the **trickster**: it makes signals, as fast, as odd and as secret as it can. The SDS804X HD is the **detective**: it has to see them, measure them and work out what the Teensy is up to. You are the referee, and in one game the third player.

Each lesson is a game. In each one the Teensy shows off something it is good at, the scope shows off something *it* is good at, and usually one of them reaches a limit. Those limits are the point: you learn what an instrument can do by finding out where it stops.

Most games end with a **reveal**. The sketch picks its secrets at random; you measure them with the scope, write your answers on the score sheet, and then send `r` in the Serial Monitor. The Teensy confesses, and you see whether the detective was right.

You build one breadboard circuit, the **playground**, in Lesson 0 and never rewire it. Every later lesson only uploads a new sketch and moves the probes.

| Lesson | Skill | Bench time | Pass criterion |
| --- | --- | --- | --- |
| 0 | Build the playground; first trace | 1 h | The 1 kHz, 25 % signal on FAST found and measured by hand |
| 1 | Speed trap: how fast is the Teensy, how fast is the scope | 1 h | You can say at which frequency the square wave stopped being square, and why |
| 2 | Reaction duel: single shots, two channels, delay measurements | 1 h | Your reaction time from the scope agrees with the Teensy's within 1 ms; the Teensy's own reaction time measured |
| 3 | Hide and seek: Pulse, Interval and Runt triggers, History, Search | 1.5 h | All three hidden faults found, with their rate, before the reveal |
| 4 | Draw on the scope: PWM as an analog output, RC filters, XY mode | 1.5 h | A heart on the screen, and the ripple of the filter measured |
| 5 | The Teensy plays oscilloscope: sampling and aliasing | 1 h | You predict the false frequency the Teensy will report before it reports it |
| 6 | Secret messages: UART and SPI decoding | 1.5 h | Both secret words and both speeds found before the reveal |
| 7 | Sound you can see: MQS audio and the FFT | 1 h | The three notes of a mystery chord named from the FFT |
| 8 | Capstone: the mystery box | 1.5 h | At least six of the eight secrets right on the first reveal |

About 11 hours in total. Work in sessions of 60 to 90 minutes: one game is one session. Switch the scope on when you sit down; it needs about 20 minutes to warm up before its specifications apply.

**What you should already know.** How to upload a sketch to the Teensy and open the Serial Monitor ([Teensy Lesson 0](../teensy41/README.md#lesson-0-meet-the-board)), and how to connect and compensate a probe ([oscilloscope Lesson 0](../sds804x-hd/README.md#lesson-0-meet-the-scope)). Everything else is explained here in short, with a link to the lesson that explains it at length.

### Related courses

- [Teensy 4.1 Hands-On](../teensy41/README.md) teaches the board properly: power, pins, timing, USB, audio and buses. This course borrows its Lesson 0 and shows on the scope what its Lessons 1, 2, 5 and 6 do.
- [Oscilloscope Hands-On](../sds804x-hd/README.md) teaches the scope properly, with the ESP32 as its signal source. This course is the playful companion: shorter, with the Teensy as the source, and with XY mode, the Runt and Interval triggers and SPI decoding, which that course only mentions.
- [Trigger Hands-On](../trigger/README.md) runs on this course's breadboard, unchanged, and explains slowly what the triggers of Lessons 2 and 3 do: the three modes, the trigger position, holdoff, and the Pulse, Interval, Dropout and Runt triggers. Do it first if a game here leaves you with an empty screen.
- The [oscilloscope buying guide](../oscilloscope/README.md) explains bandwidth, sample rate and memory, the numbers on the scope's player card.
- [ESP32 Hands-On](../esp32/README.md): the same games can be played with an ESP32, but the sketches here use Teensy-only features (`IntervalTimer`, `delayNanoseconds()`, the Audio library).
- [Hands-On Soldering](../soldering/README.md): the Teensy's headers, if they are not soldered yet.
- For REASON's towers, the skills practised here are used in earnest in [DYNAMIXEL Hands-On](../dynamixel/README.md) (decoding a serial bus), [Safe Actuator Control](../xiao-interlock/README.md) (reaction times and fault hunting) and [Power and USB for Multi-Board Builds](../power-usb/README.md) (ripple).

## The two players

![The two players: Teensy 4.1 and SDS804X HD](diagrams/01-players.svg)

The Teensy's numbers are from PJRC's Teensy 4.1 page, the scope's from Siglent's data sheet.

### The trickster: Teensy 4.1

A Teensy 4.1 is a 600 MHz computer with 55 pins. For this course, four of its talents matter:

- **It is fast.** One pass of a simple loop takes a few nanoseconds, and its PWM timers count a 150 MHz clock, so it can make square waves well above the frequency where the scope can still show them as squares (Lesson 1).
- **It keeps exact time.** Four `IntervalTimer`s call your code at fixed intervals, to the microsecond, whatever the rest of the sketch is doing. Every game here runs on them.
- **It speaks many languages.** Eight serial ports, three SPI and three I2C ports, three CAN buses, USB, and audio through the Audio library (Lessons 6 and 7).
- **It can sense too.** 18 analog inputs turn 0 to 3.3 V into numbers (Lesson 5).

Its weak spots are electrical. No pin survives more than 3.3 V, a pin should give no more than 4 mA, and PJRC's board page lists no analog output: the Teensy 4.1 has no DAC. Lesson 4 gets round that with PWM and two filters.

### The detective: SDS804X HD

The scope draws voltage against time, on four channels at once. Its weak spots are its bandwidth, its sample rate and its earthed ground clip (next chapter). Its talents:

- **It is fast too.** 2 GSa/s with one channel on: a sample every 0.5 ns. Its bandwidth is 70 MHz, which sets the fastest edge it can show at about 5 ns.
- **It has sharp eyes and a long memory.** 12 bits, 4096 levels from top to bottom of the screen; 50 Mpts in one capture, and up to 80,000 earlier captures in History.
- **It is patient.** Its triggers can wait for one odd pulse among millions and show only that one (Lesson 3).
- **It can read.** It decodes UART, SPI, I2C, CAN and LIN into bytes (Lesson 6), and its FFT splits a sound into notes (Lesson 7).

## Safety for two instruments

Nothing in this course is dangerous to you: the highest voltage on the bench is the 5 V of the USB cable. It is the Teensy and the circuit that need protecting.

- **The probe ground is mains earth.** The ground clip of every probe is joined to the earth pin of the scope's mains plug, and through your Mac's charger the Teensy's GND is usually earthed too. Clip the ground to the GND test point and to **nothing else**. A ground clip on 3.3V, or on any signal, is a short circuit through earth. [Oscilloscope course: the probe ground is mains earth](../sds804x-hd/README.md#the-probe-ground-is-mains-earth) explains it with a drawing.
- **All ground clips are the same node.** With four probes you have four ground clips. Put all of them on GND wires, or leave the spare ones unclipped and tucked away from the board, where they cannot touch a pin.
- **3.3 V only.** No pin of the Teensy is 5 V tolerant, analog pins included. Nothing in the playground is connected to VIN or to 5 V. Do not add anything that is.
- **4 mA per pin.** Every resistor value here keeps the pin current below that. Do not replace a resistor with a wire "to see what happens".
- **Unplug USB before you change wiring.** Wire GND first.
- **Probe wires, not pins.** Hook the probe onto the free end of a jumper wire. A probe tip slipping between two header pins is the usual way to short them.
- **No mains, no 12 V.** There is no power supply in this course other than USB. Never probe mains with this scope and these probes.

> **Warning:** If the Teensy disappears from the Mac's port list the moment you attach a ground clip, the clip is on something that is not GND. Remove it at once and look again.

## Everything you need for all lessons

Numbers in brackets are the lessons that use each item.

### Instruments

- [ ] Teensy 4.1 with headers soldered, on a full-size breadboard, with its USB data cable (0 to 8)
- [ ] Siglent SDS804X HD with its four PB470 probes, compensated, and the probe ground springs (0 to 8)
- [ ] A Mac with Arduino IDE 2 and Teensyduino, as set up in [Teensy Exercise 0.2](../teensy41/README.md#exercise-02-install-arduino-ide-2-and-teensyduino) (0 to 8)
- [ ] A USB stick formatted as FAT32, for screenshots of your best catches (optional, 0 to 8)

### Parts

All of these are in the kit lists of the Teensy and oscilloscope courses.

- [ ] Resistors: 10 kΩ × 2, 2.2 kΩ × 1, 1 kΩ × 2, 470 Ω × 1 (0)
- [ ] Capacitors: 4.7 nF × 3, film or C0G ceramic (0)
- [ ] A red or green 5 mm LED (0)
- [ ] A 6 × 6 mm tactile pushbutton (0)
- [ ] Jumper wires: about 20 male-male, in several colours (0)
- [ ] Optional: powered speakers, a 10 µF capacitor and a 3.5 mm jack, wired as in [Teensy Lesson 5](../teensy41/README.md#lesson-5-sound), to hear Lesson 7 as well as see it (7)

If you have no 1 kΩ resistors, any two equal resistors from 470 Ω to 2.2 kΩ work for the MIX node.

### Software (free)

- Arduino IDE 2 with Teensyduino. Leave **Tools ▸ USB Type** at **Serial** and **Tools ▸ CPU Speed** at **600 MHz** for the whole course.
- The Audio library for Lesson 7 is installed with Teensyduino; there is nothing to add.
- Every sketch printed in this course is also a ready-made file in [`sketches/`](sketches/), one folder per sketch: open the `.ino` file in Arduino IDE instead of typing it in.

## Lesson 0: Build the playground

**Goal:** build the one circuit that every game uses, and see the first signal. **Time:** 1 hour. **Pass:** the lamp beats once a second, and from **Default** you can show the signal on FAST and read its frequency and duty cycle without Auto Setup: 1 kHz and 25 %.

![The playground wiring and its test points](diagrams/02-playground.svg)

The playground. Pins on the left, parts in the middle, and on the right the test points where probes go. The sketches name the same pins.

### Exercise 0.1: Wire it

1. Unplug the Teensy's USB cable.
2. Run a jumper from a Teensy GND pin to the breadboard's ground rail. Put two more jumpers into the ground rail with their far ends free: these are the **GND** test points for the ground clips.
3. Pin 2 → 10 kΩ → a free row. From that row, 4.7 nF to the ground rail. This row is test point **X**.
4. Pin 3 → 10 kΩ → another free row. From that row, 4.7 nF to the ground rail. This is **Y**.
5. Run a jumper from row X to pin 14 (A0).
6. Wire the pushbutton between pin 4 and the ground rail.
7. Pin 5 → 470 Ω → the LED's long leg; the LED's short leg to the ground rail.
8. Pin 8 → 1 kΩ → a free row. Pin 9 → 1 kΩ → the same row. This row is **MIX**.
9. Pin 12 → 2.2 kΩ → a free row. From that row, 4.7 nF to the ground rail. This is **SND**.
10. Put a jumper wire with a free end into each of these: the rows of pins 1, 4, 5, 6, 10, 11 and 13, and the rows X, Y, MIX and SND. Use one colour for signals and another for GND if you can.
11. Label the free ends with small flags of tape: UART, BTN, LAMP, FAST, CS, MOSI, SCK, X, Y, MIX, SND.

**Test:** before plugging in, check with the multimeter's beeper: no beep between 3.3V and GND, none between VIN and GND, and none between any two neighbouring test wires.

> **Note:** The orange LED on the Teensy is on pin 13, which is also SCK. It will flicker in Lesson 6. That is normal.

### Exercise 0.2: Hello, wave

```cpp hello_wave.ino
// First trace: a 1 kHz, 25 % PWM on pin 6 and a slow heartbeat on the lamp (pin 5).
const int FAST_PIN = 6, LAMP_PIN = 5;

void setup() {
  pinMode(LAMP_PIN, OUTPUT);
  analogWriteFrequency(FAST_PIN, 1000);   // 1 kHz
  analogWrite(FAST_PIN, 64);              // 64 of 256 = 25 % duty
  Serial.begin(9600);
  while (!Serial && millis() < 4000) { }
  if (CrashReport) Serial.print(CrashReport);
  Serial.println("Playground ready: 1 kHz, 25 % on pin 6. Find me!");
}

void loop() {
  digitalWriteFast(LAMP_PIN, HIGH);       // heartbeat: 100 ms on, 900 ms off
  delay(100);
  digitalWriteFast(LAMP_PIN, LOW);
  delay(900);
}
```

1. Plug in the USB cable and upload the sketch.
2. Open the Serial Monitor. It prints `Playground ready: 1 kHz, 25 % on pin 6. Find me!` and the lamp flashes once a second.
3. On the scope, press **Default**.
4. Connect the CH1 probe, switch on 10×. Clip its ground lead to a GND test wire and hook its tip onto the FAST wire.
5. Check that the C1 descriptor box says 10X for the probe.
6. Set 1 V/div with the vertical **scale** knob and 200 µs/div with the horizontal **scale** knob.
7. Push the trigger **level** knob. The level jumps to the middle of the signal and the trace stands still.
8. Count against the grid. One cycle is 5 divisions wide: 5 × 200 µs = 1 ms, so 1 kHz. The high part is 1.25 divisions: a quarter of the cycle, so 25 %.
9. Press **Measure** and add Frequency and +Duty Cycle for C1. Compare with your count.

**Test:** the scope's Frequency reads 1.000 kHz and +Duty Cycle 25 %, and you got there without **Auto Setup**.

**Teensy shows off:** two lines of code, `analogWriteFrequency()` and `analogWrite()`, and a hardware timer makes this signal for ever, while `loop()` is busy blinking the lamp with `delay()`.

**Scope shows off:** it measured a frequency to four digits before you finished counting divisions.

### Exercise 0.3: The heartbeat

1. Move the CH1 probe tip to the LAMP wire.
2. Set 200 ms/div. The trace now crawls across the screen: at slow timebases the scope draws the signal as it arrives.
3. Read the pulse: 100 ms high, once a second.
4. Press **Roll**. The trace now scrolls like a chart recorder. Press **Roll** again to leave.

**Test:** you can see each flash of the lamp as a pulse, at the moment it happens.

## Lesson 1: Speed trap

**Goal:** find the speed limits of both players. **Time:** 1 hour. **Pass:** you have a table of what the square wave looked like from 1 MHz upwards, and you can explain why it turned into a sine.

**Teensy shows off:** square waves at tens of megahertz from a timer, and a loop that toggles a pin every few nanoseconds.

**Scope shows off:** 2 GSa/s, a 7-digit frequency counter, and an honest view of its own limit.

### Why the scope has a speed limit

A square wave is a sum of sine waves: one at its own frequency, the fundamental, plus odd harmonics at 3, 5, 7 … times that frequency. The harmonics make the corners sharp. The scope's bandwidth is 70 MHz: sine waves near that frequency are shown too small, and those far above it hardly at all. So the faster the square wave, the fewer of its harmonics get through, and the rounder it looks.

![A square wave on a 70 MHz scope at 1, 10 and 37.5 MHz](diagrams/03-speed-trap.svg)

The same square wave at three frequencies, as a 70 MHz scope draws it. The signal at the pin did not change shape; the scope ran out of harmonics.

The Teensy has a limit as well. Its PWM timers count a 150 MHz clock. A 1 MHz PWM has 150 counts in each cycle; a 15 MHz PWM has only 10, so the duty cycle moves in steps of 10 %; and the fastest PWM possible has 2 counts, which gives 75 MHz. The sketch prints the count for every frequency you ask for.

### Exercise 1.1: The sketch

```cpp speed_trap.ino
// Speed trap: a 50 % square wave on pin 6 at any frequency you type, or flat out.
// Serial Monitor: type a frequency in Hz (for example 1000000), or t for the fastest
// loop the processor can run.
const int FAST_PIN = 6;

void setPwm(float hz) {
  if (hz < 1000) hz = 1000;
  if (hz > 75000000) hz = 75000000;
  uint32_t counts = (uint32_t)((float)F_BUS_ACTUAL / hz + 0.5f);   // timer counts per cycle
  if (counts < 2) counts = 2;
  analogWriteFrequency(FAST_PIN, hz);
  analogWrite(FAST_PIN, 128);                                      // 128 of 256 = 50 %
  Serial.printf("PWM: %.0f Hz from %lu timer counts per cycle (asked for %.0f Hz)\n",
                (float)F_BUS_ACTUAL / counts, counts, hz);
  if (counts < 20) Serial.println("  Few counts: the duty cycle is no longer exactly 50 %.");
}

void flatOut() {
  Serial.println("Flat out: digitalWriteFast() in a loop. Send anything to stop.");
  pinMode(FAST_PIN, OUTPUT);
  while (!Serial.available()) {
    for (int i = 0; i < 100000; i++) {
      digitalWriteFast(FAST_PIN, HIGH);
      digitalWriteFast(FAST_PIN, LOW);
    }
  }
  while (Serial.available()) Serial.read();
  setPwm(1000000);
}

void setup() {
  Serial.begin(9600);
  while (!Serial && millis() < 4000) { }
  Serial.printf("CPU %lu MHz, timer clock %lu MHz\n",
                F_CPU_ACTUAL / 1000000, F_BUS_ACTUAL / 1000000);
  setPwm(1000000);
}

void loop() {
  if (!Serial.available()) return;
  if (Serial.peek() == 't') {
    while (Serial.available()) Serial.read();
    flatOut();
    return;
  }
  float hz = Serial.parseFloat();
  while (Serial.available()) Serial.read();
  if (hz > 0) setPwm(hz);
}
```

1. Upload the sketch and open the Serial Monitor. It prints the CPU and timer clocks and starts at 1 MHz.
2. On the scope, press **Default** and switch off every channel except CH1. With one channel on, the scope samples at 2 GSa/s.
3. Pull the hook tip off the CH1 probe and fit a ground spring onto the bare tip.
4. Hold the probe so that the tip touches the FAST wire's metal end and the spring touches a GND wire's end. Lay the two wire ends side by side on the bench to make that easy.

> **Tip:** The ground spring matters here. With the normal ground lead, fast edges ring, and you would be measuring the lead instead of the signal. [Oscilloscope Exercise 5.2](../sds804x-hd/README.md#exercise-52-the-long-ground-lead) shows the difference.

### Exercise 1.2: From square to sine

1. Set 1 V/div and 200 ns/div. Push the trigger **level** knob. You see two cycles of a clean 1 MHz square wave.
2. In **Measure**, add Frequency, Pk-Pk and Rise time for C1.
3. Write the three values in the first row of a table in your log.
4. Set 2 ns/div and look at one rising edge. The rise time reads about 5 ns. That is the scope's own rise time, 0.35 ÷ 70 MHz; the pin's edge is faster.
5. Type `10000000` in the Serial Monitor: 10 MHz. Set 20 ns/div. Write down the three values and one word for the shape.
6. Repeat with `25000000` at 10 ns/div.
7. Repeat with `37500000` at 5 ns/div.
8. Repeat with `75000000` at 2 ns/div. This is the Teensy's last step, and it is past the scope's bandwidth.

**Test:** your table has five rows. Mark the row where the top of the wave stopped being flat. Its third harmonic is the first that no longer fits into 70 MHz: check that with a multiplication.

> **Note:** Write down what you see, not what you expect. At the top frequencies the pin, the breadboard, the probe and the scope are all near their limits, and this course could not be checked on your exact bench. The shape is the lesson; the exact voltages are not.

### Exercise 1.3: Two clocks compared

The Teensy takes its time from a crystal, and so does the scope. Let them check each other.

1. Type `1000000` for 1 MHz again and set 200 ns/div.
2. Open Analysis > Counter and switch the counter on, with C1 as its source. It counts the trigger events in hardware and shows the frequency to 7 digits.
3. Write down the reading. The difference from 1,000,000 Hz, divided by 1,000,000, is the disagreement between the two crystals in parts per million (ppm).
4. Warm the Teensy's processor with a fingertip for half a minute and watch the last digits.

**Test:** the disagreement is in your log, in ppm. The scope's timebase is specified to 25 ppm; a few tens of ppm between two ordinary crystals is normal. This course found no tolerance figure for the Teensy's crystal, so it cannot tell you which of the two is right.

### Exercise 1.4: Flat out

1. Type `t`. The sketch now toggles the pin in a bare loop with `digitalWriteFast()`.
2. Set 5 ns/div. Measure the Frequency.
3. Compare it with the nanoseconds per pulse that `toggle_speed.ino` printed in [Teensy Exercise 1.6](../teensy41/README.md#exercise-16-how-fast-is-a-pin), if you did that exercise.
4. Set 100 µs/div and watch for a while. Now and then the square wave has a gap: an interrupt (USB, the millisecond tick) took the processor away for a moment. A timer-made PWM has no such gaps.
5. Send any character to stop.
6. Switch on CH2, CH3 and CH4, and read the sample rate in the timebase descriptor box. It has fallen to 500 MSa/s: one sample every 2 ns. Switch them off again and watch it return to 2 GSa/s.

**Test:** you can name one limit of each player. The Teensy: 2 timer counts per cycle, 75 MHz. The scope: 70 MHz of bandwidth, and a sample rate that is shared between the channels.

## Lesson 2: Reaction duel

**Goal:** catch single events on several channels and measure the time between them. **Time:** 1 hour. **Pass:** your reaction time measured by the scope agrees with the Teensy's number within 1 ms; the Teensy's own reaction time is in your log.

**Teensy shows off:** it times you to the microsecond, and reacts to your press from an interrupt faster than you can blink. Much faster.

**Scope shows off:** Single and Normal mode, three channels on one time axis, and a delay measurement from one channel to another.

![The reaction duel on three scope channels](diagrams/04-reaction.svg)

One round of the duel. The lamp edge triggers the scope; the button edge ends your reaction time; the echo on FAST is the Teensy's answer to the button.

### Exercise 2.1: Play

```cpp reaction_duel.ino
// Reaction duel: the lamp (pin 5) lights after a random wait; press the button (pin 4).
// The Teensy answers the press from an interrupt by raising pin 6: its own reaction.
const int BUTTON_PIN = 4, LAMP_PIN = 5, ECHO_PIN = 6;

volatile bool armed = false;        // true while the lamp is on
volatile bool pressed = false;
volatile uint32_t reactionMicros = 0;
elapsedMicros sinceLamp;
uint32_t best = 0;

void onPress() {
  if (pressed) return;              // ignore the bounces after the first edge
  pressed = true;
  if (armed) {
    digitalWriteFast(ECHO_PIN, HIGH);
    reactionMicros = sinceLamp;
  }
}

void setup() {
  pinMode(BUTTON_PIN, INPUT_PULLUP);
  pinMode(LAMP_PIN, OUTPUT);
  pinMode(ECHO_PIN, OUTPUT);
  attachInterrupt(digitalPinToInterrupt(BUTTON_PIN), onPress, FALLING);
  Serial.begin(9600);
  while (!Serial && millis() < 4000) { }
  randomSeed(micros());
  Serial.println("Reaction duel. Press the button when the lamp lights.");
}

void loop() {
  while (digitalReadFast(BUTTON_PIN) == LOW) { }   // wait for a released button
  delay(50);
  pressed = false;
  Serial.println("Wait for it...");

  elapsedMillis waited;
  uint32_t wait = random(2000, 6000);
  while (waited < wait && !pressed) { }
  if (pressed) {
    Serial.println("Too early! No points.");
    delay(1000);
    return;
  }

  noInterrupts();
  sinceLamp = 0;
  armed = true;
  digitalWriteFast(LAMP_PIN, HIGH);
  interrupts();
  while (!pressed && sinceLamp < 3000000) { }
  armed = false;

  if (!pressed) {
    Serial.println("Asleep? Nothing within 3 s.");
  } else {
    if (best == 0 || reactionMicros < best) best = reactionMicros;
    Serial.printf("You: %.1f ms (best %.1f ms)\n", reactionMicros / 1000.0, best / 1000.0);
  }
  delay(1000);                      // keep the lamp and the echo up for the scope
  digitalWriteFast(LAMP_PIN, LOW);
  digitalWriteFast(ECHO_PIN, LOW);
}
```

1. Upload the sketch and open the Serial Monitor.
2. Wait for the lamp, then press the button as fast as you can. The Teensy prints your time. Press too early and it says so.
3. Play ten rounds and write down your best time.

`elapsedMicros` counts microseconds by itself. The button is not read in `loop()`: `attachInterrupt()` makes the processor drop everything and run `onPress()` the moment pin 4 falls. That function raises pin 6, the echo, and stores the time.

### Exercise 2.2: The scope keeps score

1. Press **Default**. Fit the hook tips. CH1 on LAMP, CH2 on BTN, CH3 on FAST, each ground clip on a GND wire.
2. Switch on CH1, CH2 and CH3, all at 2 V/div. With the **position** knobs, put CH1 in the top third of the screen, CH2 in the middle and CH3 at the bottom.
3. Set 50 ms/div.
4. Press the trigger **Setup** key. Set Type: Edge, Source: C1, Slope: Rising. Push the **level** knob for 50 %.
5. Turn the horizontal **position** knob until the trigger point is one division from the left edge. Now nine divisions, 450 ms, lie after the lamp edge.
6. Press **Normal**. The scope shows a new picture each time the lamp lights and keeps it until the next.
7. Play a round. Lamp, button and echo appear, as in the drawing.
8. Press **Cursors** and choose the X cursors. Put X1 on the lamp's rising edge and X2 on the button's first falling edge. ΔX is your reaction time.
9. Compare ΔX with the time in the Serial Monitor.

**Test:** the two numbers agree within 1 ms. Two instruments that share nothing but a ground wire measured the same event.

> **Tip:** After a few rounds press **Run/Stop**, open Analysis > History and switch its list on. Every round is still there, with a time label. Step back to your best one.

### Exercise 2.3: The Teensy's turn

How long does the Teensy take from your press to its echo?

1. Set the trigger to Source: C2, Slope: Falling. Push the **level** knob.
2. Set 100 ns/div and push the horizontal **position** knob to centre the trigger point.
3. Switch off CH1: fewer channels, more samples per second.
4. Play a round. The button's falling edge is at the centre, and the echo rises shortly after it.
5. Press **Measure**. Among the delay measurements, set Source A to C2 and Source B to C3, and add FFFR: the time from the first falling edge of A to the first rising edge of B.
6. Switch on Statistics and play ten rounds. Write down the minimum, mean and maximum.
7. Divide your best reaction time by the Teensy's mean.

**Test:** your log has the Teensy's reaction time and its spread, and the ratio. Expect the Teensy to win by a factor of several hundred thousand or more.

The spread is real: sometimes the processor is in the middle of another interrupt when you press. [Oscilloscope Exercise 3.4](../sds804x-hd/README.md#exercise-34-interrupt-latency) measures the same thing on the ESP32; compare the two boards if you have both.

### Exercise 2.4: The bounce in your press

1. Keep the trigger on C2, falling. Set 200 µs/div and move the trigger point two divisions from the left.
2. Play a few rounds and look at CH2 only. Many presses show the button bouncing between high and low before it settles.
3. Look at CH3: the echo rises once. `onPress()` ignores every edge after the first.

**Test:** you have seen at least one press with bounce. [Teensy Exercise 1.2](../teensy41/README.md#exercise-12-read-a-button-and-meet-bounce) counts these bounces in software; here you see them.

## Lesson 3: Hide and seek

**Goal:** find rare faults with triggers that describe them. **Time:** 1.5 hours. **Pass:** in all three rounds you found what was hidden and how often it comes, before the reveal.

**Teensy shows off:** one odd pulse among thousands of good ones, placed exactly, down to a few hundred nanoseconds wide.

**Scope shows off:** triggers that ignore the good pulses and wait for the odd one, History to look back, and Search to mark every find in a long capture.

![Three things hidden in a pulse train and the trigger that finds each](diagrams/05-hide-seek.svg)

The three hiding places. An Edge trigger shows all pulses on top of each other, and the odd one flashes by too quickly to see. The cure is always the same: say what makes it different, and trigger on that.

### Exercise 3.1: The pulse train

```cpp hide_and_seek.ino
// Hide and seek: a 10 kHz pulse train on the MIX node (pins 8 and 9 through 1 kOhm each).
// Now and then one pulse is different. Serial Monitor:
//   1  hide a short pulse      2  hide a missing pulse      3  hide a half-height pulse
//   r  reveal what was hidden
const int PIN_A = 8, PIN_B = 9;
IntervalTimer pulseTimer;

volatile int hideMode = 1;          // 1 short, 2 missing, 3 runt
volatile uint32_t every = 5000;     // every Nth pulse is the odd one
volatile uint32_t shortNs = 500;
volatile uint32_t pulseCount = 0;

void pulse() {                      // called every 100 us
  bool odd = (++pulseCount % every) == 0;
  if (odd && hideMode == 2) return;                 // missing: do nothing
  digitalWriteFast(PIN_A, HIGH);
  if (!(odd && hideMode == 3)) digitalWriteFast(PIN_B, HIGH);   // runt: only one pin
  if (odd && hideMode == 1) delayNanoseconds(shortNs);
  else delayMicroseconds(10);
  digitalWriteFast(PIN_A, LOW);
  digitalWriteFast(PIN_B, LOW);
}

void hide(int mode) {
  noInterrupts();
  hideMode = mode;
  every = random(2000, 20001);                      // 0.2 s to 2 s apart
  shortNs = 100 * random(2, 21);                    // 200 ns to 2000 ns
  pulseCount = 0;
  interrupts();
  Serial.printf("Round %d: something is hidden. Find it, then send r.\n", mode);
}

void reveal() {
  const char *what[] = { "", "a short pulse", "a missing pulse", "a half-height pulse" };
  Serial.printf("Hidden: %s, once every %.1f ms.\n", what[hideMode], every * 0.1);
  if (hideMode == 1) Serial.printf("I asked for %lu ns; the scope knows better.\n", shortNs);
}

void setup() {
  pinMode(PIN_A, OUTPUT);
  pinMode(PIN_B, OUTPUT);
  Serial.begin(9600);
  while (!Serial && millis() < 4000) { }
  randomSeed(micros());
  pulseTimer.begin(pulse, 100);
  Serial.println("Hide and seek. Send 1, 2 or 3 to hide something, r to reveal.");
  hide(1);
}

void loop() {
  if (!Serial.available()) return;
  char c = Serial.read();
  if (c >= '1' && c <= '3') { randomSeed(micros()); hide(c - '0'); }
  if (c == 'r') reveal();
}
```

1. Upload the sketch. It starts round 1.
2. Press **Default**. CH1 on MIX with the hook tip, ground clip on GND. Only CH1 on.
3. Set 1 V/div and 20 µs/div. Push the trigger **level** knob.
4. You see 3.3 V pulses, 10 µs wide, every 100 µs. Measure +Width and Period to confirm.
5. Watch for a minute. Somewhere in there is a pulse that is too short. You will not see it.

Pins 8 and 9 each drive the MIX row through 1 kΩ. When both are high, MIX is at 3.3 V; both low, 0 V; one high and one low, half way: 1.65 V. That is how round 3 makes a half-height pulse.

### Exercise 3.2: Round 1, the short pulse

1. Press the trigger **Setup** key. Set Type: Pulse, Source: C1, Polarity: Positive.
2. Set Limit Range to less than a time value (<=) and the time to 5 µs.
3. Press **Normal**. Set 500 ns/div.
4. The picture now changes only now and then, and every picture shows a narrow pulse.
5. In **Measure**, add +Width. Write it on the score sheet.
6. Let the scope collect ten or more pictures, then press **Run/Stop**.
7. Open Analysis > History and switch its list on. Each frame has a time label. The difference between two neighbouring frames is how often the short pulse comes. Write it on the score sheet.
8. Send `r`. Compare.

**Test:** your rate agrees with the reveal within a few percent. Your width will be a little *longer* than the number the Teensy asked for: `delayNanoseconds()` cannot count the time the pin writes themselves take. The scope's number is the true one. The detective knows the crime better than the culprit does.

### Exercise 3.3: Round 2, the missing pulse

A missing pulse has no shape to trigger on. What is different is the gap: 200 µs from one rising edge to the next, where it should be 100 µs.

1. Send `2`. Switch History off and press **Run/Stop** to run again.
2. Set the trigger Type to Interval, Source: C1, Slope: Rising.
3. Set Limit Range to greater than a time value (>=) and the time to 150 µs.
4. Set 50 µs/div. Each picture shows the hole in the train.
5. Now find the rate another way. Set 200 ms/div, so the screen holds 2 s, and press **Single**.
6. Check the sample rate in the timebase box: it must still be several megasamples per second, or the 10 µs pulses fall between the samples.
7. Open Analysis > Search and switch it on. Set the type to Interval, Slope: Rising, Limit Range greater than (>=) 150 µs. Or use Copy from Trigger.
8. The scope marks every gap in the capture. Switch on the event list and read the time between two marks.
9. Write the rate on the score sheet, then send `r`.

**Test:** the rate agrees with the reveal. If Search finds nothing, capture again: at the slowest rates only one gap may fall inside 2 s, and you need two.

### Exercise 3.4: Round 3, the half-height pulse

1. Send `3`. Switch Search off, set 20 µs/div and press **Normal**.
2. Set the trigger Type to Runt, Source: C1, Polarity: Positive.
3. The Runt trigger has two levels. Turn the **level** knob to set one, push it to switch to the other. Set the lower level to about 0.8 V and the upper level to about 2.5 V.
4. If the trigger has a Limit Range for the runt's width, set it so that a 10 µs pulse qualifies, for example less than 20 µs.
5. Each picture shows a pulse that reaches 1.65 V and gives up.
6. Measure its height with the Y cursors.
7. Find the rate with History or Search, whichever you liked better. Search has a Runt type too.
8. Write height and rate on the score sheet, then send `r`.

**Test:** the height is half of the normal pulses within a few percent, and the rate agrees with the reveal.

> **Note:** A runt on a real bus means two outputs are fighting over one wire, or a driver is too weak. The pulse-width trick of round 1 is the one you will use most: [oscilloscope Exercise 3.3](../sds804x-hd/README.md#exercise-33-pulse-width-trigger-find-the-glitch) has another go at it. [Trigger Hands-On Lesson 5](../trigger/README.md#lesson-5-triggers-that-describe-a-fault) explains each of these triggers step by step, with the moment at which it fires.

## Lesson 4: Draw on the scope

**Goal:** make analog voltages from digital pins, and plot one against the other. **Time:** 1.5 hours. **Pass:** a heart on the screen in XY mode, and the PWM ripple on X measured in millivolts.

**Teensy shows off:** PWM fast enough to stand in for the analog output it does not have, and enough arithmetic speed to compute a heart with sines and cosines while you wait.

**Scope shows off:** XY mode, and 12 bits of resolution to look at a few millivolts of ripple riding on a volt of signal.

### How two digital pins draw

A PWM pin is only ever at 0 V or 3.3 V, but its *average* is the duty cycle times 3.3 V. A resistor and a capacitor, an RC low-pass filter, keep the average and remove most of the switching. The filters on X and Y have a corner frequency of 1 / (2π × 10 kΩ × 4.7 nF) ≈ 3.4 kHz. The sketch runs the PWM at 585.9 kHz, 170 times above the corner, so little of it is left; and it changes the duty cycle 20,000 times a second to move the voltage along the picture.

![Two signals against time and against each other in XY mode](diagrams/06-xy.svg)

Left, what the scope normally shows: X and Y against time. Right, XY mode: each sample becomes a dot at (C1, C2). A sine on X and the same sine a quarter of a cycle later on Y make a circle.

### Exercise 4.1: Two sines

```cpp xy_draw.ino
// Draw on the scope: pins 2 and 3 make two voltages (PWM through RC filters) that the
// scope plots against each other in XY mode. Serial Monitor:
//   c circle   8 figure of eight   l Lissajous 3:2   h heart   q square   p park in the centre
#include <math.h>
const int X_PIN = 2, Y_PIN = 3;
const int POINTS = 256;
uint8_t xs[POINTS], ys[POINTS];
volatile int point = 0;
IntervalTimer drawTimer;

void nextPoint() {                  // 20 000 points a second: 78 pictures a second
  analogWrite(X_PIN, xs[point]);
  analogWrite(Y_PIN, ys[point]);
  point = (point + 1) % POINTS;
}

void shape(char which) {
  for (int i = 0; i < POINTS; i++) {
    float t = 2 * M_PI * i / POINTS, x = 0, y = 0;   // -1 to 1; p leaves both at 0
    if (which == 'c') { x = cosf(t); y = sinf(t); }
    if (which == '8') { x = sinf(t); y = sinf(2 * t); }
    if (which == 'l') { x = sinf(3 * t); y = sinf(2 * t); }
    if (which == 'h') {
      x = powf(sinf(t), 3);
      y = (13 * cosf(t) - 5 * cosf(2 * t) - 2 * cosf(3 * t) - cosf(4 * t) + 2.5f) / 14.5f;
    }
    if (which == 'q') {
      float s = 4.0f * i / POINTS;                   // four sides
      if (s < 1) { x = 2 * s - 1; y = -1; }
      else if (s < 2) { x = 1; y = 2 * (s - 1) - 1; }
      else if (s < 3) { x = 1 - 2 * (s - 2); y = 1; }
      else { x = -1; y = 1 - 2 * (s - 3); }
    }
    noInterrupts();
    xs[i] = 128 + 100 * x;                           // 0.36 V to 2.94 V
    ys[i] = 128 + 100 * y;
    interrupts();
  }
}

void setup() {
  analogWriteFrequency(X_PIN, 585937.5);             // 8-bit PWM at its ideal frequency;
  analogWriteFrequency(Y_PIN, 585937.5);             // pins 2 and 3 share one timer
  shape('c');
  drawTimer.begin(nextPoint, 50);
  Serial.begin(9600);
  while (!Serial && millis() < 4000) { }
  Serial.println("Draw: c circle, 8 figure of eight, l Lissajous, h heart, q square, p park");
}

void loop() {
  if (!Serial.available()) return;
  char c = Serial.read();
  if (strchr("c8lhqp", c) && c) { shape(c); Serial.printf("Drawing %c\n", c); }
}
```

1. Upload the sketch. It starts with the circle.
2. Press **Default**. CH1 on X, CH2 on Y, ground clips on GND. XY mode uses C1 across and C2 up, so these two channels it must be.
3. Set both channels to 500 mV/div. Touch each channel's descriptor box and switch its bandwidth limit to 20 MHz.
4. Turn each **position** knob until the channel's 0 V marker is three divisions below the centre. The signals swing around 1.65 V, so they are now centred.
5. Set 2 ms/div and trigger on C1, rising.
6. You see two sine waves, the lower one a quarter of a cycle behind the upper.
7. Measure the Frequency of C1. One picture is 256 points at 20,000 points a second: 78.1 Hz.

**Test:** two clean sines at 78.1 Hz, each about 2.6 V from bottom to top.

### Exercise 4.2: XY mode

1. Touch Acquire > Menu to open the Acquire dialog. Switch XY mode on.
2. A circle. If it is an ellipse, the two channels are not at the same V/div.
3. In the Serial Monitor send `8`, then `l` (a small L), then `h`, then `q`.
4. Take a screenshot of the heart. You have earned it.
5. Pull the jumper wire out of row Y while the heart is showing, and put it back. Without Y the picture collapses into a line: a drawing needs both.

**Test:** circle, figure of eight, Lissajous figure, heart and square, each recognisable.

### Exercise 4.3: Why the square has round corners

1. Send `q` and look closely at the corners. They are rounded, and the sides may bow a little.
2. Switch XY mode off. At 2 ms/div, X is a slope up, a flat top, a slope down and a flat bottom, and each change of direction is smoothed.
3. That smoothing is the filter. Its time constant is 10 kΩ × 4.7 nF = 47 µs, about as long as one point of the picture lasts (50 µs). The voltage is always a little behind.
4. In the sketch, change `drawTimer.begin(nextPoint, 50)` to `drawTimer.begin(nextPoint, 400)` and upload.
5. Switch XY mode on and send `q`. The corners are sharp now, but the picture is redrawn only 10 times a second and flickers.

**Test:** you can state the trade-off in one sentence: a filter slow enough to hide the PWM also slows the drawing. Set the timer back to 50.

### Exercise 4.4: What is left of the PWM

1. Send `p`. Both outputs now park at the centre: a steady 50 % duty cycle. In XY mode the picture shrinks to a dot.
2. Switch XY mode off. Switch CH2 off.
3. Touch the C1 descriptor box and set the bandwidth limit back to Full.
4. Touch the offset value in the same box and type −1.65 V on the keypad. The trace sits on the centre line.
5. Set 20 mV/div and 1 µs/div.
6. The "steady" voltage is a small, fast triangle wave: the remains of the 585.9 kHz PWM. Measure its Pk-Pk and its Period.
7. Switch XY mode on again and look at the dot at 20 mV/div on both channels. It is a small smudge, for the same reason.

**Test:** the ripple's period is about 1.7 µs (1 ÷ 585.9 kHz), and its size, in millivolts, is in your log. That ripple is the price of making an analog voltage out of a digital pin; a slower filter makes it smaller and the drawing rounder.

> **Tip:** [Oscilloscope Exercise 4.2](../sds804x-hd/README.md#exercise-42-filter-a-pwm-into-a-dc-level) does the same sum for a slow PWM, where the ripple is easy to see, and [Teensy Exercise 2.4](../teensy41/README.md#exercise-24-fade-an-led-with-pwm) explains PWM from the start.

## Lesson 5: The Teensy plays oscilloscope

**Goal:** understand sampling by watching a bad oscilloscope next to a good one. **Time:** 1 hour. **Pass:** before the Teensy reports a false frequency, you have predicted it.

**Teensy shows off:** it makes a sine, samples it with its own analog input, measures it and draws it, all at once.

**Scope shows off:** the same measurement with 200,000 times the sample rate, and no lies.

Both instruments have a 12-bit analog-to-digital converter. The difference is speed and memory:

| | Teensy 4.1 in this sketch | SDS804X HD |
| --- | --- | --- |
| Sample rate | 10 kSa/s | up to 2 GSa/s |
| Resolution | 12 bit, of which about 10 are quiet | 12 bit |
| Memory per capture | 2000 samples | up to 50 Mpts |
| Input range | 0 to 3.3 V, and no further | millivolts to hundreds of volts with a 10× probe |
| Screen | 64 × 12 characters | 1024 × 600 pixels |

The Teensy's converter can run much faster than 10 kSa/s. The sketch keeps it slow on purpose, so that the limit is easy to reach.

### Exercise 5.1: Two opinions

```cpp tiny_scope.ino
// The Teensy plays oscilloscope. Pin 2 makes a sine (PWM through the RC filter, node X);
// pin 14 (A0) samples it 10 000 times a second, and the Serial Monitor shows the trace.
// Type a frequency in Hz (10 to 15000) to change the sine.
#include <math.h>
const int X_PIN = 2;
const int SAMPLES = 2000;                 // 0.2 s at 10 kSa/s
const float SAMPLE_RATE = 10000.0;

uint8_t sine[256];
volatile uint32_t phase = 0, phaseStep = 0;
volatile uint16_t samples[SAMPLES];
volatile int sampleIndex = SAMPLES;       // SAMPLES = not capturing
volatile int tick = 0;
IntervalTimer timer;

void onTick() {                           // 40 000 times a second
  phase += phaseStep;
  analogWrite(X_PIN, sine[phase >> 24]);
  if (++tick < 4) return;                 // every 4th tick: one ADC sample
  tick = 0;
  if (sampleIndex < SAMPLES) samples[sampleIndex++] = analogRead(A0);
}

void setFrequency(float hz) {
  phaseStep = (uint32_t)(hz * 4294967296.0 / 40000.0);
  Serial.printf("\nSine: %.1f Hz\n", hz);
}

void setup() {
  for (int i = 0; i < 256; i++) sine[i] = 128 + 100 * sinf(2 * M_PI * i / 256);
  analogWriteFrequency(X_PIN, 585937.5);
  analogReadResolution(12);               // 0 to 4095
  analogReadAveraging(1);                 // one conversion per sample: fast
  Serial.begin(9600);
  while (!Serial && millis() < 4000) { }
  setFrequency(100);
  timer.begin(onTick, 25);
}

void loop() {
  if (Serial.available()) {
    float hz = Serial.parseFloat();
    while (Serial.available()) Serial.read();
    if (hz >= 10 && hz <= 15000) setFrequency(hz);
  }

  sampleIndex = 0;                        // start a capture and wait for it
  while (sampleIndex < SAMPLES) { }

  int lo = 4095, hi = 0;
  for (int i = 0; i < SAMPLES; i++) {
    lo = min(lo, (int)samples[i]);
    hi = max(hi, (int)samples[i]);
  }
  int mid = (lo + hi) / 2, hyst = (hi - lo) / 8 + 1;

  // Count rising crossings of the middle, with hysteresis; remember the first and last.
  int crossings = 0, first = -1, last = -1;
  bool below = samples[0] < mid;
  for (int i = 1; i < SAMPLES; i++) {
    if (below && samples[i] > mid + hyst) {
      below = false;
      if (first < 0) first = i;
      last = i;
      crossings++;
    } else if (!below && samples[i] < mid - hyst) below = true;
  }

  // Draw 64 columns by 12 rows, starting at the first crossing (the "trigger").
  int start = (first >= 0 && first < SAMPLES - 256) ? first : 0;
  for (int row = 11; row >= 0; row--) {
    char line[65];
    for (int col = 0; col < 64; col++) {
      int v = samples[start + col * 4];
      line[col] = ((v - lo) * 12 / (hi - lo + 1) == row) ? '*' : ' ';
    }
    line[64] = 0;
    Serial.println(line);
  }
  Serial.printf("Teensy scope: %.2f V peak to peak", (hi - lo) * 3.3 / 4095);
  if (crossings >= 2) Serial.printf(", %.1f Hz", (crossings - 1) * SAMPLE_RATE / (last - first));
  Serial.println("   (25.6 ms across)");
  delay(1500);
}
```

1. Check that the jumper from row X to pin 14 (A0) is in place.
2. Upload the sketch and open the Serial Monitor. Make the window wide enough for 64 characters.
3. Every two seconds the Teensy prints a picture made of asterisks, and under it the peak-to-peak voltage and the frequency it measured: about 2.6 V and 100 Hz.
4. Press **Default**. CH1 on X, 500 mV/div, 0 V marker three divisions below the centre, bandwidth limit 20 MHz, 5 ms/div. Trigger on C1.
5. In **Measure**, add Frequency and Pk-Pk.
6. Compare the two instruments.

**Test:** both say 100 Hz, and their voltages agree within about 5 %. The Teensy's picture is rough, but it is the same sine.

### Exercise 5.2: Push it

1. Type `1000`. Both instruments say 1 kHz. The Teensy's picture now has only ten samples per cycle and looks ragged.
2. Type `3000`. The scope's amplitude has dropped: the RC filter on X is doing its job at 3 kHz. Both still agree on the frequency.
3. Now predict. The Teensy takes 10,000 samples a second. What will it report for a 9900 Hz sine? Write your guess in the log.
4. Type `9900`.
5. The scope shows a small 9.9 kHz sine. The Teensy reports about 100 Hz and draws a slow, smooth wave that does not exist.

![A 9 kHz sine sampled at 10 kSa/s looks like 1 kHz](diagrams/07-alias.svg)

Aliasing. When a signal is faster than half the sample rate, the samples still join up into a wave, but a slower, false one, at the difference between the signal and the sample rate.

6. Type `9000`, then `7000`, then `5100`. Predict each answer first: 10,000 minus the frequency.
7. Type `10000`. Predict first. Every sample lands on the same point of the cycle.

**Test:** your predictions matched the Teensy's reports. Half the sample rate, here 5 kHz, is the Nyquist limit: below it the samples tell the truth, above it they lie, and nothing in the samples shows which.

### Exercise 5.3: The detective can be fooled too

The scope is not immune; its limit is just much further away, and it moves when you change the timebase.

1. Keep `9900` running. On the scope, press **Acquire** and set the maximum memory depth to its smallest value.
2. Turn the timebase slower, one step at a time, and watch the sample rate in the timebase box.
3. When the sample rate falls below 19.8 kSa/s, twice the signal, the scope draws a slow false sine as well.
4. Set the memory depth back to its maximum.

**Test:** you made both instruments tell the same lie, and you know which number on the scope's screen to check before believing a trace: the sample rate. [Oscilloscope Exercise 2.4](../sds804x-hd/README.md#exercise-24-make-an-alias-on-purpose) goes further, with Peak Detect.

## Lesson 6: Secret messages

**Goal:** read serial data with the scope: first by hand, then with the decoder. **Time:** 1.5 hours. **Pass:** both secret words and both speeds on your score sheet, correct, before the reveal.

**Teensy shows off:** two of its many serial ports talking at once, at speeds it picks itself.

**Scope shows off:** four channels, UART and SPI decoding, and triggering on a single letter.

![The letter K as a UART frame and as an SPI byte](diagrams/08-messages.svg)

The same letter on the two buses of this lesson. Text travels as ASCII codes: K is 4B in hexadecimal. Card D has the alphabet.

### Exercise 6.1: The sketch

```cpp secret_agent.ino
// Secret messages: one word on Serial1 (pin 1) at a secret baud rate, another on SPI
// (CS 10, MOSI 11, SCK 13) at a secret clock rate, ten times a second.
// Serial Monitor: n for new secrets, r to reveal them.
#include <SPI.h>
const int CS_PIN = 10;
const char *WORDS[] = { "PLATYPUS", "MARZIPAN", "BANJO", "KUMQUAT", "WOMBAT", "ZEPPELIN",
                        "PICKLE", "TROMBONE", "GIRAFFE", "NOODLE", "WALRUS", "BISCUIT" };
const uint32_t BAUDS[] = { 9600, 19200, 38400, 57600, 115200 };
const uint32_t CLOCKS[] = { 250000, 500000, 1000000, 2000000 };

const char *uartWord, *spiWord;
uint32_t baud, spiClock;
elapsedMillis sinceSend;

void newSecrets() {
  randomSeed(micros());
  uartWord = WORDS[random(12)];
  do { spiWord = WORDS[random(12)]; } while (spiWord == uartWord);
  baud = BAUDS[random(5)];
  spiClock = CLOCKS[random(4)];
  Serial1.end();
  Serial1.begin(baud);
  Serial.println("New secrets on pin 1 (UART) and pins 10, 11, 13 (SPI). Send r to reveal.");
}

void setup() {
  pinMode(CS_PIN, OUTPUT);
  digitalWriteFast(CS_PIN, HIGH);
  SPI.begin();
  Serial.begin(9600);
  while (!Serial && millis() < 4000) { }
  newSecrets();
}

void loop() {
  if (sinceSend >= 100) {
    sinceSend -= 100;
    Serial1.print(uartWord);
    SPI.beginTransaction(SPISettings(spiClock, MSBFIRST, SPI_MODE0));
    digitalWriteFast(CS_PIN, LOW);
    for (const char *p = spiWord; *p; p++) SPI.transfer(*p);
    digitalWriteFast(CS_PIN, HIGH);
    SPI.endTransaction();
  }
  if (Serial.available()) {
    char c = Serial.read();
    if (c == 'n') newSecrets();
    if (c == 'r') Serial.printf("UART: %s at %lu baud. SPI: %s at %lu Hz.\n",
                                uartWord, baud, spiWord, spiClock);
  }
}
```

1. Upload the sketch and open the Serial Monitor.
2. Press **Default**. Connect CH1 to UART, CH2 to SCK, CH3 to MOSI and CH4 to CS, with at least two ground clips on GND wires and the others tucked away.
3. Switch on all four channels at 2 V/div and spread them over the screen from top to bottom with the **position** knobs.

### Exercise 6.2: Break the UART by hand

A UART line rests high. Each byte starts with a low start bit, then eight data bits, lowest first, then a high stop bit. There is no clock wire: both ends must know the speed, the baud rate. You do not know it. But the narrowest pulse on the line is one bit long.

1. Trigger: Edge, Source: C1, Slope: Falling, **Normal**. Set 500 µs/div.
2. Ten times a second a burst appears on CH1. Press **Run/Stop** to freeze one.
3. Press **Zoom** and zoom in on the burst until you can see single bits.
4. With the X cursors, measure the narrowest low or high pulse you can find.
5. The baud rate is 1 ÷ that time. Pick the nearest standard rate from Card D and write it on the score sheet.
6. Read the first byte by hand: after the start bit, eight bits, each one bit time wide, lowest bit first. Turn it into a letter with Card D.

**Test:** you have a baud rate and one letter without help from the decoder.

### Exercise 6.3: Let the scope read

1. Leave Zoom. Press **Run/Stop** to run again.
2. Touch Analysis > Decode. Choose Bus 1 and the protocol UART.
3. In the signal settings, set RX to C1 with a threshold of 1.6 V.
4. In the bus configuration, set your baud rate, Data Length 8, Parity Check None, 1 stop bit, idle level High, bit order LSB.
5. Switch the bus display and the result list on. The bytes appear under the trace and in the list.
6. If the scope shows hexadecimal codes, look in the decode dialog for a display format setting and choose ASCII; if you find none in your firmware, translate with Card D.
7. Write the word on the score sheet.
8. Set the decoder to a wrong baud rate and look: rubbish. Set it back.
9. Set the trigger Type to Serial, protocol UART, Trigger Condition Data, and the value to the code of the word's first letter. The scope now triggers on that letter.

**Test:** a word, readable, and it starts with the letter you found by hand.

### Exercise 6.4: SPI, the bus with its own clock

SPI uses three wires here. CS goes low to say "a message starts". SCK ticks once per bit. MOSI carries the data, highest bit first, and is read at each rising edge of SCK. Because the clock travels with the data, the scope needs no speed setting, but you can still measure it.

1. Set the trigger back to Edge, Source: C4, Slope: Falling. Set 20 µs/div.
2. Each picture shows CS low, a row of clock bursts on SCK, and data on MOSI.
3. Zoom in on one burst. Measure one clock period with the X cursors. The clock rate is 1 ÷ that. Write it on the score sheet.
4. Count the clock pulses in one burst: eight. One burst is one letter.
5. Read the first letter by hand: note MOSI at each of the eight rising clock edges, left to right, and look the code up on Card D.
6. Touch Analysis > Decode, Bus 2, protocol SPI.
7. Set CLK to C2 with Edge Select Rising, MOSI to C3, and CS to C4 with CS Type Active Low. Set all thresholds to 1.6 V.
8. Set Data Length 8 and Bit Order MSB.
9. Read the word from the decode and write it on the score sheet.
10. Send `r`.

**Test:** two words and two speeds, all four right. Send `n` for new secrets and play again until that is easy.

> **Tip:** The same method opens any serial bus. [Oscilloscope Lesson 8](../sds804x-hd/README.md#lesson-8-serial-buses) adds I2C and CAN, and [Teensy Lesson 6](../teensy41/README.md#lesson-6-talking-to-other-things) builds the devices to listen to.

## Lesson 7: Sound you can see

**Goal:** look at sound in time and in frequency. **Time:** 1 hour. **Pass:** the three notes of a mystery chord, named from the FFT, before the reveal.

**Teensy shows off:** its Audio library, a software synthesiser that computes 44,100 samples a second in the background, and MQS, which turns that into sound on an ordinary pin.

**Scope shows off:** the FFT, which takes a waveform apart into the sine waves it is made of.

![Spectra of a sine, a square wave, a sawtooth and a chord](diagrams/09-spectrum.svg)

What the FFT shows for each sound in this lesson. One bar per sine wave: across is frequency, up is strength.

### Exercise 7.1: One note, three voices

```cpp mystery_chord.ino
// Sound you can see: the Audio library plays through MQS on pin 12 (and 10).
// Serial Monitor: s sine, q square, w sawtooth (all 440 Hz), c a mystery chord of
// three notes, r reveal the chord.
#include <Audio.h>

AudioSynthWaveform osc1, osc2, osc3;
AudioMixer4        mixer;
AudioOutputMQS     mqs;
AudioConnection    c1(osc1, 0, mixer, 0);
AudioConnection    c2(osc2, 0, mixer, 1);
AudioConnection    c3(osc3, 0, mixer, 2);
AudioConnection    c4(mixer, 0, mqs, 0);
AudioConnection    c5(mixer, 0, mqs, 1);

const char *NAMES[] = { "C4", "D4", "E4", "F4", "G4", "A4", "B4", "C5",
                        "D5", "E5", "F5", "G5", "A5", "B5", "C6" };
const float HZ[] = { 261.63, 293.66, 329.63, 349.23, 392.00, 440.00, 493.88, 523.25,
                     587.33, 659.25, 698.46, 783.99, 880.00, 987.77, 1046.50 };
int chord[3] = { 0, 2, 4 };

void single(short waveform) {
  osc1.begin(0.8, 440, waveform);
  osc2.amplitude(0);
  osc3.amplitude(0);
}

void mysteryChord() {
  randomSeed(micros());
  chord[0] = random(15);
  do { chord[1] = random(15); } while (chord[1] == chord[0]);
  do { chord[2] = random(15); } while (chord[2] == chord[0] || chord[2] == chord[1]);
  osc1.begin(0.3, HZ[chord[0]], WAVEFORM_SINE);
  osc2.begin(0.3, HZ[chord[1]], WAVEFORM_SINE);
  osc3.begin(0.3, HZ[chord[2]], WAVEFORM_SINE);
  Serial.println("Three notes are playing. Which? Send r to reveal.");
}

void setup() {
  AudioMemory(12);
  single(WAVEFORM_SINE);
  Serial.begin(9600);
  while (!Serial && millis() < 4000) { }
  Serial.println("s sine, q square, w sawtooth, c mystery chord, r reveal");
}

void loop() {
  if (!Serial.available()) return;
  char c = Serial.read();
  if (c == 's') single(WAVEFORM_SINE);
  if (c == 'q') single(WAVEFORM_SQUARE);
  if (c == 'w') single(WAVEFORM_SAWTOOTH);
  if (c == 'c') mysteryChord();
  if (c == 'r') Serial.printf("The chord: %s (%.1f Hz), %s (%.1f Hz), %s (%.1f Hz)\n",
                              NAMES[chord[0]], HZ[chord[0]], NAMES[chord[1]], HZ[chord[1]],
                              NAMES[chord[2]], HZ[chord[2]]);
}
```

1. Upload the sketch. It plays a 440 Hz sine: the note A4, the one orchestras tune to.
2. Press **Default**. CH1 on SND, ground clip on GND. Only CH1 on.
3. Set 500 mV/div, 0 V marker three divisions below the centre, bandwidth limit 20 MHz, 1 ms/div. Trigger on C1.
4. A sine, a little fuzzy. Measure its Frequency: 440 Hz.
5. Send `q`. A square wave, with slightly rounded edges from the filter.
6. Send `w`. A sawtooth: a ramp and a sudden drop.
7. If you have speakers wired as in the Teensy course, listen to all three. Same note, three different sounds.

**Test:** three shapes, all at 440 Hz. Why do they sound different if the note is the same? The next exercise shows it.

> **Note:** The fuzz is what is left of MQS itself. Move the probe to the wire on pin 12, before the filter, and you see what the pin really does: full-height pulses, far faster than the sound. The filter keeps their average. It is the idea of Lesson 4 again, done by hardware. Move the probe back to SND afterwards.

### Exercise 7.2: Take the sound apart

1. Send `s`. Set 20 ms/div: the FFT needs many cycles to tell frequencies apart.
2. Press **Math**. Create F1 with the operator FFT and the source C1.
3. Choose the Hanning window and the Split display.
4. Set the FFT's horizontal range to start at 0 Hz and end at 5 kHz.
5. Touch Tools, choose Peaks and switch the table on. The table lists the peaks it finds with their frequencies.
6. The sine has one peak, at 440 Hz. A sine is the only sound made of a single frequency.
7. Send `q`. Peaks at 440, 1320, 2200, 3080 Hz: the fundamental and its odd harmonics.
8. Send `w`. Peaks at 440, 880, 1320, 1760 Hz …: every harmonic.

**Test:** your log lists the first four peaks for each of the three voices. The harmonics are the difference you heard.

### Exercise 7.3: The mystery chord

1. Send `c`. Three sine waves play at once. In the time trace they add up to a lumpy wave that tells you little.
2. Look at the FFT: three peaks.
3. Read the three frequencies from the peaks table.
4. Find the nearest notes on Card D and write them on the score sheet.
5. Send `r`.

**Test:** three notes, all right. Send `c` again for a new chord. Two notes next to each other on the card are hard to separate; if two peaks merge, set a slower timebase, which gives the FFT finer frequency steps.

> **Tip:** [Oscilloscope Exercise 4.4](../sds804x-hd/README.md#exercise-44-harmonics-of-a-square-wave) explains the FFT settings one by one, and [Teensy Lesson 5](../teensy41/README.md#lesson-5-sound) builds a synthesiser you can play.

## Lesson 8: Capstone: the mystery box

**Goal:** use every skill of the course on signals you know nothing about. **Time:** 1.5 hours. **Pass:** at least six of the eight secrets right on the first reveal of a box.

The Teensy becomes a black box with four outputs and eight secrets. There are no steps to follow this time, only a report to fill in.

```cpp mystery_box.ino
// Mystery box: four outputs, eight secrets. Measure them all, then check your report.
//   pin 6   a PWM with a secret frequency and duty cycle
//   pin 1   a secret word on Serial1 at a secret baud rate, ten times a second
//   MIX     the 10 kHz pulse train (pins 8 and 9) with a secret fault, at a secret rate
//   X       a sine (pin 2 through its RC filter) with a secret frequency and size
// Serial Monitor: n deals a new box, r reveals the answers.
#include <math.h>
const int X_PIN = 2, PWM_PIN = 6, PIN_A = 8, PIN_B = 9;
const char *WORDS[] = { "PLATYPUS", "MARZIPAN", "BANJO", "KUMQUAT", "WOMBAT", "ZEPPELIN",
                        "PICKLE", "TROMBONE", "GIRAFFE", "NOODLE", "WALRUS", "BISCUIT" };
const uint32_t BAUDS[] = { 9600, 19200, 38400, 57600, 115200 };
const char *FAULTS[] = { "", "a short pulse", "a missing pulse", "a half-height pulse" };

uint32_t pwmHz, baud;
int dutyPercent, sineHz;
float sineVpp;
const char *secretWord;
uint8_t sine[256];
volatile uint32_t phase = 0, phaseStep = 0, pulseCount = 0, every = 5000;
volatile int fault = 1, sineAmp = 50;
IntervalTimer pulseTimer, sineTimer;
elapsedMillis sinceSend;

void pulse() {                      // every 100 us, as in hide_and_seek.ino
  bool odd = (++pulseCount % every) == 0;
  if (odd && fault == 2) return;
  digitalWriteFast(PIN_A, HIGH);
  if (!(odd && fault == 3)) digitalWriteFast(PIN_B, HIGH);
  if (odd && fault == 1) delayNanoseconds(500);
  else delayMicroseconds(10);
  digitalWriteFast(PIN_A, LOW);
  digitalWriteFast(PIN_B, LOW);
}

void sineStep() {                   // every 25 us
  phase += phaseStep;
  analogWrite(X_PIN, 128 + (sine[phase >> 24] - 128) * sineAmp / 100);
}

void deal() {
  randomSeed(micros());
  pwmHz = 100 * random(10, 501);              // 1 kHz to 50 kHz
  dutyPercent = 5 * random(2, 19);            // 10 % to 90 %
  baud = BAUDS[random(5)];
  secretWord = WORDS[random(12)];
  sineHz = 10 * random(2, 51);                // 20 Hz to 500 Hz
  int amp = 20 * random(1, 6);                // 20 to 100 PWM steps of amplitude
  sineVpp = 2 * amp * 3.3 / 256;
  analogWriteFrequency(PWM_PIN, pwmHz);
  analogWrite(PWM_PIN, (dutyPercent * 256 + 50) / 100);
  Serial1.end();
  Serial1.begin(baud);
  noInterrupts();
  fault = random(1, 4);
  every = random(2000, 20001);
  pulseCount = 0;
  sineAmp = amp;
  phaseStep = (uint32_t)(sineHz * 4294967296.0 / 40000.0);
  interrupts();
  Serial.println("A new mystery box is dealt. Fill in your report, then send r.");
}

void setup() {
  for (int i = 0; i < 256; i++) sine[i] = 128 + 100 * sinf(2 * M_PI * i / 256);
  pinMode(PIN_A, OUTPUT);
  pinMode(PIN_B, OUTPUT);
  analogWriteFrequency(X_PIN, 585937.5);
  Serial.begin(9600);
  while (!Serial && millis() < 4000) { }
  deal();
  pulseTimer.begin(pulse, 100);
  sineTimer.begin(sineStep, 25);
}

void loop() {
  if (sinceSend >= 100) {
    sinceSend -= 100;
    Serial1.print(secretWord);
  }
  if (!Serial.available()) return;
  char c = Serial.read();
  if (c == 'n') deal();
  if (c == 'r') {
    Serial.printf("1  PWM frequency     %lu Hz\n", pwmHz);
    Serial.printf("2  PWM duty cycle    %d %%\n", dutyPercent);
    Serial.printf("3  Baud rate         %lu\n", baud);
    Serial.printf("4  Word              %s\n", secretWord);
    Serial.printf("5  Fault             %s\n", FAULTS[fault]);
    Serial.printf("6  Fault comes every %.1f ms\n", every * 0.1);
    Serial.printf("7  Sine frequency    %d Hz\n", sineHz);
    Serial.printf("8  Sine size         %.2f V peak to peak\n", sineVpp);
  }
}
```

### Exercise 8.1: Open the box

1. Upload the sketch and open the Serial Monitor. It says a box has been dealt, and nothing else.
2. Connect CH1 to FAST, CH2 to UART, CH3 to MIX and CH4 to X.
3. Copy the report below into your log, or use the score sheet.
4. Measure. Take as long as you need, and use any tool of the scope. Card C lists the recipes from the earlier lessons.
5. When every line has an answer, and not before, send `r`.

| No. | Secret | Where | Counts as right |
| --- | --- | --- | --- |
| 1 | PWM frequency | FAST | within 1 % |
| 2 | PWM duty cycle | FAST | within 1 percentage point |
| 3 | Baud rate | UART | the exact standard rate |
| 4 | Word | UART | every letter |
| 5 | Kind of fault | MIX | short, missing or half-height |
| 6 | Time between faults | MIX | within 5 % |
| 7 | Sine frequency | X | within 2 % |
| 8 | Sine size, peak to peak | X | within 10 % |

**Test:** six or more right. Then send `n` for a new box and beat your score, or your time.

Hints, if you want them:

- You do not know which fault is hidden on MIX. Try the three triggers of Lesson 3 in turn; only one of them will fire.
- The sine on X is slow, as low as 20 Hz. Show at least two cycles or the measurements have nothing to work with.
- One channel at a time is fine. Switching the others off gives the one you are using more samples.

### Exercise 8.2: Play it with someone

1. Deal a box and let a friend watch the Serial Monitor while you work the scope, or the other way round.
2. Time each other from `n` to a full report.
3. Explain each measurement aloud as you make it. If you can explain it, you own it.

**Test:** a second person has seen a signal hidden, found and named. That is all an oscilloscope is for.

### Where to go next

- Change a sketch so that it hides something new: a pulse that is too *long*, two short pulses in a row, a word in lower case. Then find it.
- The games used one trigger each. The [oscilloscope course](../sds804x-hd/README.md#other-triggers-briefly) lists the rest.
- [Trigger Hands-On](../trigger/README.md) goes through the trigger from the beginning, on this breadboard: modes, trigger position, holdoff, noise, and a quiz of its own.
- Take the detective to real work: the capstone of the [oscilloscope course](../sds804x-hd/README.md#lesson-9-capstone-characterise-a-project) measures a finished project the same way.

## Troubleshooting

| Symptom | Likely cause | Fix |
| --- | --- | --- |
| The Teensy vanishes from the Mac when a ground clip goes on | The clip is on a point that is not GND | Remove it at once; clip only to the GND test wires |
| No trace at all | Channel off, trace off screen, or Normal mode with nothing to trigger on | Press the channel key; push the **position** knob; press **Auto**; or press **Default** and start again. [Trigger Hands-On Exercise 2.3](../trigger/README.md#exercise-23-the-empty-screen-and-the-way-out) is the full way out |
| Amplitude ten times too small or too large | Probe switch and channel Probe setting disagree | Set both to 10× |
| The trace rolls or smears | Trigger source or level wrong | Source = the channel with the signal; push the **level** knob |
| Fast edges ring in Lesson 1 | Long ground lead | Fit the ground spring |
| The picture in Lesson 3 never updates | Wrong round for this trigger, or the limit excludes the fault | Send 1, 2 or 3 again to match the trigger; check Polarity and Limit Range |
| Search finds nothing in a long capture | Sample rate too low for 10 µs pulses, or only one fault in the capture | Switch off unused channels; raise the memory depth; capture again |
| XY mode shows a diagonal line or a blob | X and Y on the wrong channels, or one test wire is out | X on CH1, Y on CH2; check both jumpers |
| The circle is an ellipse | The two channels have different V/div | Set both to 500 mV/div |
| The Teensy's own scope prints a flat line | The jumper from X to pin 14 is missing | Fit it |
| Decode shows rubbish | Wrong baud rate, threshold or channel | Measure the bit time again; threshold 1.6 V; check which wire is on which channel |
| SPI decode shows nothing | No falling edge of CS on the screen, or CS Type wrong | Set a slower timebase so the whole burst fits; CS Type Active Low |
| No FFT peaks in the table | Span or search threshold wrong, or too few cycles | Range 0 to 5 kHz; 20 ms/div; lower the search threshold in Tools |
| A sketch does not answer in the Serial Monitor | Wrong port, or a line ending is being sent as a command | Choose the Teensy's port; the sketches ignore line endings, so send the letter again |
| Upload hangs | The loader is waiting | Press the Program button on the Teensy once |

## Reference cards and practice log

### Card A: The playground

| Test point | Teensy pin | Parts | Games |
| --- | --- | --- | --- |
| UART | 1 (TX1) | none | 6, 8 |
| X | 2 | 10 kΩ in series, 4.7 nF to GND; jumper to 14 (A0) | 4, 5, 8 |
| Y | 3 | 10 kΩ in series, 4.7 nF to GND | 4 |
| BTN | 4 | button to GND | 2 |
| LAMP | 5 | 470 Ω and LED to GND | 0, 2 |
| FAST | 6 | none | 0, 1, 2, 8 |
| MIX | 8 and 9 | 1 kΩ from each pin to the node | 3, 8 |
| CS, MOSI, SCK | 10, 11, 13 | none | 6 |
| SND | 12 | 2.2 kΩ in series, 4.7 nF to GND | 7 |
| GND | GND | ground rail | all |

### Card B: Before every game

- [ ] Scope warmed up; probes on 10× and channels on 10X
- [ ] Every ground clip on a GND wire or tucked away; none on a signal, none on 3.3V
- [ ] Hook tips on wire ends, not on header pins
- [ ] USB unplugged while changing wiring
- [ ] Tools ▸ USB Type: Serial; CPU Speed: 600 MHz
- [ ] **Default** pressed before setting up a new game
- [ ] Answers on the score sheet *before* sending `r`

### Card C: The detective's recipes

| To find | Do |
| --- | --- |
| A steady signal | Edge trigger; push **level** for 50 %; **Measure**: Frequency, +Duty Cycle, Pk-Pk |
| A frequency to 7 digits | Analysis > Counter |
| One event (a press) | Edge trigger on the event, **Normal** or **Single**, trigger point near the left |
| Time between two channels | X cursors, or a delay measurement such as FFFR with Source A and Source B |
| A pulse that is too short | Trigger Type Pulse, Polarity Positive, Limit Range <= a time below the normal width |
| A missing pulse | Trigger Type Interval, Slope Rising, Limit Range >= 1.5 × the normal period |
| A half-height pulse | Trigger Type Runt, Polarity Positive, lower level 0.8 V, upper level 2.5 V |
| How often something happens | **Run/Stop**, then Analysis > History with its list; or a long **Single** and Analysis > Search |
| One voltage against another | C1 = X, C2 = Y, same V/div; Acquire > Menu, XY mode on |
| A baud rate | Narrowest pulse with X cursors; baud = 1 ÷ time |
| UART text | Analysis > Decode, UART: RX source, baud, 8, None, 1 stop, idle High, LSB |
| SPI text | Analysis > Decode, SPI: CLK with Edge Select Rising, MOSI, CS with Active Low; 8 bits, MSB |
| The notes in a sound | **Math**, FFT, Hanning, range 0 to 5 kHz, 20 ms/div; Tools, Peaks, table on |

### Card D: Numbers for code breakers

| Baud rate | One bit lasts |
| --- | --- |
| 9600 | 104 µs |
| 19200 | 52.1 µs |
| 38400 | 26.0 µs |
| 57600 | 17.4 µs |
| 115200 | 8.68 µs |

ASCII capital letters, in hexadecimal: A 41 · B 42 · C 43 · D 44 · E 45 · F 46 · G 47 · H 48 · I 49 · J 4A · K 4B · L 4C · M 4D · N 4E · O 4F · P 50 · Q 51 · R 52 · S 53 · T 54 · U 55 · V 56 · W 57 · X 58 · Y 59 · Z 5A

Hexadecimal digits in binary: 0 0000 · 1 0001 · 2 0010 · 3 0011 · 4 0100 · 5 0101 · 6 0110 · 7 0111 · 8 1000 · 9 1001 · A 1010 · B 1011 · C 1100 · D 1101 · E 1110 · F 1111

| Note | Hz | Note | Hz | Note | Hz |
| --- | --- | --- | --- | --- | --- |
| C4 | 261.6 | A4 | 440.0 | F5 | 698.5 |
| D4 | 293.7 | B4 | 493.9 | G5 | 784.0 |
| E4 | 329.6 | C5 | 523.3 | A5 | 880.0 |
| F4 | 349.2 | D5 | 587.3 | B5 | 987.8 |
| G4 | 392.0 | E5 | 659.3 | C6 | 1046.5 |

- **Alias frequency** when sampling too slowly: the difference between the signal and the nearest multiple of the sample rate
- **Nyquist limit:** half the sample rate
- **RC corner frequency:** 1 / (2π × R × C); 10 kΩ and 4.7 nF: 3.4 kHz
- **Scope rise time:** 0.35 ÷ bandwidth; 5 ns at 70 MHz
- **Teensy PWM:** timer clock 150 MHz; counts per cycle = 150 MHz ÷ frequency; at least 2

### Practice log

The score sheet. Write your answer first, the reveal second.

| Date | Game and round | What I measured | My answer | The reveal | Points |
| --- | --- | --- | --- | --- | --- |
| &nbsp; | | | | | |

## Sources

- PJRC, [Teensy 4.1 Development Board](https://www.pjrc.com/store/teensy41.html): processor, pin counts, ports, the 3.3 V and 4 mA limits, analog input resolution.
- PJRC, [Pulsed Output: PWM & Tone](https://www.pjrc.com/teensy/td_pulse.html): which pins share a PWM timer, default and ideal PWM frequencies (585937.5 Hz at 8 bits).
- PJRC, [IntervalTimer](https://www.pjrc.com/teensy/td_timing_IntervalTimer.html): four timers, intervals in microseconds.
- Paul Stoffregen, [Teensy 4 core library](https://github.com/PaulStoffregen/cores/tree/master/teensy4) (`pwm.c`, `core_pins.h`): how `analogWriteFrequency()` divides the bus clock, with a minimum of 2 counts; `delayNanoseconds()` and `digitalWriteFast()`. The 150 MHz bus clock at 600 MHz follows from PJRC's frequency table and is printed by `speed_trap.ino` as `F_BUS_ACTUAL`.
- Siglent, [SDS800X HD User Manual](https://www.batronix.com/files/Siglent/Oszilloskope/SDS800X-HD/4-Manuals/SDS800X_HD_UserManual_EN01A.pdf) (EN01A): XY mode in the Acquire dialog (C1 as X, C2 as Y), the Pulse, Interval and Runt triggers and their Limit Range, History and its list, Search and its types, Analysis > Decode with the UART and SPI settings, the delay measurements, the FFT tools and Analysis > Counter. Menus change between firmware versions; where your scope differs, look for the same word.
- Siglent, [SDS800X HD Data Sheet](https://www.siglenteu.com/wp-content/uploads/dlm_uploads/2024/07/SDS800X-HD_Datasheet_EN01D.pdf) (EN01D): bandwidth, sample rate, memory, resolution, timebase accuracy.
- The [Teensy 4.1](../teensy41/README.md) and [oscilloscope](../sds804x-hd/README.md) courses in this repository, for the MQS filter, the button and LED circuits, and the scope's controls.

All nine sketches compile with Teensyduino 1.62 for the Teensy 4.1. They, and the scope steps, were written from the documents above and were not run on hardware for this course: where a step gives an expected value, treat it as a prediction and write down what you measure. Not verified: the display-format setting for decoded text (Exercise 6.3), the Limit Range of the Runt trigger (Exercise 3.4), the level of the MQS output, and the behaviour of pin 6 at the top frequencies of Lesson 1.
