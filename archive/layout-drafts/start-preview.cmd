@echo off
cd /d "%~dp0"
echo Website preview: http://127.0.0.1:4192/mosby-study.html
echo Keep this window open while viewing the website.
node "%~dp0preview.cjs"
pause
