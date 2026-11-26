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
