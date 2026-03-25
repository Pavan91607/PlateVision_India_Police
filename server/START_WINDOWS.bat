@echo off
title Plate Vision v12 - Indian Police NP Detect
color 0E
echo.
echo  ============================================
echo   PLATE VISION v12 - BHARTIYA POLICE
echo   bharatiya Police NP Detect System
echo  ============================================
echo.
echo  Checking Node.js...
node --version >nul 2>&1
if errorlevel 1 (
    echo  ERROR: Node.js not found!
    echo  Download from: https://nodejs.org
    echo  Install Node.js, then run this file again.
    pause
    exit
)
echo  Node.js found OK
echo.
echo  Installing dependencies...
call npm install
echo.
echo  Starting server...
echo  Open browser: http://localhost:3000
echo  Login: admin / admin123
echo.
start "" http://localhost:3000
node server.js
pause
