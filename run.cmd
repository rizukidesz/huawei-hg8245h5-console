@echo off
cd /d "%~dp0"
where node >nul 2>nul || (echo Node 18+ required but not found. Install it from nodejs.org. & pause & exit /b 1)
node server.js
pause
