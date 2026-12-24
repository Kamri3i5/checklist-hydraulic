@echo off
chcp 65001 >nul
schtasks /delete /f /tn "ChecklistOfficeServer"
taskkill /f /fi "WINDOWTITLE eq Checklist office server" >nul 2>&1
echo Автозапуск убран. Если сервер ещё работает, перезагрузите компьютер или завершите node.exe в диспетчере задач.
pause
