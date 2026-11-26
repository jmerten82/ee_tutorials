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
