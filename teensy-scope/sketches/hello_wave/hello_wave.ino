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
