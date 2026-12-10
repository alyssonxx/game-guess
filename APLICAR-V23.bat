@echo off
setlocal
powershell -NoProfile -ExecutionPolicy Bypass -File "%~dp0APLICAR-V23.ps1"
set "RC=%ERRORLEVEL%"
echo.
if not "%RC%"=="0" echo A aplicacao encontrou um erro. Veja a mensagem acima.
pause
exit /b %RC%
