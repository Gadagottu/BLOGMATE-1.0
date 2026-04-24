@echo off
setlocal enabledelayedexpansion

echo ========================================
echo Blogmate Setup Verification
echo ========================================
echo.

set "errors=0"

REM Check Python
echo [1/6] Checking Python...
python --version >nul 2>&1
if %errorlevel% equ 0 (
    echo ✅ Python installed
) else (
    echo ❌ Python not found
    set /a errors+=1
)

REM Check Node.js
echo [2/6] Checking Node.js...
node --version >nul 2>&1
if %errorlevel% equ 0 (
    echo ✅ Node.js installed
) else (
    echo ❌ Node.js not found
    set /a errors+=1
)

REM Check npm
echo [3/6] Checking npm...
npm --version >nul 2>&1
if %errorlevel% equ 0 (
    echo ✅ npm installed
) else (
    echo ❌ npm not found
    set /a errors+=1
)

REM Check .env file
echo [4/6] Checking .env file...
if exist ".env" (
    echo ✅ .env file exists
) else (
    echo ⚠️  .env file not found
    echo    Create .env with your API keys
)

REM Check backend dependencies
echo [5/6] Checking backend dependencies...
if exist ".venv" (
    echo ✅ Virtual environment exists
) else (
    echo ⚠️  Virtual environment not found
    echo    Run: uv venv
)

REM Check frontend dependencies
echo [6/6] Checking frontend dependencies...
if exist "frontend\node_modules" (
    echo ✅ Frontend dependencies installed
) else (
    echo ⚠️  Frontend dependencies not installed
    echo    Run: setup_frontend.bat
)

echo.
echo ========================================
echo Verification Complete
echo ========================================
echo.

if %errors% equ 0 (
    echo ✅ All checks passed!
    echo.
    echo Next steps:
    echo   1. Make sure .env has your GROQ_API_KEY
    echo   2. Run: start_api.bat
    echo   3. Run: start_frontend.bat
    echo   4. Open: http://localhost:3000
) else (
    echo ❌ %errors% error(s) found
    echo.
    echo Please install missing dependencies:
    echo   - Python 3.13+: https://python.org
    echo   - Node.js 18+: https://nodejs.org
)

echo.
pause
