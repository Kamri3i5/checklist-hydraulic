@echo off
chcp 65001 >nul
rem Restarts the checklist server (after replacing office-server.js or editing config.json).
cd /d "%~dp0"
powershell -NoProfile -Command "Get-CimInstance Win32_Process -Filter \"Name='node.exe'\" | Where-Object { $_.CommandLine -like '*office-server.js*' } | ForEach-Object { Stop-Process -Id $_.ProcessId -Force }"
timeout /t 1 >nul
wscript.exe "%~dp0start-hidden.vbs"
timeout /t 3 >nul
echo Сервер перезапущен. Последние строки лога:
powershell -NoProfile -Command "Get-Content -Encoding UTF8 '%~dp0server.log' -Tail 4"
pause
