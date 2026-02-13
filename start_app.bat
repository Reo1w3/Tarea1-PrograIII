@echo off
echo ==========================================
echo    Starting PacienteApp Automation
echo ==========================================

echo [1/4] Installing Node.js dependencies and starting Frontend...
start "Frontend (React)" cmd /k "cd PacienteApp && npm install && npm run dev"

echo [2/4] Starting Java Backend (Spring Boot)...
start "Backend (Spring Boot)" cmd /k "cd Paciente && gradlew bootRun"

echo [3/4] Waiting 20 seconds for services to initialize...
timeout /t 20

echo [4/4] Opening Application in Browser...
start "" "http://localhost:5173"

echo ==========================================
echo    Application Started!
echo    Don't close the script windows.
echo ==========================================
pause
