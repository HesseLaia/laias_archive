@echo off
cd /d "%~dp0"
python scripts/build.py
if errorlevel 1 goto end
echo Preview: http://127.0.0.1:4194/laias_archive/
python scripts/preview.py
:end
pause
