@echo off
chcp 65001 >nul
cd /d "%~dp0"
where node >nul 2>nul
if errorlevel 1 (
  echo Chua co Node.js. Hay cai ban LTS tai https://nodejs.org roi chay lai file nay.
  pause
  exit /b
)
if not exist node_modules (
  echo Dang cai thu vien lan dau, doi 1-2 phut...
  call npm install
)
echo Dang mo LingoMix tai http://localhost:5173  (tat bang Ctrl + C)
call npm run dev
pause
