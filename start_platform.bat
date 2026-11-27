@echo off
echo =====================================================================
echo  NASA TURBOFAN RUL INTELLIGENCE PLATFORM (C-MAPSS FD001)
echo  Aerospace Predictive Maintenance Engineering Console
echo =====================================================================
echo.

echo [1/2] Starting FastAPI Backend on http://localhost:8000 ...
start "Turbofan RUL FastAPI Backend" cmd /k "python -m uvicorn backend.main:app --host 0.0.0.0 --port 8000"

echo [2/2] Starting Vite Frontend on http://localhost:5173 ...
cd frontend
start "Turbofan RUL Web Dashboard" cmd /k "npm run dev"

echo.
echo Dashboard launched successfully!
echo Access the dashboard in your web browser: http://localhost:5173
echo API Docs: http://localhost:8000/docs
echo.
