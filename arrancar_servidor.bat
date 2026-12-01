@echo off
setlocal
title Portal Rodolfo Adrianzen - La Perla (Callao)
chcp 65001 >nul
cd /d "%~dp0"
echo ======================================================================
echo   PORTAL RODOLFO MARIANO ADRIANZEN CASTANEDA - LA PERLA (Topologia A)
echo   Su municipalidad, mas cerca. (2023-2026)
echo ======================================================================
echo.
where node >nul 2>nul
if errorlevel 1 goto :NO_NODE
if not exist "node_modules" goto :DO_INSTALL
if not exist "node_modules\@rodolfo-laperla\shared\src\index.js" (
  if exist "node_modules\@rodolfo-laperla\shared" rmdir /s /q "node_modules\@rodolfo-laperla\shared" 2>nul
  if not exist "node_modules\@rodolfo-laperla" mkdir "node_modules\@rodolfo-laperla" 2>nul
  mklink /J "node_modules\@rodolfo-laperla\shared" "packages\shared" >nul 2>nul
)
goto :START_DEV
:DO_INSTALL
echo [INFO] Instalando dependencias por primera vez...
call npm install
if errorlevel 1 goto :ERR_INSTALL
:START_DEV
echo [OK] Iniciando Backend (http://localhost:4000) y Frontend (http://localhost:5173)...
echo [TIP] Presiona Ctrl + C para detener los servidores.
echo.
call npm run dev
echo.
echo [INFO] Los servidores se han detenido (codigo: %errorlevel%).
pause
goto :EOF
:NO_NODE
echo [ERROR] Node.js no esta instalado o no esta en el PATH.
pause
goto :EOF
:ERR_INSTALL
echo [ERROR] Fallo npm install. Revisa tu conexion a internet.
pause
goto :EOF
