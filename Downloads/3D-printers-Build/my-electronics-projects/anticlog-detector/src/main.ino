#include <Arduino.h>
#include <WiFi.h>
#include <WebServer.h>
#include <LittleFS.h>
#include <Update.h>

// ===== PINOUT =====
#define ENCODER_PIN   2
#define PRESENCE_PIN  4
#define RUNOUT_OUT    5

// ===== DETECTION =====
#define CLOG_TIMEOUT_MS 6500
#define CONFIRM_CYCLES  3

enum State { NO_FILAMENT, MOVING_OK, STOPPED_EXPECTED, CLOG_DETECTED };
State state = NO_FILAMENT;

volatile uint32_t pulses = 0;
volatile unsigned long lastPulseMs = 0;
uint8_t noMoveCycles = 0;

// ===== WIFI AP =====
const char* AP_SSID = "AntiClogDetector";
const char* AP_PASS = "anticlog";

WebServer server(80);

// ===== ISR =====
void IRAM_ATTR encoderISR(){ pulses++; lastPulseMs = millis(); }

const char* s2str(State s){
  switch(s){
    case NO_FILAMENT: return "NO_FILAMENT";
    case MOVING_OK: return "MOVING_OK";
    case STOPPED_EXPECTED: return "STOPPED_EXPECTED";
    case CLOG_DETECTED: return "CLOG_DETECTED";
    default: return "UNKNOWN";
  }
}

// ===== OTA WEB PAGE =====
const char* updatePage =
"<!doctype html><html><body>"
"<h3>Firmware Update</h3>"
"<form method='POST' action='/update' enctype='multipart/form-data'>"
"<input type='file' name='firmware'>"
"<input type='submit' value='Update'>"
"</form></body></html>";

void setup(){
  Serial.begin(115200);

  pinMode(ENCODER_PIN, INPUT_PULLUP);
  pinMode(PRESENCE_PIN, INPUT_PULLUP);
  pinMode(RUNOUT_OUT, OUTPUT);
  digitalWrite(RUNOUT_OUT, HIGH);

  attachInterrupt(digitalPinToInterrupt(ENCODER_PIN), encoderISR, FALLING);
  lastPulseMs = millis();

  LittleFS.begin();

  WiFi.mode(WIFI_AP);
  WiFi.softAP(AP_SSID, AP_PASS);

  // UI
  server.serveStatic("/", LittleFS, "/index.html");
  server.on("/status", [](){
    bool filament = (digitalRead(PRESENCE_PIN) == LOW);
    server.send(200, "application/json",
      String("{\"state\":\"")+s2str(state)+"\",\"filament\":"+(filament?"true":"false")+",\"pulses\":"+pulses+"}");
  });

  // OTA WEB
  server.on("/update", HTTP_GET, [](){
    server.send(200, "text/html", updatePage);
  });

  server.on("/update", HTTP_POST,
    [](){
      server.send(200, "text/plain", Update.hasError() ? "FAIL" : "OK");
      delay(500);
      ESP.restart();
    },
    [](){
      HTTPUpload& u = server.upload();
      if (u.status == UPLOAD_FILE_START) {
        Update.begin(UPDATE_SIZE_UNKNOWN);
      } else if (u.status == UPLOAD_FILE_WRITE) {
        Update.write(u.buf, u.currentSize);
      } else if (u.status == UPLOAD_FILE_END) {
        Update.end(true);
      }
    }
  );

  server.begin();
}

void loop(){
  unsigned long now = millis();
  bool filament = (digitalRead(PRESENCE_PIN) == LOW);
  bool moving = (now - lastPulseMs) < CLOG_TIMEOUT_MS;

  if(!filament){ state=NO_FILAMENT; noMoveCycles=0; }
  else if(moving){ state=MOVING_OK; noMoveCycles=0; }
  else { if(++noMoveCycles>=CONFIRM_CYCLES) state=CLOG_DETECTED; else state=STOPPED_EXPECTED; }

  digitalWrite(RUNOUT_OUT, (state==CLOG_DETECTED || state==NO_FILAMENT) ? LOW : HIGH);
  server.handleClient();
}
