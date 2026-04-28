@echo off
REM Script para iniciar Veloxa Full Stack en Windows
REM Abre dos terminales: una para backend (puerto 5000) y una para frontend (puerto 3000)

echo.
echo ========================================
echo   VELOXA - Sistema de Logistica
echo   Iniciando Full Stack Development
echo ========================================
echo.

REM Obtener la ruta del script
set SCRIPT_DIR=%~dp0

echo Iniciando Backend (Express en puerto 5000)...
start "VELOXA Backend" cmd /k "cd /d "%SCRIPT_DIR%backend" && npm start"

timeout /t 3 /nobreak

echo Iniciando Frontend (React en puerto 3000)...
start "VELOXA Frontend" cmd /k "cd /d "%SCRIPT_DIR%frontend" && npm start"

echo.
echo ========================================
echo   Servidores iniciados:
echo   - Backend:  http://localhost:5000
echo   - Frontend: http://localhost:3000
echo ========================================
echo.
echo Espera a que los servidores se inicien completamente.
echo.
