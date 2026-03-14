from sqlalchemy import Boolean, Column, ForeignKey, Integer, String, Float, DateTime
from sqlalchemy.orm import relationship
from database import Base
from datetime import datetime

class User(Base):
    __tablename__ = "users"

    id = Column(Integer, primary_key=True, index=True)
    email = Column(String, unique=True, index=True)
    hashed_password = Column(String)
    full_name = Column(String)
    age = Column(Integer)
    weight = Column(Float)
    height = Column(Float)
    goal = Column(String) # Weight Loss, Muscle Gain, Maintain
    
    metrics = relationship("DailyMetric", back_populates="owner")

class DailyMetric(Base):
    __tablename__ = "daily_metrics"

    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(Integer, ForeignKey("users.id"))
    date = Column(DateTime, default=datetime.utcnow)
    calories_consumed = Column(Integer, default=0)
    steps_taken = Column(Integer, default=0)
    water_liters = Column(Float, default=0.0)
    sleep_hours = Column(Float, default=0.0)
    
    owner = relationship("User", back_populates="metrics")
