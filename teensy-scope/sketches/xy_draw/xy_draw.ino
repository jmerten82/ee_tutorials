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
