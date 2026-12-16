@echo off
REM Збирання і тестування для Windows (локально та в GitHub Actions).
setlocal
cd /d "%~dp0"
echo == [1/5] Environment
where node >nul 2>nul || (echo ERROR: node not found & exit /b 1)
where npm >nul 2>nul || (echo ERROR: npm not found & exit /b 1)
node --version
echo == [2/5] Dependencies
if exist package-lock.json (call npm ci --no-audit --no-fund) else (call npm install --no-audit --no-fund)
if errorlevel 1 exit /b 1
echo == [3/5] Build
call npm run build
if errorlevel 1 exit /b 1
echo == [4/5] Tests (Jest)
call npm test
if errorlevel 1 exit /b 1
echo == [5/5] Smoke test
node build\hello.js | findstr /c:"Hello, World!" >nul
if errorlevel 1 (echo ERROR: unexpected output & exit /b 1)
node build\hello.js
echo CI OK
endlocal
