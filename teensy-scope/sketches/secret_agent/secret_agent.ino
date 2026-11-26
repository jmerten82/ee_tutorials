// Secret messages: one word on Serial1 (pin 1) at a secret baud rate, another on SPI
// (CS 10, MOSI 11, SCK 13) at a secret clock rate, ten times a second.
// Serial Monitor: n for new secrets, r to reveal them.
#include <SPI.h>
const int CS_PIN = 10;
const char *WORDS[] = { "PLATYPUS", "MARZIPAN", "BANJO", "KUMQUAT", "WOMBAT", "ZEPPELIN",
                        "PICKLE", "TROMBONE", "GIRAFFE", "NOODLE", "WALRUS", "BISCUIT" };
const uint32_t BAUDS[] = { 9600, 19200, 38400, 57600, 115200 };
const uint32_t CLOCKS[] = { 250000, 500000, 1000000, 2000000 };

const char *uartWord, *spiWord;
uint32_t baud, spiClock;
elapsedMillis sinceSend;

void newSecrets() {
  randomSeed(micros());
  uartWord = WORDS[random(12)];
  do { spiWord = WORDS[random(12)]; } while (spiWord == uartWord);
  baud = BAUDS[random(5)];
  spiClock = CLOCKS[random(4)];
  Serial1.end();
  Serial1.begin(baud);
  Serial.println("New secrets on pin 1 (UART) and pins 10, 11, 13 (SPI). Send r to reveal.");
}

void setup() {
  pinMode(CS_PIN, OUTPUT);
  digitalWriteFast(CS_PIN, HIGH);
  SPI.begin();
  Serial.begin(9600);
  while (!Serial && millis() < 4000) { }
  newSecrets();
}

void loop() {
  if (sinceSend >= 100) {
    sinceSend -= 100;
    Serial1.print(uartWord);
    SPI.beginTransaction(SPISettings(spiClock, MSBFIRST, SPI_MODE0));
    digitalWriteFast(CS_PIN, LOW);
    for (const char *p = spiWord; *p; p++) SPI.transfer(*p);
    digitalWriteFast(CS_PIN, HIGH);
    SPI.endTransaction();
  }
  if (Serial.available()) {
    char c = Serial.read();
    if (c == 'n') newSecrets();
    if (c == 'r') Serial.printf("UART: %s at %lu baud. SPI: %s at %lu Hz.\n",
                                uartWord, baud, spiWord, spiClock);
  }
}
