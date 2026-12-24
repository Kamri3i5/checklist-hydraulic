@echo off
chcp 65001 >nul
rem Starts the checklist server automatically at every sign-in to Windows (hidden). No admin rights needed.
set "DIR=%~dp0"
reg add "HKCU\Software\Microsoft\Windows\CurrentVersion\Run" /v ChecklistOfficeServer /t REG_SZ /d "wscript.exe \"%DIR%start-hidden.vbs\"" /f
if errorlevel 1 (echo Не получилось. & pause & exit /b 1)
echo Готово: сервер будет запускаться при входе в Windows.
echo Запускаю сейчас...
wscript.exe "%DIR%start-hidden.vbs"
timeout /t 3 >nul
start "" http://localhost:8787
pause
