@echo off
chcp 65001 >nul
cd /d "%~dp0"
title Checklist office server
node office-server.js
pause
