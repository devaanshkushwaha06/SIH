@echo off
echo Starting Jharkhand Eco-Culture Explorer - Simple Mode
echo.

echo Starting Backend Server...
start "Backend Server" cmd /k "cd backend && python -m uvicorn app.main:app --host 127.0.0.1 --port 8000 --reload"

echo Waiting for backend to start...
timeout /t 3 /nobreak > nul

echo Starting Frontend Server...
start "Frontend Server" cmd /k "cd frontend && python -m http.server 3000"

echo.
echo Development servers started!
echo Backend: http://127.0.0.1:8000
echo Frontend: http://127.0.0.1:3000
echo API Docs: http://127.0.0.1:8000/docs
echo.
echo If you have issues with localhost, try:
echo 1. Use 127.0.0.1 instead of localhost
echo 2. Check Windows Firewall settings
echo 3. Ensure no other services are using ports 3000 or 8000
echo.
pause
