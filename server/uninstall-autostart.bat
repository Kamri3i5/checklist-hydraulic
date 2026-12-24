@echo off
chcp 65001 >nul
reg delete "HKCU\Software\Microsoft\Windows\CurrentVersion\Run" /v ChecklistOfficeServer /f >nul 2>&1
schtasks /delete /f /tn "ChecklistOfficeServer" >nul 2>&1
powershell -NoProfile -Command "Get-CimInstance Win32_Process -Filter \"Name='node.exe'\" | Where-Object { $_.CommandLine -like '*office-server.js*' } | ForEach-Object { Stop-Process -Id $_.ProcessId -Force }"
echo Автозапуск убран, сервер остановлен.
pause
