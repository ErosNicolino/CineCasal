@echo off
title Iniciando CINE CASAL...
echo ==========================================
echo      LIGANDO OS MOTORES DO CINEMA 🎬
echo ==========================================

:: 1. Inicia o Banco de Dados (em uma janela separada minimizada)
echo Iniciando Banco de Dados...
start "Backend - JSON Server" /min cmd /k "npx json-server --watch db.json --port 3000"

:: 2. Inicia o Site (em uma janela separada minimizada)
echo Iniciando Site React...
start "Frontend - React" /min cmd /k "npm run dev"

:: 3. Espera 5 segundos para garantir que o servidor subiu
echo Aguardando carregamento...
timeout /t 5 >nul

:: 4. Abre o navegador padrao no link local
echo Abrindo o navegador...
start http://localhost:5173

echo.
echo Tudo pronto! Pode minimizar esta janela.
echo Para fechar tudo, feche as janelas pretas que abriram.
pause