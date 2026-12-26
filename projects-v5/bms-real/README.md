# Проект 01 — оригинальный BMS Web UI (Portfolio v5 demo)

Эта папка содержит копию реального веб-интерфейса из публичного репозитория [shaman7/BMS](https://github.com/shaman7/BMS), а не нарисованный макет.

## Источник
- Ветка-источник: `main`
- `index.html`: `bd03a187060020f04942df44fc3458786bb38e33`
- `styles.css`: `b08ed0b3eaa5f56087bc3007a7de44a212f915f0`
- `app2.js`: `f7dcee1f24facde1b51c58e3f0169c03c0e67d5d`
- `cellsChart.js`: `7ed684ef766a289a21e5b66d68b3cc35f5e71e21`
- `bootstrap.js`: `13b4b2ed0ffcf45d0ce3e5b2129bb90559594772`
- `favicon.svg`: `5c3c58a133699f21892229c3fddde8c1dd56d92c`

## Demo-only changes
- Added a local demo control strip, hidden by default; it is shown only when the page is opened with `?demo=1`.
- The ordinary project URL displays the original BMS interface without added demo controls.
- MQTT client script is not loaded.
- The demo build bypasses `connectMQTT()` and supplies synthetic telemetry to the original UI update functions.
- Charge/discharge controls are inert in demo mode; no broker, BMS, ESP32 or hardware commands are contacted.
- Original dashboard layout and stylesheet are preserved.

## Validation status
Source provenance was verified against GitHub blob SHAs. Browser screenshot/rendering and real device tests are not claimed.
