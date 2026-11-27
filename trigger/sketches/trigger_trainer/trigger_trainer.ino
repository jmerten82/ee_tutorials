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
