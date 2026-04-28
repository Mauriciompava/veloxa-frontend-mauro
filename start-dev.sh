#!/bin/bash

# Script para iniciar Veloxa Full Stack en macOS/Linux
# Abre dos terminales normales: una para backend (puerto 5000) y una para frontend (puerto 3000)

SCRIPT_DIR="$( cd "$( dirname "${BASH_SOURCE[0]}" )" && pwd )"

echo ""
echo "========================================"
echo "   VELOXA - Sistema de Logistica"
echo "   Iniciando Full Stack Development"
echo "========================================"
echo ""

# Iniciar Backend
echo "Iniciando Backend (Express en puerto 5000)..."
cd "$SCRIPT_DIR/backend"
npm start &
BACKEND_PID=$!

# Esperar un poco antes de iniciar Frontend
sleep 3

# Iniciar Frontend
echo "Iniciando Frontend (React en puerto 3000)..."
cd "$SCRIPT_DIR/frontend"
npm start &
FRONTEND_PID=$!

echo ""
echo "========================================"
echo "   Servidores iniciados:"
echo "   - Backend:  http://localhost:5000"
echo "   - Frontend: http://localhost:3000"
echo "========================================"
echo ""
echo "Espera a que los servidores se inicien completamente."
echo "Presiona Ctrl+C para detener los servidores."
echo ""

# Mantener el script ejecutándose
wait
