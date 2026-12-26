@echo off
cd /d "%~dp0"
where pio >nul 2>nul
if errorlevel 1 (
  echo PlatformIO Core не найден. Установите PlatformIO IDE или Core.
  pause
  exit /b 1
)
echo START - ESP32-C3 build
pio run -e esp32-c3
echo.
echo Для загрузки: pio run -e esp32-c3 -t upload
pause
