@echo off
chcp 65001 >nul
rem Runs the checklist server automatically every time you sign in to Windows (hidden, no window).
rem It runs under your user so it prints to YOUR default printer.
set "DIR=%~dp0"
schtasks /create /f /tn "ChecklistOfficeServer" /sc onlogon /rl limited /tr "wscript.exe \"%DIR%start-hidden.vbs\""
if errorlevel 1 (echo Не получилось. & pause & exit /b 1)
echo Готово: сервер будет запускаться при входе в Windows.
echo Запускаю сейчас...
wscript.exe "%DIR%start-hidden.vbs"
timeout /t 3 >nul
start "" http://localhost:8787
pause
