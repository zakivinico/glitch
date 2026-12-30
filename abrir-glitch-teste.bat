@echo off
rem Abre o GLITCH deste computador no navegador, com o painel de teste (Alt+Ctrl+Shift).
title GLITCH
cd /d "%~dp0"
python -c "" >nul 2>nul && (python testes\servir.py & exit /b)
py -3 -c "" >nul 2>nul && (py -3 testes\servir.py & exit /b)
echo Falta o Python neste computador. Instale em python.org e abra este arquivo de novo.
pause
