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
