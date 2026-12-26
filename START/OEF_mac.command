#!/bin/bash
set -e
cd "$(dirname "$0")"
if ! command -v pio >/dev/null 2>&1; then
  echo "PlatformIO Core не найден. Установите: python3 -m pip install -U platformio"
  read -r -p "Нажмите Enter для выхода..."
  exit 1
fi
echo "START — ESP32-C3 build"
pio run -e esp32-c3
echo
echo "Готово. Для загрузки: pio run -e esp32-c3 -t upload"
read -r -p "Нажмите Enter для выхода..."
