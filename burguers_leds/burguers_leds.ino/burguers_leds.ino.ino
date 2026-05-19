const int PIN_LED_AZUL = 9;
const int PIN_LED_ROJO = 7;
String inputBuffer = "";

void setup() {
  Serial.begin(9600);
  pinMode(PIN_LED_AZUL, OUTPUT);
  pinMode(PIN_LED_ROJO, OUTPUT);
  digitalWrite(PIN_LED_AZUL, LOW);
  digitalWrite(PIN_LED_ROJO, LOW);
  Serial.println("READY");
}

void loop() {
  while (Serial.available() > 0) {
    char c = (char)Serial.read();
    if (c == '\n' || c == '\r') {
      inputBuffer.trim();
      processCommand(inputBuffer);
      inputBuffer = "";
    } else {
      inputBuffer += c;
    }
  }
}

void processCommand(String cmd) {
  cmd.toUpperCase();
  if (cmd == "START") {
    digitalWrite(PIN_LED_ROJO, LOW);
    digitalWrite(PIN_LED_AZUL, HIGH);
    Serial.println("ACK:START");
  } else if (cmd == "PAUSE") {
    digitalWrite(PIN_LED_AZUL, LOW);
    digitalWrite(PIN_LED_ROJO, HIGH);
    Serial.println("ACK:PAUSE");
  } else if (cmd == "RESET") {
    digitalWrite(PIN_LED_AZUL, LOW);
    digitalWrite(PIN_LED_ROJO, LOW);
    Serial.println("ACK:RESET");
  }
}
