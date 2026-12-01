@echo off
setlocal
title Portal Rodolfo Adrianzen - Enlace Temporal Cloudflare
chcp 65001 >nul
cd /d "%~dp0"

echo ======================================================================
echo   PORTAL WEB RODOLFO ADRIANZEN - LA PERLA (Topologia A Workspaces)
echo   Generador de Enlace Publico Temporal (Cloudflare Tunnel / Wi-Fi)
echo ======================================================================
echo.

where node >nul 2>nul
if errorlevel 1 (
  echo [ERROR] Node.js no esta instalado o no esta en el PATH.
  pause
  goto :EOF
)

if not exist "node_modules" (
  echo [INFO] Instalando dependencias por primera vez...
  call npm install
)

if not exist "node_modules\@rodolfo-laperla\shared\src\index.js" (
  if exist "node_modules\@rodolfo-laperla\shared" rmdir /s /q "node_modules\@rodolfo-laperla\shared" 2>nul
  if not exist "node_modules\@rodolfo-laperla" mkdir "node_modules\@rodolfo-laperla" 2>nul
  mklink /J "node_modules\@rodolfo-laperla\shared" "packages\shared" >nul 2>nul
)

node bin\tunnel.js
pause
