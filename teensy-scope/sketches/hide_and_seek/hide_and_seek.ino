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
