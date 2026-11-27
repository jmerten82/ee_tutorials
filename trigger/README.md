# Trigger Hands-On: Catch Any Signal with the SDS804X HD

*A beginner's course on the oscilloscope's trigger: what it is, why the screen is sometimes empty, and how to make the scope wait for exactly the moment you want. One Teensy 4.1 sketch on the Signal Playground breadboard makes every signal. Last updated 2026-11-27.*

**Shopping list:** see [Everything you need for all lessons](#everything-you-need-for-all-lessons). If you have built the playground of the Signal Playground course, you need nothing new.

**Printable version:** print [`trigger-course.pdf`](trigger-course.pdf). It has the whole course, high-contrast drawings, cut-out reference cards and a practice log. You can also read [`trigger-course.html`](trigger-course.html) in a browser. The drawings live in [`diagrams/`](diagrams/) as SVG, with high-contrast print versions in [`diagrams/print/`](diagrams/print/); their sources are in [`diagrams/src/`](diagrams/src/). From the repository root, `node tools/render-diagrams.mjs trigger` rebuilds the drawings and `node tools/build-course.mjs trigger` rebuilds the HTML and the PDF.

## How to use this course

The trigger is the part of an oscilloscope that beginners fight with most. You press **Normal** and the screen stays empty. You press **Auto** and the picture will not stand still. This course takes the trigger apart, one idea per lesson, until neither of those surprises you.

Every lesson works the same way:

1. The Teensy makes a signal that the trigger setting you already know **cannot** handle. You see it fail.
2. You learn the one new setting that fixes it.
3. You break it again on purpose, so that you recognise the failure next time.

You upload **one sketch**, the trigger trainer, in Lesson 0 and never upload another. The sketch has nine **stations**; you choose one by sending its number in the Serial Monitor. The breadboard is the playground from the [Signal Playground](../teensy-scope/README.md) course, unchanged.

In most stations the **lamp is your witness**. The LED on the breadboard flashes each time the rare thing happens. When the scope's picture updates in step with the lamp, your trigger is right.

| Lesson | Skill | Bench time | Pass criterion |
| --- | --- | --- | --- |
| 0 | Set up the trainer; switch stations | 30 min | All nine stations answer in the Serial Monitor, and station 1 is on the screen |
| 1 | Level, slope and source: why a picture stands still | 45 min | From **Default**, a still picture of station 1 in under a minute, and you can make it roll three different ways |
| 2 | Auto, Normal and Single: what happens while nothing happens | 1 h | You can produce the empty Normal screen on purpose and get out of it in four steps |
| 3 | The trigger position: before, after and long after the event | 45 min | The late echo measured at 40 ms after the event, at 20 µs/div |
| 4 | When the edge trigger is fooled: holdoff, noise, a better source | 1 h | The burst stands still with its first, narrowest pulse at the trigger point; the noisy sine stands still |
| 5 | Triggers that describe a fault: Pulse, Interval, Dropout, Runt | 1 h | Each of the three faults caught, with the picture updating in step with the lamp |
| 6 | Trigger on data: a UART byte | 45 min | The scope fires only on the letter X, and you have read its bits by hand |
| 7 | Capstone: name that trigger | 1 h | Four of five secret faults named, with their rate, before the reveal |

About 7 hours in total. One lesson is one session. Switch the scope on when you sit down; it needs about 20 minutes to warm up before its specifications apply.

**What you should already know.** How to upload a sketch to the Teensy and open the Serial Monitor ([Teensy Lesson 0](../teensy41/README.md#lesson-0-meet-the-board)), and how to connect and compensate a probe ([oscilloscope Lesson 0](../sds804x-hd/README.md#lesson-0-meet-the-scope)). Nothing about triggers: that is what this course is for.

**Names.** Names in **bold** are front-panel keys and knobs. Words such as Type, Limit Range and Holdoff are fields of the trigger dialog box, written as the User Manual prints them. Siglent changes menus between firmware versions; if a name here does not match your scope, look for the same word in the trigger dialog box.

### Related courses

- [Signal Playground](../teensy-scope/README.md) builds the breadboard this course uses ([its Lesson 0](../teensy-scope/README.md#lesson-0-build-the-playground)) and plays games on it. Its [reaction duel](../teensy-scope/README.md#lesson-2-reaction-duel) and [hide and seek](../teensy-scope/README.md#lesson-3-hide-and-seek) use triggers without stopping to explain them; this course is the explanation.
- [Oscilloscope Hands-On](../sds804x-hd/README.md) teaches the whole scope, with the ESP32 as its signal source. [Its Lesson 3](../sds804x-hd/README.md#lesson-3-catching-events) covers triggers in one lesson; do this course first if that lesson went too fast, or afterwards for practice.
- The [oscilloscope buying guide](../oscilloscope/README.md) explains bandwidth, sample rate and memory.
- [Teensy 4.1 Hands-On](../teensy41/README.md) teaches the board that makes the signals here. Its [IntervalTimer exercise](../teensy41/README.md#exercise-15-intervaltimer-and-interrupts) explains how the trainer keeps its timing.
- [ESP32 Hands-On](../esp32/README.md) and [Hands-On Soldering](../soldering/README.md): the other board in this repository, and the Teensy's headers if they are not soldered yet.
- For REASON's towers, triggering is how you catch the faults that matter: a servo packet in [DYNAMIXEL Hands-On](../dynamixel/README.md), a late interlock in [Safe Actuator Control](../xiao-interlock/README.md), a supply dip in [Power and USB for Multi-Board Builds](../power-usb/README.md).

## The trigger in one page

![The same signal without a trigger and with a trigger](diagrams/01-trigger-idea.svg)

Without a trigger, every picture starts somewhere else. With one, every picture is lined up on the same event.

A scope does not show a film of the signal. It takes a short recording, draws it, takes the next, draws it on top, many times a second. If each recording starts at an arbitrary moment, a repeating signal lands in a different place each time, and the screen shows a smear.

The **trigger** is the rule that says which moment each recording is built around. The scope watches the signal all the time; when the rule is met, that moment, the **trigger event**, is put at a fixed place on the screen, the **trigger point**. Every recording is lined up on its own trigger event, so a repeating signal lands in the same place every time, and the picture stands still.

Every trigger problem is one of three questions:

| Question | Setting | Lesson |
| --- | --- | --- |
| **What** is the event? | Type (Edge, Pulse, …), Source, Level, Slope | 1, 5, 6 |
| What does the scope do **while there is no event**? | Mode: **Auto**, **Normal** or **Single** | 2 |
| **Where** on the screen does the event go? | Horizontal position (trigger delay) | 3 |

Two more settings help when the first question has too many answers: **Holdoff** and **Noise Reject** (Lesson 4).

### Where the trigger lives on the SDS804X HD

- The **Setup** key in the trigger area of the front panel opens the trigger dialog box: Type, Source, Slope, Holdoff, Coupling, Noise Reject.
- The **Auto**, **Normal** and **Single** keys choose the mode.
- The trigger **level** knob sets the level; pushing it sets the level to 50 % of the signal.
- The horizontal **position** knob moves the trigger point; pushing it puts the trigger point back in the centre.
- The trigger descriptor box, among the descriptor boxes along the bottom of the screen, shows source, coupling, mode, level, type and slope. Touching it opens a quick menu with the level, the three modes and Force.

## Safety and good habits

Nothing in this course is dangerous to you: the highest voltage on the bench is the 5 V of the USB cable. It is the Teensy that needs protecting.

- **The probe ground is mains earth.** The ground clip of every probe is joined to the earth pin of the scope's mains plug, and through your Mac's charger the Teensy's GND is usually earthed too. Clip the ground to a GND test wire and to **nothing else**. A ground clip on 3.3V, or on any signal, is a short circuit through earth. [Oscilloscope course: the probe ground is mains earth](../sds804x-hd/README.md#the-probe-ground-is-mains-earth) explains it with a drawing.
- **All ground clips are the same node.** Put every clip you use on a GND wire, and tuck the spare ones away from the board.
- **3.3 V only.** No pin of the Teensy is 5 V tolerant. Nothing in the playground is connected to VIN or to 5 V. Do not add anything that is.
- **4 mA per pin.** The playground's resistors keep every pin below that. Do not replace a resistor with a wire.
- **Unplug USB before you change wiring.** This course never asks you to change it.
- **Probe wires, not pins.** Hook the probe onto the free end of a jumper wire. A probe tip slipping between two header pins shorts them.
- **No mains, no 12 V.** There is no power supply in this course other than USB. Never probe mains with this scope and these probes.

> **Warning:** If the Teensy disappears from the Mac's port list the moment you attach a ground clip, the clip is on something that is not GND. Remove it at once and look again.

## Everything you need for all lessons

Numbers in brackets are the lessons that use each item.

### Instruments

- [ ] Teensy 4.1 on the playground breadboard, with its USB data cable (0 to 7)
- [ ] Siglent SDS804X HD with two of its PB470 probes, compensated (0 to 7)
- [ ] A Mac with Arduino IDE 2 and Teensyduino, as set up in [Teensy Exercise 0.2](../teensy41/README.md#exercise-02-install-arduino-ide-2-and-teensyduino) (0)

### Parts

- [ ] The playground, built as in [Signal Playground Exercise 0.1](../teensy-scope/README.md#exercise-01-wire-it): 10 kΩ × 2, 2.2 kΩ × 1, 1 kΩ × 2, 470 Ω × 1, 4.7 nF × 3, an LED, a pushbutton and about 20 jumper wires (0)

This course uses only the test wires UART, X, BTN, LAMP, FAST, MIX and GND. The others stay where they are.

### Software (free)

- Arduino IDE 2 with Teensyduino. Leave **Tools ▸ USB Type** at **Serial** and **Tools ▸ CPU Speed** at **600 MHz**.
- The trainer sketch is printed in Lesson 0 and is also a ready-made file: [`sketches/trigger_trainer/trigger_trainer.ino`](sketches/trigger_trainer/trigger_trainer.ino).

## Lesson 0: Set up the trainer

**Goal:** have the trainer running and know how to change stations. **Time:** 30 minutes. **Pass:** every station from 1 to 9 answers in the Serial Monitor, and station 1 is on the scope's screen.

![The playground wiring and the signals of the trigger trainer](diagrams/02-playground.svg)

The playground, with what the trainer puts on each test point. If your breadboard matches the left half of this drawing, it is ready.

### Exercise 0.1: Check the playground

1. Unplug the Teensy's USB cable.
2. Compare the breadboard with the drawing, row by row. If you have not built it yet, follow [Signal Playground Exercise 0.1](../teensy-scope/README.md#exercise-01-wire-it) now.
3. Check that the test wires UART, X, BTN, LAMP, FAST and MIX carry their tape flags, and that two GND wires are free.

**Test:** with the multimeter's beeper, no beep between 3.3V and GND or between two neighbouring test wires.

### Exercise 0.2: Upload the trainer

```cpp trigger_trainer.ino
// Trigger trainer: one sketch for the whole trigger course, on the playground wiring.
// Each station makes a signal that needs a different trigger. Serial Monitor:
//   1 steady PWM on FAST         2 a rare flash on LAMP         3 a story on FAST and MIX
//   4 bursts on MIX              5 a noisy sine on X            6 a short pulse on MIX
//   7 a missing pulse on MIX     8 a half-height pulse on MIX   9 letters on UART
//   a b c  noise for station 5: none, some, a lot
//   q quiz: a secret fault on MIX        r reveal        ? this list
const int X_PIN = 2, BTN_PIN = 4, LAMP_PIN = 5, FAST_PIN = 6, MIX_A = 8, MIX_B = 9;
enum { SHORT = 1, MISSING, RUNT, LONG, EXTRA };

IntervalTimer ticker;
char station = '1';
bool quiz = false;
elapsedMillis sinceStep;                 // paces the stations that run in loop()
int letters = 0;

volatile int fault = SHORT;
volatile uint32_t every = 10000, pulseCount = 0;
volatile bool lampShows = true;          // false in the quiz: no hints
volatile bool lampLit = false;
volatile uint32_t lampAt = 0;
volatile int noise = 0, phase = 0;
uint8_t sineTable[200];

void mixHigh() { digitalWriteFast(MIX_A, HIGH); digitalWriteFast(MIX_B, HIGH); }
void mixLow()  { digitalWriteFast(MIX_A, LOW);  digitalWriteFast(MIX_B, LOW); }

void flash() {                           // lamp on now; loop() switches it off 30 ms later
  digitalWriteFast(LAMP_PIN, HIGH);
  lampAt = millis();
  lampLit = true;
}

void pulseTick() {                       // every 100 us: a 10 us pulse; every Nth is odd
  bool odd = (++pulseCount % every) == 0;
  if (odd && lampShows) flash();
  if (odd && fault == MISSING) return;
  digitalWriteFast(MIX_A, HIGH);
  if (!(odd && fault == RUNT)) digitalWriteFast(MIX_B, HIGH);   // runt: only one pin
  if (odd && fault == SHORT) delayNanoseconds(1000);
  else if (odd && fault == LONG) delayMicroseconds(30);
  else delayMicroseconds(10);
  mixLow();
  if (odd && fault == EXTRA) {           // a second pulse, 30 us after the first began
    delayMicroseconds(20);
    mixHigh();
    delayMicroseconds(10);
    mixLow();
  }
}

void burstTick() {                       // every 5 ms: five pulses, each wider than the last
  for (int i = 0; i < 5; i++) {
    mixHigh();
    delayMicroseconds(20 + 10 * i);      // 20, 30, 40, 50, 60 us wide
    mixLow();
    delayMicroseconds(80 - 10 * i);      // one pulse starts every 100 us
  }
}

void sineTick() {                        // every 100 us: 200 steps make one 50 Hz cycle
  digitalWriteFast(FAST_PIN, phase < 10);          // sync: high for the first 1 ms
  int n = noise;
  analogWrite(X_PIN, sineTable[phase] + (n ? random(-n, n + 1) : 0));
  if (++phase >= 200) phase = 0;
}

void story() {                           // three warm-up pulses, the event, a late echo
  for (int i = 0; i < 3; i++) {
    mixHigh();
    delayMicroseconds(100);
    mixLow();
    delayMicroseconds(100);
  }
  delayMicroseconds(1400);               // the event: 2 ms after the first warm-up pulse
  flash();
  digitalWriteFast(FAST_PIN, HIGH);
  delayMicroseconds(1000);
  digitalWriteFast(FAST_PIN, LOW);
  delayMicroseconds(39000);              // the echo: 40 ms after the event
  mixHigh();
  delayMicroseconds(50);
  mixLow();
}

void startFault(int f, uint32_t n, bool hints) {
  fault = f;
  every = n;
  pulseCount = 0;
  lampShows = hints;
  ticker.begin(pulseTick, 100);
}

void reveal() {
  const char *what[] = { "", "a short pulse, about 1 us instead of 10 us",
    "a missing pulse", "a half-height pulse, 1.65 V", "a long pulse, 30 us instead of 10 us",
    "an extra pulse, 30 us after the one before it" };
  switch (station) {
    case '1': Serial.println("1: FAST = 1 kHz PWM, 25 % high, for ever."); break;
    case '2': Serial.println("2: LAMP = one 30 ms flash every 3 s."); break;
    case '3': Serial.println("3: twice a second: 3 pulses on MIX, 2 ms later 1 ms high on "
                             "FAST, and 40 ms after that a 50 us echo on MIX."); break;
    case '4': Serial.println("4: MIX = a burst of 5 pulses (20 to 60 us wide, 100 us apart) "
                             "every 5 ms."); break;
    case '5': Serial.printf("5: X = 50 Hz sine with noise +-%d of 256 steps; FAST = 1 ms "
                            "sync pulse at the start of each cycle.\n", noise); break;
    case '9': Serial.println("9: UART = 9600 baud, 8N1, a random letter A to W every 20 ms; "
                             "every 100th letter is X."); break;
    default:
      Serial.printf("%c: MIX = 10 us pulses every 100 us. Hidden: %s, once every %.1f ms.\n",
                    station, what[fault], every * 0.1);
  }
}

void go(char c) {
  ticker.end();
  pinMode(FAST_PIN, OUTPUT);             // also takes pin 6 back from the PWM timer
  digitalWriteFast(FAST_PIN, LOW);
  pinMode(X_PIN, OUTPUT);
  digitalWriteFast(X_PIN, LOW);
  mixLow();
  station = c;
  quiz = (c == 'q');
  sinceStep = 0;
  switch (c) {
    case '1': analogWriteFrequency(FAST_PIN, 1000); analogWrite(FAST_PIN, 64); break;
    case '4': ticker.begin(burstTick, 5000); break;
    case '5': analogWriteFrequency(X_PIN, 585937.5); ticker.begin(sineTick, 100); break;
    case '6': startFault(SHORT, 10000, true); break;
    case '7': startFault(MISSING, 10000, true); break;
    case '8': startFault(RUNT, 10000, true); break;
    case 'q': randomSeed(micros()); startFault(random(1, 6), random(2000, 20001), false); break;
  }
  if (quiz) Serial.println("Quiz: something is hidden on MIX. Find it, then send r.");
  else reveal();
}

void help() {
  Serial.println("Stations: 1 steady  2 rare flash  3 story  4 bursts  5 noisy sine (a b c)");
  Serial.println("          6 short  7 missing  8 half-height  9 UART  q quiz  r reveal");
}

void setup() {
  pinMode(BTN_PIN, INPUT_PULLUP);
  pinMode(LAMP_PIN, OUTPUT);
  pinMode(MIX_A, OUTPUT);
  pinMode(MIX_B, OUTPUT);
  for (int i = 0; i < 200; i++) sineTable[i] = 128 + (int)(90.0f * sinf(i * 0.0314159f));
  Serial1.begin(9600);                   // pin 1, the UART test point
  Serial.begin(9600);
  while (!Serial && millis() < 4000) { }
  help();
  go('1');
}

void loop() {
  if (lampLit && millis() - lampAt >= 30) {
    digitalWriteFast(LAMP_PIN, LOW);
    lampLit = false;
  }
  if (station == '2' && sinceStep >= 3000) { sinceStep = 0; flash(); }
  if (station == '3' && sinceStep >= 500) { sinceStep = 0; story(); }
  if (station == '9' && sinceStep >= 20) {
    sinceStep = 0;
    bool x = (++letters % 100) == 0;
    if (x) flash();
    Serial1.write(x ? 'X' : (char)('A' + random(23)));
  }
  if (!Serial.available()) return;
  char c = Serial.read();
  if ((c >= '1' && c <= '9') || c == 'q') go(c);
  else if (c >= 'a' && c <= 'c') { noise = (c == 'a') ? 0 : (c == 'b') ? 12 : 32; reveal(); }
  else if (c == 'r') reveal();
  else if (c == '?') help();
}
```

1. Plug in the USB cable. Open `trigger_trainer.ino` in Arduino IDE and upload it.
2. Open the Serial Monitor. The trainer prints the list of stations and starts station 1.
3. Send `2`. The trainer answers with a line that says what station 2 does, and the lamp flashes every 3 seconds.
4. Send each number up to `9` in turn and read each answer. In stations 3 and 6 to 9 the lamp flashes.
5. Send `r`. The trainer repeats what the current station does. That answer is the truth about the signal: when a picture on the scope puzzles you, send `r` and compare.
6. Send `?` for the list, then `1` to go back to station 1.

**Test:** nine different answers. You do not have to understand the sketch to do the course.

### Exercise 0.3: Two probes

1. On the scope, press **Default**.
2. Connect the CH1 probe and switch it to 10×. Clip its ground lead to a GND test wire and hook its tip onto the FAST wire.
3. Check that the C1 descriptor box says 10X for the probe.
4. Set 1 V/div and 200 µs/div.
5. Push the trigger **level** knob. A 1 kHz signal that is high for a quarter of each cycle stands still on the screen.

**Test:** the picture stands still. *Why* pushing the knob did that is the subject of Lesson 1.

## Lesson 1: Level, slope and source

**Goal:** understand the simplest trigger, the Edge trigger, well enough to break it on purpose. **Time:** 45 minutes. **Pass:** from **Default** you get a still picture of station 1 in under a minute without **Auto Setup**, and you can make it roll in three different ways and say why each one rolls.

The Edge trigger has three settings, and they make one sentence: the event is the moment when the signal on **this channel** (Source) crosses **this voltage** (Level) in **this direction** (Slope).

Station 1 is a 1 kHz signal on FAST that jumps between 0 V and 3.3 V and is high for 0.25 ms of every 1 ms.

### Exercise 1.1: Level

1. Send `1`. Keep CH1 on FAST, 1 V/div, 200 µs/div, as at the end of Lesson 0.
2. Press the trigger **Setup** key. Check Type: Edge, Source: C1, Slope: Rising.
3. Turn the trigger **level** knob slowly clockwise. A marker moves up the right edge of the grid, and the level in the trigger descriptor box rises.
4. Keep the level between 0 V and 3.3 V. The picture does not care where: the edge of this signal is so steep that it crosses 0.5 V and 3 V at almost the same moment.
5. Turn the level above 3.3 V. The picture starts to roll.
6. Turn the level below 0 V. It rolls as well.
7. Push the **level** knob. The level jumps to the middle of the signal, about 1.65 V, and the picture stands still.

**Test:** you can say why it rolled. Above 3.3 V and below 0 V the signal never crosses the level, so there is no trigger event. The scope is in Auto mode, gives up waiting after a short time and draws anyway, each time starting at whatever moment it happened to be.

> **Note:** The level must be inside the signal with some room to spare. Siglent's data sheet gives the trigger sensitivity as 0.6 divisions: a signal smaller than that on the screen may not trigger at all. If a small signal will not trigger, make it taller with the vertical **scale** knob first.

### Exercise 1.2: Slope

1. With the level at 1.65 V, look at the centre of the screen, under the trigger point marker at the top. A rising edge is there.
2. In the trigger dialog box, set Slope: Falling. The picture jumps: now a falling edge is at the trigger point.
3. Count from the trigger point to the next rising edge: 0.75 ms, the low part of the signal.
4. Set Slope: Alternating. The scope now triggers on rising and falling edges in turn, and you see two pictures on top of each other.
5. Set Slope: Rising again.

**Test:** you can say which edge is at the trigger point for each slope, and why Alternating shows two pictures.

### Exercise 1.3: Source

1. Connect the CH2 probe to the scope, switch it to 10× and clip its ground lead to the second GND wire. Leave its tip unhooked.
2. Switch on CH2. Its trace is a flat line.
3. In the trigger dialog box, set Source: C2. The picture of CH1 rolls.
4. Look at the level in the trigger descriptor box. It is now compared with CH2's flat line, and that line never crosses it.
5. Hook the CH2 tip onto the FAST wire, next to CH1's. Push the **level** knob. Both traces stand still.
6. Take the CH2 tip off again and set Source: C1. Switch off CH2.

**Test:** you can say what the source is: the one channel the trigger watches. The scope draws every channel that is switched on, but lines them all up on events of the source only.

### Exercise 1.4: By hand from Default

1. Press **Default**. The scope forgets everything you set.
2. Without **Auto Setup**, get station 1 to stand still with a rising edge at the trigger point: check the 10X probe setting, set 1 V/div and 200 µs/div, check Source: C1, push the **level** knob.
3. Make it roll with a level that is too high. Fix it.
4. Make it roll with a level that is too low. Fix it.
5. Make it roll with the source. Fix it.

**Test:** under a minute for step 2, and three causes of a rolling picture in your log: level above the signal, level below the signal, wrong source.

## Lesson 2: Auto, Normal and Single

**Goal:** know what the scope does while there is no trigger event, and choose the mode to match the signal. **Time:** 1 hour. **Pass:** you can produce the empty screen in Normal mode on purpose, explain it, and get out of it with the four steps of Exercise 2.3.

![What Auto, Normal and Single mode draw when events are rare](diagrams/03-modes.svg)

The three modes differ only in what happens between events. With a signal that triggers many times a second, such as station 1, you cannot tell Auto from Normal.

- **Auto:** if no trigger comes within a preset time, the scope draws anyway. You always see something. That is why **Default** chooses it, and why it is the mode for finding a signal.
- **Normal:** the scope draws only when a trigger comes, and keeps the last picture until the next. If no trigger ever comes, it draws nothing. It is the mode for events that come and go.
- **Single:** the scope waits for one trigger, draws it and stops. It is the mode for an event you want to keep and study.

The User Manual names three states the scope passes through for each picture: **Arm** (it is filling its memory and cannot trigger yet), **Ready** (it is waiting for the trigger event) and **Trig'd** (the event came). This course could not check where your firmware shows these words; look near the trigger descriptor box and along the top of the screen while you do the exercises.

Station 2 lights the lamp for 30 ms once every 3 seconds. Between flashes, nothing happens for a very long time.

### Exercise 2.1: Auto and a rare event

1. Send `2`. Press **Default**. Move the CH1 tip to the LAMP wire.
2. Set 1 V/div and 10 ms/div. Check Type: Edge, Source: C1, Slope: Rising. Set the level to about 1.65 V with the **level** knob. Do not push it: with a signal that is nearly always at 0 V, the 50 % shortcut has little to work with.
3. Watch the screen and the lamp together. Each time the lamp flashes, a pulse 3 divisions wide appears with its rising edge at the trigger point.
4. A moment later the pulse is gone, and a flat line takes its place.

**Test:** you can say where the pulse went. Auto mode waited a short time for the next trigger, did not get one and drew what was there: nothing. It did so again and again, for 3 seconds.

### Exercise 2.2: Normal keeps the picture

1. Press **Normal**.
2. Wait for a flash. The pulse appears and stays.
3. Watch for the scope's states: it should say Ready between flashes and Trig'd for a moment at each flash.
4. Add the +Width measurement for C1 in **Measure**. It reads about 30 ms.
5. Pull the CH1 tip off the LAMP wire. The lamp goes on flashing, the pulse stays on the screen, and nothing updates.
6. Hook the tip onto LAMP again.

**Test:** you can say what step 5 shows. In Normal mode the picture on the screen can be old. A Normal-mode screen is a statement about the last trigger event, not about now.

### Exercise 2.3: The empty screen, and the way out

This is the most common trigger problem there is.

1. Press **Auto**. Turn the **level** knob until the level is at about 4 V, above the signal.
2. Watch for a few flashes. The scope draws flat lines, and now and then a pulse at some random place: it is no longer lined up on anything.
3. Press **Normal**.
4. Watch. The lamp flashes. The trace is gone, and the screen stays empty: not even a flat line. If your firmware leaves a frozen trace instead, that is an old picture, as in Exercise 2.2; it will never update.

The scope is not broken. Its rule says "draw when the signal rises through 4 V", the signal never does, and Normal mode does not draw without a trigger. Now get out, one step at a time:

1. **Press Auto.** A flat line appears. So the scope works, and the channel is on.
2. **Is there a signal?** In Auto, watch for a pulse at each flash. If the line never moves: check the probe, the ground clip, the station, the USB cable.
3. **Is the source right?** In the trigger dialog box, Source must be the channel the signal is on.
4. **Is the level inside the signal?** Bring the level marker to the middle of the pulse you saw in step 2.

Then press **Normal** again and wait for a flash.

**Test:** the pulse is back. Do the whole exercise once more with a different cause: leave the level at 1.65 V and set Source: C2. Then once more with Slope: Falling and the question "why is the picture different now?"

> **Tip:** The trigger descriptor box has a quick menu: touch the box. Its Force entry makes the scope take one picture now, whether the rule is met or not. In Normal mode with an empty screen, that shows you where the signal is compared with the level. The manual says there is no front-panel key for it.

### Exercise 2.4: Single, for one event

Your finger is a signal source too. The button pulls BTN from 3.3 V to 0 V when you press it.

1. Move the CH1 tip to the BTN wire. The trace is a flat line at 3.3 V.
2. Set Slope: Falling, the level to about 1.65 V, and 200 µs/div.
3. Turn the horizontal **position** knob until the trigger point is two divisions from the left edge.
4. Press **Single**. The scope waits.
5. Press the button once. One picture appears, and the scope stops: the **Run/Stop** key is red.
6. Look at the edge. Many presses show the contact bouncing between high and low for a few hundred microseconds before it stays low.
7. Press the button again. Nothing changes: the scope has stopped.
8. Press **Single** again, and press the button again. A new picture, with different bounces.

**Test:** you have two captures of two presses, and you can say why Single was the right mode: each press is different, and in Normal mode the next press, or the next bounce, would replace the picture you were looking at.

### Exercise 2.5: Which mode?

Fill in the mode you would choose, then check against the list below the table.

| Signal | Mode |
| --- | --- |
| A PWM that runs all the time | |
| You do not know what is on the pin | |
| A fault that happens about once a minute | |
| What the 3.3 V rail does at the moment you plug in USB | |
| A flat DC voltage | |

Auto; Auto; Normal; Single; Auto. A DC voltage has no edges at all, so only Auto can draw it.

**Test:** five out of five, and for each a reason in one sentence.

## Lesson 3: The trigger position

**Goal:** see what happened before the trigger event, and what happened long after it. **Time:** 45 minutes. **Pass:** you have measured the echo of station 3 at 40 ms after the event, with the timebase at 20 µs/div.

![The acquisition memory with its pre-trigger part, and four trigger positions](diagrams/04-pretrigger.svg)

A scope can show what happened before the trigger event because it records all the time, into a memory that always holds the most recent samples. The trigger event does not start the recording; it tells the scope when to stop. How much of the memory lies before the event and how much after it is yours to choose, with the horizontal **position** knob. The scope calls the setting the trigger delay and shows it in the timebase descriptor box.

Station 3 tells a short story twice a second. Three pulses on MIX are the warm-up. Then comes the event: FAST goes high for 1 ms. Much later an echo, a single 50 µs pulse, appears on MIX.

### Exercise 3.1: See the past

1. Send `3`. Press **Default**.
2. Put the CH1 tip on FAST and the CH2 tip on MIX. Switch on CH2. Set both channels to 2 V/div.
3. With the vertical **position** knobs, put CH1 in the upper half of the screen and CH2 in the lower half.
4. Set 500 µs/div. Check Type: Edge, Source: C1, Slope: Rising, and set the level to about 1.65 V.
5. Press **Normal**. The picture updates twice a second, in step with the lamp.
6. Look at CH1: the event starts at the trigger point, in the centre, and lasts 2 divisions.
7. Look at CH2, left of the trigger point: three pulses, the first of them 4 divisions before the event.

**Test:** you can say how long before the event the warm-up started (4 divisions × 500 µs = 2 ms), and why the scope could show it: those samples were already in the memory when the trigger came.

### Exercise 3.2: Move the trigger point

1. Turn the horizontal **position** knob. The trigger point marker at the top of the screen moves, and the whole story moves with it.
2. Move the trigger point to one division from the right edge. You now see 9 divisions of the past and 1 of the future.
3. Move it to one division from the left edge: 1 division of the past, 9 of the future. The warm-up pulses have left the screen.
4. Push the horizontal **position** knob. The trigger point is back in the centre, and the delay in the timebase descriptor box is zero.

**Test:** you can put the trigger point where a question needs it: to the right for "what led to this?", to the left for "what did this cause?".

### Exercise 3.3: The late echo

1. Set 10 ms/div and move the trigger point to one division from the left edge.
2. Look at CH2. Four divisions right of the trigger point there is a thin spike: the echo.
3. Measure its distance from the trigger point with the X cursors: about 40 ms.

At 10 ms/div the echo is a spike without a shape. To look at it properly you want 20 µs/div, but at 20 µs/div the screen is only 200 µs wide, and the echo is 40 ms away. The trigger delay solves that: it moves the trigger point far off the screen.

4. Set 20 µs/div. The echo is gone from the screen.
5. Touch the timebase descriptor box. In its quick menu, touch the delay value and type 40 ms on the keypad.
6. If the screen shows a flat line, the sign is the wrong way round for your firmware: type the same value with the other sign.
7. The echo starts near the middle of the screen: a pulse 2.5 divisions wide. It may wobble a little from picture to picture: the Teensy is interrupted now and then while it counts the 40 ms.
8. Add the +Width measurement for C2. It reads about 50 µs.
9. Push the horizontal **position** knob to set the delay back to zero.

**Test:** the echo's width is in your log. The scope still triggered on the event on CH1; you were looking through a window that opens 40 ms later. Siglent's data sheet allows a delay of up to 10,000 divisions; here you used 2,000.

### Exercise 3.4: A question for the next lesson

1. Set 500 µs/div. In the trigger dialog box, set Source: C2. Set the level to about 1.65 V again if it has changed.
2. Watch the picture. It no longer stands still: it flips between two or more versions of the story.
3. Press **Run/Stop** a few times and look at what is at the trigger point each time.

**Test:** you can say how many rising edges MIX has in each story (three warm-up pulses and one echo: four). Each of them meets the rule "a rising edge on C2", and the scope takes whichever comes first once it is ready for a new picture: usually the first warm-up pulse, and then the echo. Lesson 4 teaches it to take only the first.

## Lesson 4: When the edge trigger is fooled

**Goal:** get a still picture from signals that have more edges than you want: bursts and noise. **Time:** 1 hour. **Pass:** the burst of station 4 stands still with its narrowest pulse at the trigger point, and the noisy sine of station 5 stands still as a single line.

An Edge trigger cannot tell one edge from another. A signal with several edges in each repetition gives it a choice, and it does not choose the same way twice. There are three cures: make the scope deaf for a while (Holdoff), make it harder of hearing (Noise Reject), or let it listen to a better signal (another Source).

### Exercise 4.1: A burst

![A burst signal triggered without and with holdoff](diagrams/05-holdoff.svg)

Station 4 sends a burst of five pulses on MIX every 5 ms. The pulses start 100 µs apart, and each is wider than the one before: 20, 30, 40, 50 and 60 µs. The widths tell you which pulse you are looking at.

1. Send `4`. Press **Default**. CH1 tip on MIX; switch off CH2.
2. Set 1 V/div and 20 µs/div. Push the **level** knob.
3. Look at the pulse that starts at the trigger point. It should be one pulse of one width. It is several pulses of different widths, drawn on top of each other.
4. Press **Run/Stop** a few times. In each stopped picture, read the width of the pulse at the trigger point: 1 division is the first pulse of a burst, 2.5 divisions is the fourth.

**Test:** you have seen at least two different widths at the trigger point. At 20 µs/div a picture is over long before the burst is; the scope is ready again in the middle of the burst and starts the next picture at the next edge it sees.

### Exercise 4.2: Holdoff

Holdoff is a time after each trigger during which the scope ignores trigger events. Choose it longer than the burst and shorter than the time from one burst to the next, and the first event the scope can see is always the first edge of a burst.

1. Press **Run/Stop** so that the scope runs.
2. In the trigger dialog box, set Holdoff to Time and the time to 2 ms. The burst lasts 0.5 ms and repeats every 5 ms, so 2 ms ends in the quiet part.
3. The picture stands still. The pulse at the trigger point is 1 division wide: the first of the burst.
4. Set 100 µs/div and move the trigger point to one division from the left edge. The whole burst is on the screen, each pulse wider than the one before. (At this slow timebase it may stand still even without holdoff: one picture then outlasts the burst.)
5. Set 20 µs/div again and set the holdoff time to 150 µs, shorter than the burst. The picture breaks again.
6. Set the holdoff time back to 2 ms.
7. Now cure Exercise 3.4. Send `3`, set 500 µs/div, and choose a holdoff for station 3 yourself: the story lasts 42 ms and repeats every 500 ms.
8. Set Holdoff to None. A forgotten holdoff is a trap: it stays set when you change the signal, and a long one makes the scope miss events it should catch.

**Test:** you can state the rule for the holdoff time, you have broken it once, and with your own holdoff the first warm-up pulse of station 3 sat at the trigger point in every picture. Siglent's data sheet gives the range of the holdoff as 8 ns to 30 s.

### Exercise 4.3: Noise

![A noisy signal crossing the trigger level several times, with the hysteresis band](diagrams/06-noise.svg)

Station 5 puts a 50 Hz sine on X, between about 0.5 V and 2.8 V, and can add noise to it. On FAST it sends a 1 ms sync pulse at the moment each cycle of the sine starts.

1. Send `5`, then `a` for no noise. Press **Default**.
2. CH1 tip on X. Set 500 mV/div and 5 ms/div. Move the trace down with the vertical **position** knob until the whole sine is on the screen.
3. Set the level to about 1.65 V. A clean sine stands still, rising through the trigger point.
4. Send `c` for a lot of noise. The sine turns into a thick band, and a second band appears on top of it, falling through the trigger point where the first one rises.
5. Press **Run/Stop** several times. Some stopped pictures rise through the trigger point, some fall.

The trigger did what it was told. On the falling side of the sine the noise makes short upward steps, and some of them rise through the level. Each is a rising edge.

**Test:** you can point to the place in the drawing that explains your double picture.

### Exercise 4.4: Noise Reject

A real trigger does not use a single level but a narrow band around it, the hysteresis: an event counts only when the signal comes from below the band and leaves it at the top. Noise Reject makes that band wider.

1. Press **Run/Stop** so that the scope runs. Send `b` for some noise.
2. Note whether you see one sine or two.
3. In the trigger dialog box, switch Noise Reject on. Note again.
4. Send `c`. Note again.
5. Switch Noise Reject off.

**Test:** a small table in your log: noise `b` and `c`, Noise Reject off and on, one sine or two. This course could not find out how wide the band of your scope is, in the manual or in the data sheet, so it cannot predict your table. Expect Noise Reject to cure small noise and to lose against noise taller than its band. Its price, the manual says, is sensitivity: with it on, a small clean signal may no longer trigger.

### Exercise 4.5: A better source

The best cure for a noisy trigger is not to trigger on the noisy signal at all.

1. Keep station 5 with noise `c`. Put the CH2 tip on FAST and switch on CH2 at 2 V/div. Move its trace to the bottom of the screen.
2. In the trigger dialog box, set Source: C2. Set the level to about 1.65 V on CH2.
3. The noisy sine stands still as one band, and it always rises at the trigger point. The noise is still there; it no longer matters to the trigger.
4. Send `a`, `b` and `c` in turn. The picture never loses its place.

**Test:** you can state the rule: trigger on the cleanest signal that is tied in time to the one you want to see. In your own projects such a signal often exists already (a clock, a chip select, a PWM), and where it does not, one line of code on a spare pin makes one.

### Trigger coupling, briefly

The Coupling field of the trigger dialog box filters the signal on its way to the trigger only; the trace does not change. The figures are from Siglent's data sheet.

| Coupling | What reaches the trigger | Use it for |
| --- | --- | --- |
| DC | Everything | Nearly always, and for everything in this course |
| AC | Everything above 8 Hz; the DC level is removed | A small ripple on top of a large DC voltage |
| LF Reject | Only what is faster than about 2 MHz | A fast signal riding on slow hum |
| HF Reject | Only what is slower than about 2.4 MHz | A slow signal with fast spikes on it; no help in station 5, whose noise is far slower |

## Lesson 5: Triggers that describe a fault

**Goal:** make the scope ignore thousands of good pulses and fire on the one that is wrong. **Time:** 1 hour. **Pass:** in stations 6, 7 and 8 your picture updates once a second, in step with the lamp, and shows the fault.

![Pulse, Interval, Dropout and Runt triggers on a pulse train, with the moment each fires](diagrams/07-conditions.svg)

Stations 6, 7 and 8 all send the same train on MIX: a 10 µs pulse every 100 µs, ten thousand pulses a second. Once a second one pulse is wrong, and the lamp flashes at that moment. An Edge trigger shows you all ten thousand on top of each other. The triggers in this lesson have a rule with a time or a second level in it, so that only the wrong pulse meets it.

All of them belong in **Normal** mode. The fault comes once a second; in Auto the scope would fill the time between with pictures of good pulses.

### Exercise 5.1: What Edge cannot do

1. Send `6`. Press **Default**. CH1 tip on MIX; CH2 off.
2. Set 1 V/div and 20 µs/div. Set the level to about 1 V with the **level** knob.
3. You see 10 µs pulses, 100 µs apart. In **Measure**, add +Width and Period for C1: 10 µs and 100 µs.
4. Watch the screen and the lamp for a while. The lamp says that something happens once a second. The screen shows nothing of it.

**Test:** you can say why. One wrong pulse in ten thousand is on the screen for one picture in ten thousand.

> **Note:** In this lesson and in Lesson 7, set the level to about 1 V by hand and do not push the knob for 50 %. A half-height pulse reaches exactly 1.65 V, and a level at that height sits on its flat top, which is the worst place for a level.

### Exercise 5.2: Pulse, for a pulse of the wrong width

1. In the trigger dialog box, set Type: Pulse, Source: C1, Polarity: Positive.
2. Set Limit Range to less than a time value (<=) and the time to 5 µs: half the normal width.
3. Press **Normal**. Set 2 µs/div.
4. The picture updates once a second, with the lamp. Each picture shows one narrow pulse.
5. Read its +Width. The trainer asks for 1 µs; the pulse is a little longer, because switching the pins takes time too.
6. Look at where the trigger point is: at the *end* of the pulse, on its falling edge. The scope cannot know that a pulse is short until it is over.

**Test:** the picture and the lamp keep step. Now set the time to 20 µs: the scope fires on every pulse again, because all of them are shorter than 20 µs. Set it back to 5 µs.

### Exercise 5.3: Interval, for a pulse that is missing

A missing pulse has no shape to trigger on. What is wrong is a time: 200 µs from one rising edge to the next, where it should be 100 µs.

1. Send `7`. Set 50 µs/div.
2. Set Type: Interval, Source: C1, Slope: Rising.
3. Set Limit Range to greater than a time value (>=) and the time to 150 µs.
4. The picture updates with the lamp. It shows a hole in the train, to the left of the trigger point.
5. The trigger point is on the rising edge *after* the hole. Again the scope had to wait until the long interval was over.

**Test:** with X cursors, the hole is 200 µs from edge to edge.

### Exercise 5.4: Dropout, for a signal that stops

Dropout asks the question the other way round: has there been no edge for longer than a time?

1. Keep station 7. Set Type: Dropout, Source: C1, Slope: Rising. If the dialog box offers a dropout type, choose Edge.
2. Set the time to 150 µs.
3. The picture updates with the lamp and shows the same hole. Look for the trigger point. This course expects it *inside* the hole, 150 µs after the last rising edge, as in the drawing at the start of this lesson; the manual's text does not settle it. Write down what you see.
4. Now the case that only Dropout can catch. Stay in **Normal** and send `1`: the train on MIX stops for good.
5. Watch for one last update. If it comes, it shows the last pulses of the train left of the trigger point and nothing right of it: your Dropout trigger fired when the time ran out. If it does not come, yours waits for an edge.
6. Send `7` again.

**Test:** you can say when each of the two fires on your scope. Interval has to wait for the late edge. A Dropout trigger that fires when the time runs out also catches a signal that stops for ever; step 5 told you whether yours does.

### Exercise 5.5: Runt, for a pulse of the wrong height

In station 8 the wrong pulse has the right width and comes at the right time, but reaches only 1.65 V. The playground makes it by switching only one of the two pins behind MIX.

1. Send `8`. Set 20 µs/div.
2. Set Type: Runt, Source: C1, Polarity: Positive.
3. The Runt trigger has two levels. Turn the **level** knob to set one; push it to switch to the other. Set the lower level to about 0.8 V and the upper level to about 2.5 V.
4. If the dialog box has a Limit Range for the runt's width, set it so that a 10 µs pulse meets it, for example less than 20 µs.
5. The picture updates with the lamp. It shows a pulse that rises through the lower level, never reaches the upper one and falls back.
6. Measure its height with the Y cursors.

**Test:** about 1.65 V, half the height of its neighbours.

### Exercise 5.6: The witness

All through this lesson the lamp knew when the fault came. So does anything else that is connected to it.

1. Keep station 8. Put the CH2 tip on LAMP and switch on CH2 at 2 V/div.
2. Set Type: Edge, Source: C2, Slope: Rising, level about 1.65 V on CH2.
3. The half-height pulse is on the screen, just right of the trigger point, once a second. No Runt trigger was needed.
4. Send `6` and set 2 µs/div. The short pulse is there. Send `7` and set 50 µs/div. The hole is there.

**Test:** one trigger setting found all three faults.

That is not cheating; it is the most useful trick in this course. When your own code detects something odd, an error count going up, a value out of range, a retry, let it raise a spare pin at that moment. Put a probe on the pin and trigger on it. The scope then shows you what every other signal was doing at the moment your code noticed the problem, and with the trigger point moved to the right, what they did just before.

## Lesson 6: Trigger on data

**Goal:** make the scope fire on one particular byte in a serial stream. **Time:** 45 minutes. **Pass:** the picture updates only when the letter X is sent, in step with the lamp, and you have read the bits of the X from the screen.

Station 9 sends one letter every 20 ms on the UART wire, at 9600 baud: random capital letters from A to W. Every hundredth letter, once in 2 seconds, is an X, and the lamp flashes.

A UART line rests high. A byte starts with a low start bit, then come 8 data bits, the lowest first, then a high stop bit. At 9600 baud one bit lasts 104 µs. [Signal Playground Exercise 6.2](../teensy-scope/README.md#exercise-62-break-the-uart-by-hand) reads such a byte by hand, step by step.

### Exercise 6.1: Edge finds letters, not the letter

1. Send `9`. Press **Default**. CH1 tip on UART; CH2 off.
2. Set 1 V/div and 200 µs/div. Set Type: Edge, Source: C1, Slope: Falling, level about 1.65 V.
3. Move the trigger point to one division from the left edge.
4. The start bit of each letter is at the trigger point, and the bits after it flicker: every picture is a different letter.

**Test:** you can say why a Normal-mode Edge trigger does not help here. Every letter has a falling edge at its start, and many have more inside.

### Exercise 6.2: The Serial trigger

1. In the trigger dialog box, set Type: Serial and choose UART as the protocol.
2. Open the signal settings. Set the source of RX to C1 and its threshold to about 1.65 V.
3. Open BusConfig. Set the baud rate to 9600, Data Length 8, Parity Check None, 1 stop bit, idle level High, bit order LSB.
4. Open Trigger Setting. Set Source Type: RX, Trigger Condition: Data, Compare Type: =, and the value to 0x58. That is the code of the letter X.
5. Press **Normal**.
6. The picture updates once in 2 seconds, with the lamp.
7. Press **Run/Stop** after an update and read the byte. After the low start bit come eight bits of 104 µs each, about half a division: low, low, low, high, high, low, high, low.
8. Write them down in reverse order, highest first: 0101 1000. In hexadecimal that is 58.

**Test:** the bits on your screen spell 0x58, and the picture keeps step with the lamp. Note in your log where the trigger point sits compared with the byte: the manual does not say, and it tells you when the scope knew that the byte was an X.

### Exercise 6.3: Other conditions

1. Press **Run/Stop** so that the scope runs. Change the value to 0x41, the letter A.
2. The picture updates more often and no longer keeps step with the lamp: an A comes at random, about once in 23 letters.
3. Set the Compare Type to > and the value to 0x57. No letter from A to W is above 0x57, so again only the X fires.
4. Set Trigger Condition: Start. Every letter fires, as with the Edge trigger.

**Test:** you can say which condition you would use to find one known byte, and which to find any byte outside an allowed range.

> **Tip:** The scope can also write the letters under the trace: Analysis > Decode, with the same UART settings. [Signal Playground Exercise 6.3](../teensy-scope/README.md#exercise-63-let-the-scope-read) does that. Trigger and decode have separate settings; the decode dialog box can copy them from one to the other.

## Lesson 7: Capstone: name that trigger

**Goal:** choose a trigger for a fault you have not been told about. **Time:** 1 hour. **Pass:** in five rounds of the quiz, you name the fault and how often it comes at least four times, before the reveal.

In the quiz the trainer hides one fault in the pulse train on MIX and does not flash the lamp. There are five possible faults:

| Fault | What is different | A trigger that fires on it and on nothing else |
| --- | --- | --- |
| A short pulse | Width about 1 µs instead of 10 µs | Pulse, Positive, <= 5 µs |
| A long pulse | Width 30 µs instead of 10 µs | Pulse, Positive, >= 20 µs |
| A missing pulse | 200 µs between rising edges instead of 100 µs | Interval, Rising, >= 150 µs |
| An extra pulse | 30 µs between rising edges instead of 100 µs | Interval, Rising, <= 50 µs |
| A half-height pulse | 1.65 V instead of 3.3 V | Runt, Positive, levels 0.8 V and 2.5 V |

### Exercise 7.1: One round, step by step

1. Send `q`. Press **Default**. CH1 tip on MIX.
2. Set 1 V/div and 20 µs/div, and the level to about 1 V by hand. Confirm the normal train with an Edge trigger: 10 µs pulses, 100 µs apart.
3. Press **Normal**.
4. Try the triggers of the table one after another. Four of them never fire: the picture freezes, or the screen stays empty. One of them makes the picture update at a steady rate, and the picture shows the fault.
5. Write down what the fault is, and measure it: its width, its interval or its height.
6. Now the rate. Let the scope collect ten or more pictures, then press **Run/Stop**.
7. Open Analysis > History and switch its list on. Each frame has a time label. The time from one frame to the next is how often the fault comes.
8. Write the rate in your log. Then send `r` and compare.

**Test:** your fault and your rate agree with the reveal. The rate is between 0.2 s and 2 s.

### Exercise 7.2: Five rounds

1. Switch History off and press **Run/Stop** so that the scope runs.
2. Send `q` for a new round. The trainer chooses again; the same fault can come twice.
3. Play five rounds. Write each answer in the practice log before you send `r`.

**Test:** four of five right. For each round, also write down one trigger that you tried and that did *not* fire, and why not.

### Exercise 7.3: With someone else

1. Let another person send one of the station numbers 1 to 9, or `q`, without telling you which.
2. Find out which station it is, with the scope only. You may move the probes to any test wire.
3. Send `r` to check.

**Test:** the station named, with a still picture of its signal as proof.

### Where to go next

The SDS804X HD has trigger types this course did not use. The User Manual describes them all:

| Trigger | Fires when |
| --- | --- |
| Slope | An edge takes more or less than a set time to get from one level to another |
| Window | The signal leaves a band between two levels, upwards or downwards |
| Pattern | Several channels are high or low in a set combination |
| Qualified | An edge on one channel comes while, or after, another channel meets a condition |
| Nth Edge | The Nth edge of a burst comes, after a set idle time |
| Delay | An edge on one channel follows a condition on others by a set time |
| Setup/Hold | Data changes too close to a clock edge |
| Video | A line or field of a video signal starts |
| Serial | A frame on I2C, SPI, UART, CAN or LIN meets a condition |

- The Nth Edge trigger is another cure for Exercise 4.1: try it on station 4, with an idle time of 2 ms and the third edge.
- [Oscilloscope Lesson 3](../sds804x-hd/README.md#lesson-3-catching-events) uses triggers on real circuits: a button, an interrupt, a 555 timer.
- [Hide and seek](../teensy-scope/README.md#lesson-3-hide-and-seek) and the [mystery box](../teensy-scope/README.md#lesson-8-capstone-the-mystery-box) of the Signal Playground are more games of the kind in Lesson 7.

## Troubleshooting

| Symptom | Likely cause | Fix |
| --- | --- | --- |
| Normal mode, and the screen is empty | No trigger event has come since the scope started: the level is outside the signal, the source is wrong, or the Type is left over from another exercise | The four steps of Exercise 2.3: **Auto**; is there a signal; source; level. Or press **Default** |
| Normal mode, and the picture never changes | No new trigger event; you are looking at an old picture | The same four steps |
| The picture rolls or smears | Auto mode without trigger events: level outside the signal, or wrong source | Source = the channel with the signal; bring the level inside it |
| A pulse appears and vanishes again | Auto mode with a rare event | **Normal** |
| Two pictures on top of each other | Slope set to Alternating, or noise at the level | Slope: Rising; Noise Reject; trigger on a cleaner channel |
| The picture jumps between a few versions | Several edges in each repetition | Holdoff longer than the burst; or trigger on a channel with one edge per repetition |
| Nothing triggers after a job that used holdoff | A long holdoff is still set | Holdoff: None |
| A small signal will not trigger | It is under 0.6 divisions tall, or Noise Reject is on | Make it taller with the vertical **scale** knob; Noise Reject off |
| Pulse, Interval or Runt never fires | Wrong station for this trigger, wrong Polarity, or the limit excludes the fault | Send `r` and compare the rule with the answer |
| Pulse or Interval fires on every pulse | The limit includes the good pulses | Put the time between the good value and the faulty one |
| The Serial trigger never fires | Wrong baud rate, idle level or threshold, or the value is typed in decimal | 9600, idle High, 1.65 V; the value in hexadecimal, 0x58 |
| The echo of Exercise 3.3 is not on the screen | Trigger delay with the wrong sign | Type the delay with the other sign |
| The lamp does not flash | Station 1, 4 or 5, or the quiz | Those have no lamp signal; send `r` to see which station is running |
| The trainer does not answer | Wrong port in the Serial Monitor | Choose the Teensy's port; send `?` |
| The Teensy vanishes from the Mac when a ground clip goes on | The clip is on a point that is not GND | Remove it at once; clip only to the GND test wires |

## Reference cards and practice log

### Card A: No picture? Three questions

- [ ] **Press Auto.** A trace appears: the scope and the channel work
- [ ] **Is there a signal at all?** Probe tip on the right wire, ground clip on GND, 10× and 10X, the right station
- [ ] **What is the event?** Type: Edge unless you mean otherwise. Source: the channel with the signal. Level: inside the signal. Slope: the edge you want
- [ ] **What happens while there is no event?** Auto to find a signal. Normal for events that come and go. Single to keep one
- [ ] **Where is the event on the screen?** Push the horizontal **position** knob: trigger point in the centre, delay zero
- [ ] **Left-overs?** Holdoff: None. Noise Reject: off. Coupling: DC
- [ ] Still nothing: **Default**, and start again

### Card B: The trainer's stations

| Send | Signal | Probe | Lamp |
| --- | --- | --- | --- |
| `1` | 1 kHz, high for 0.25 ms | FAST | off |
| `2` | One 30 ms flash every 3 s | LAMP | is the signal |
| `3` | Twice a second: 3 pulses on MIX, 2 ms later 1 ms high on FAST, 40 ms later a 50 µs echo on MIX | FAST and MIX | at the event |
| `4` | Every 5 ms a burst of 5 pulses, 20 to 60 µs wide, 100 µs apart | MIX | off |
| `5` | 50 Hz sine; `a` `b` `c` set the noise; 1 ms sync pulse on FAST | X and FAST | off |
| `6` | 10 µs pulses every 100 µs; once a second one is about 1 µs | MIX | at the fault |
| `7` | The same train; once a second one pulse is missing | MIX | at the fault |
| `8` | The same train; once a second one pulse reaches only 1.65 V | MIX | at the fault |
| `9` | 9600 baud, a letter every 20 ms; every 100th is X | UART | at the X |
| `q` | The same train with a secret fault | MIX | off |
| `r` | Says what the current station does, or reveals the quiz | | |

### Card C: Trigger recipes

| To catch | Type and settings | Mode |
| --- | --- | --- |
| A steady signal | Edge; push **level** for 50 % | Auto |
| An unknown signal | Edge; level near where you expect it | Auto |
| An event that comes now and then | Edge on the event | Normal |
| One event to keep | Edge on the event; trigger point near the left | Single |
| What led up to an event | Edge on the event; trigger point near the right | Normal or Single |
| Something long after an event | Edge on the event; trigger delay = the wait | Normal |
| A burst, always from its first edge | Edge; Holdoff longer than the burst, shorter than the repeat time | Auto or Normal |
| A noisy signal | Edge on a clean channel tied to it; or Noise Reject | Auto |
| A pulse that is too short | Pulse, Positive, <= a time below the normal width | Normal |
| A pulse that is too long | Pulse, Positive, >= a time above the normal width | Normal |
| A missing pulse | Interval, Rising, >= 1.5 × the normal period | Normal |
| A signal that stops | Dropout, time longer than the normal period | Normal |
| A half-height pulse | Runt, Positive, lower level 0.8 V, upper level 2.5 V | Normal |
| One byte on a UART | Serial, UART; Trigger Condition: Data, =, the value | Normal |
| A fault your code can detect | Edge on a spare pin that the code raises | Normal |

### Card D: Words and numbers

- **Trigger event:** the moment the rule is met. **Trigger point:** where that moment is put on the screen
- **Level:** the voltage an edge must cross. **Slope:** the direction. **Source:** the channel that is watched
- **Arm:** filling the pre-trigger memory. **Ready:** waiting for the event. **Trig'd:** the event came
- **Pre-trigger:** what the scope recorded before the event. **Trigger delay:** how far the trigger point is from the centre of the screen
- **Holdoff:** a deaf time after each trigger; 8 ns to 30 s
- **Hysteresis:** the band around the level that an edge must cross completely; Noise Reject widens it
- **Trigger sensitivity:** 0.6 divisions. **Level range:** 4.1 divisions up and down from the centre of the screen
- **UART at 9600 baud:** one bit lasts 104 µs; start bit low, 8 bits lowest first, stop bit high. X is 0x58, A is 0x41

### Practice log

| Date | Lesson and station | Trigger: type, source, level, mode | What I saw | What it means |
| --- | --- | --- | --- | --- |
| &nbsp; | | | | |

## Sources

- Siglent, [SDS800X HD User Manual](https://www.batronix.com/files/Siglent/Oszilloskope/SDS800X-HD/4-Manuals/SDS800X_HD_UserManual_EN01A.pdf) (EN01A), chapters 15 and 16: the pre-trigger and post-trigger memory and the states Arm, Ready and Trig'd; the trigger dialog box and the quick menu with Force; the modes Auto, Normal and Single; the Edge, Pulse, Interval, Dropout and Runt triggers and when each fires; Limit Range; Holdoff; Coupling; Noise Reject; the UART trigger conditions. Chapters 7, 8 and 13: the descriptor boxes, the front-panel keys and knobs, the trigger delay. Menus change between firmware versions; where your scope differs, look for the same word.
- Siglent, [SDS800X HD Data Sheet](https://www.siglenteu.com/wp-content/uploads/dlm_uploads/2024/07/SDS800X-HD_Datasheet_EN01D.pdf) (EN01D): holdoff range, trigger sensitivity and level range, the corner frequencies of the trigger coupling modes, the range of the trigger delay.
- PJRC, [IntervalTimer](https://www.pjrc.com/teensy/td_timing_IntervalTimer.html) and [Pulsed Output: PWM & Tone](https://www.pjrc.com/teensy/td_pulse.html): the timers behind the trainer's signals.
- The [Signal Playground](../teensy-scope/README.md) course in this repository, for the breadboard and its test points.

The trainer sketch compiles with Teensyduino 1.62 for the Teensy 4.1. The scope steps were written from the documents above and were not run on a scope for this course: where a step gives an expected value, treat it as a prediction and write down what you measure. Not verified: where the screen shows the states Arm, Ready and Trig'd (Lesson 2); the sign of the trigger delay (Exercise 3.3); the width of the hysteresis band with and without Noise Reject (Exercise 4.4); whether the Dropout trigger fires when its time runs out or at the next edge (Exercise 5.4); whether the Runt trigger has a Limit Range (Exercise 5.5); where the trigger point sits in a UART frame (Exercise 6.2); and how long Auto mode waits before it draws without a trigger.
