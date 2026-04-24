@echo off

REM Start the Blogmate React Frontend (Windows)

echo ========================================
echo Blogmate Frontend
echo ========================================
echo.
echo Starting React development server...
echo Frontend will be available at: http://localhost:3000
echo.
echo Make sure the API is running at: http://localhost:8000
echo If not, run: start_api.bat
echo.
echo ========================================
echo.

cd frontend
npm run dev
