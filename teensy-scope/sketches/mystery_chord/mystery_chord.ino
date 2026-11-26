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
