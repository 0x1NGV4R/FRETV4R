@echo off
setlocal
cd /d "%~dp0"
where node >nul 2>nul || (echo Install Node.js LTS first.& pause & exit /b 1)
set CSC_IDENTITY_AUTO_DISCOVERY=false
call npm install --allow-git=all --no-fund
if errorlevel 1 goto fail
call node prepare-audio.js
if errorlevel 1 goto fail
call node verify-audio.js
if errorlevel 1 goto fail
call npm test
if errorlevel 1 goto fail
call npm run build:win
if errorlevel 1 goto fail
if not exist dist\FRETV4R.exe goto fail
call npm audit --json > dist\npm-audit.json
powershell -NoProfile -Command "$h=Get-FileHash 'dist/FRETV4R.exe' -Algorithm SHA256; ($h.Hash.ToLower()+'  FRETV4R.exe') | Set-Content -Encoding ascii 'dist/SHA256SUMS.txt'"
if errorlevel 1 goto fail
echo Build complete. Review dist\npm-audit.json and test EXE before public release.
explorer "%~dp0dist"
pause
exit /b 0
:fail
echo Build failed. Review the error above. No fallback audio is permitted.
pause
exit /b 1
