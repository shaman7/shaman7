#include <Arduino.h>
#include <WiFi.h>
#include <LittleFS.h>
#include <AsyncTCP.h>
#include <ESPAsyncWebServer.h>
#include <ArduinoJson.h>
#include <Update.h>
#include "project_config.h"

AsyncWebServer server(START_HTTP_PORT);
AsyncWebSocket ws("/ws");
unsigned long lastWifiAttempt = 0;
unsigned long lastStatusPush = 0;
bool apMode = false;

String ipAddress() {
  return apMode ? WiFi.softAPIP().toString() : WiFi.localIP().toString();
}

String statusJson() {
  JsonDocument doc;
  doc["device"] = START_DEVICE_NAME;
  doc["version"] = START_FIRMWARE_VERSION;
  doc["uptime_ms"] = millis();
  doc["heap_free"] = ESP.getFreeHeap();
  doc["wifi_connected"] = WiFi.status() == WL_CONNECTED;
  doc["wifi_mode"] = apMode ? "AP" : "STA";
  doc["ssid"] = apMode ? START_AP_SSID : WiFi.SSID();
  doc["ip"] = ipAddress();
  doc["rssi"] = (!apMode && WiFi.status() == WL_CONNECTED) ? WiFi.RSSI() : 0;
  doc["mqtt_enabled"] = false;
  doc["ble_enabled"] = false;
  String out;
  serializeJson(doc, out);
  return out;
}

void pushStatus() {
  ws.textAll(statusJson());
}

void startAccessPoint() {
  WiFi.mode(WIFI_AP_STA);
  const char* password = (strlen(START_AP_PASSWORD) >= 8) ? START_AP_PASSWORD : nullptr;
  WiFi.softAP(START_AP_SSID, password);
  apMode = true;
  Serial.printf("[NET] Setup AP: %s at %s\n", START_AP_SSID, WiFi.softAPIP().toString().c_str());
}

void connectWiFi() {
  if (strlen(START_WIFI_SSID) == 0) {
    startAccessPoint();
    return;
  }
  WiFi.mode(WIFI_STA);
  WiFi.setAutoReconnect(true);
  WiFi.begin(START_WIFI_SSID, START_WIFI_PASSWORD);
  lastWifiAttempt = millis();
  Serial.printf("[NET] Connecting to configured Wi-Fi: %s\n", START_WIFI_SSID);
}

void onWsEvent(AsyncWebSocket*, AsyncWebSocketClient*, AwsEventType type, void*, uint8_t*, size_t) {
  if (type == WS_EVT_CONNECT) pushStatus();
}

void setupRoutes() {
  server.serveStatic("/", LittleFS, "/").setDefaultFile("index.html");

  server.on("/api/status", HTTP_GET, [](AsyncWebServerRequest* request) {
    request->send(200, "application/json", statusJson());
  });

  server.on("/api/config", HTTP_GET, [](AsyncWebServerRequest* request) {
    JsonDocument doc;
    doc["device_name"] = START_DEVICE_NAME;
    doc["firmware"] = START_FIRMWARE_VERSION;
    doc["wifi_credentials_editable"] = false;
    String out;
    serializeJson(doc, out);
    request->send(200, "application/json", out);
  });

  server.on("/api/reboot", HTTP_POST, [](AsyncWebServerRequest* request) {
    request->send(202, "application/json", "{\"accepted\":true,\"message\":\"reboot scheduled\"}");
    // Async response is queued before restart.
    delay(250);
    ESP.restart();
  });

  server.on("/api/ota", HTTP_POST,
    [](AsyncWebServerRequest* request) {
      const bool ok = !Update.hasError();
      request->send(ok ? 200 : 500, "application/json",
        ok ? "{\"ok\":true,\"message\":\"Update complete; rebooting\"}"
           : "{\"ok\":false,\"message\":\"Update failed\"}");
      if (ok) {
        delay(300);
        ESP.restart();
      }
    },
    [](AsyncWebServerRequest*, String, size_t index, uint8_t* data, size_t len, bool final) {
      if (index == 0) {
        if (!Update.begin(UPDATE_SIZE_UNKNOWN)) Update.printError(Serial);
      }
      if (len && Update.write(data, len) != len) Update.printError(Serial);
      if (final && !Update.end(true)) Update.printError(Serial);
    }
  );

  server.onNotFound([](AsyncWebServerRequest* request) {
    if (request->method() == HTTP_GET && LittleFS.exists("/index.html")) {
      request->send(LittleFS, "/index.html", "text/html");
    } else {
      request->send(404, "application/json", "{\"error\":\"not_found\"}");
    }
  });
}

void setup() {
  Serial.begin(115200);
  delay(150);
  Serial.println("\n[START] Universal ESP starter boot");

  if (!LittleFS.begin(true)) Serial.println("[FS] LittleFS mount failed");
  connectWiFi();

  ws.onEvent(onWsEvent);
  server.addHandler(&ws);
  setupRoutes();
  server.begin();
  Serial.printf("[HTTP] Server started on port %u\n", START_HTTP_PORT);
}

void loop() {
  const unsigned long now = millis();
  if (!apMode && WiFi.status() != WL_CONNECTED && now >= 30000UL) {
    startAccessPoint();
  }
  if (!apMode && WiFi.status() != WL_CONNECTED &&
      now - lastWifiAttempt >= START_WIFI_RETRY_MS) {
    lastWifiAttempt = now;
    Serial.println("[NET] Wi-Fi reconnect attempt");
    WiFi.reconnect();
  }
  if (now - lastStatusPush >= START_STATUS_PUSH_MS) {
    lastStatusPush = now;
    pushStatus();
  }
  ws.cleanupClients();
  delay(5);
}
