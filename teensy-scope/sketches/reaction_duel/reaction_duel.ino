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
