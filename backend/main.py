from fastapi import FastAPI, Depends, HTTPException, status
from fastapi.middleware.cors import CORSMiddleware
from sqlalchemy.orm import Session
import models, database, auth
from datetime import datetime

app = FastAPI(title="FitLife Pro API")

# CORS configuration
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Initialize Database
database.Base.metadata.create_all(bind=database.engine)

@app.get("/")
def read_root():
    return {"message": "Welcome to FitLife Pro API", "status": "Healthy"}

@app.get("/health-summary")
def get_summary():
    # Mock data for demonstration
    return {
        "calories": 1240,
        "calorie_goal": 2000,
        "steps": 8432,
        "step_goal": 10000,
        "water_liters": 1.5,
        "water_goal": 3.0,
        "sleep_hours": 7.3,
        "last_sync": datetime.now().isoformat()
    }

# More routes will be added for Auth, Food, Workouts, etc.
