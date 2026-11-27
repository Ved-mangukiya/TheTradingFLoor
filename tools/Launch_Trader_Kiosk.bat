@echo off
title The Trading Floor - Lab Kiosk Launcher (Zero-Bypass)
echo ========================================================================
echo   THE TRADING FLOOR CHAMPIONSHIP - LAB PC KIOSK LAUNCHER
echo ========================================================================
echo.
set /p SERVER_IP="Enter Host Server LAN IP (or press Enter for localhost): "
if "%SERVER_IP%"=="" set SERVER_IP=localhost

echo Launching Chrome in locked Kiosk mode (DevTools disabled)...
start "" "chrome.exe" --kiosk --incognito --disable-dev-tools --noerrdialogs --disable-infobars "http://%SERVER_IP%:3000/"
if errorlevel 1 (
  echo Chrome not found in PATH, trying Microsoft Edge...
  start "" "msedge.exe" --kiosk --inprivate --disable-dev-tools --noerrdialogs --disable-infobars "http://%SERVER_IP%:3000/"
)
