#!/bin/bash

# Start the BlogMate FastAPI server

echo "Starting BlogMate API..."
echo "API will be available at: http://localhost:8000"
echo "Swagger UI: http://localhost:8000/docs"
echo "ReDoc: http://localhost:8000/redoc"
echo ""

python -m uvicorn backend.main:app --reload --host 0.0.0.0 --port 8000
