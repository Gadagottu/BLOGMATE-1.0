@echo off

echo ========================================
echo Blogmate Frontend Setup
echo ========================================
echo.

echo Installing Node.js dependencies...
echo.

cd frontend

if not exist "node_modules" (
    echo Installing packages...
    call npm install
    echo.
    echo ✅ Installation complete!
) else (
    echo Node modules already installed.
    echo Run 'npm install' in the frontend folder to update.
)

echo.
echo ========================================
echo Setup Complete!
echo ========================================
echo.
echo To start the frontend:
echo   1. Run: start_frontend.bat
echo   2. Or: cd frontend && npm run dev
echo.
echo Frontend will be at: http://localhost:3000
echo.

pause
