@echo off
cd /d %~dp0
where node >nul 2>nul || (echo Node tidak ditemukan. Install dari nodejs.org. & pause & exit /b 1)
node server.js
pause
