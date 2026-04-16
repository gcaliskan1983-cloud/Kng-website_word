from fastapi import FastAPI, APIRouter, Depends
from dotenv import load_dotenv
from starlette.middleware.cors import CORSMiddleware
from sqlalchemy.orm import Session
import os
from pathlib import Path
from pydantic import BaseModel
from typing import List
from datetime import datetime, timezone

# Import MySQL database and models
from database_mysql import get_db, Base, engine
from models_mysql import StatusCheck as DBStatusCheck

# Import contact routes (MySQL version)
from routes import contact_mysql

ROOT_DIR = Path(__file__).parent
load_dotenv(ROOT_DIR / '.env')

# Create database tables
Base.metadata.create_all(bind=engine)

# Create the main app
app = FastAPI()

# CORS middleware
cors_origins = os.environ.get('CORS_ORIGINS', '*')
app.add_middleware(
    CORSMiddleware,
    allow_origins=[cors_origins] if cors_origins != '*' else ['*'],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Create a router with the /api prefix
api_router = APIRouter(prefix="/api")

# Define Pydantic models for API
class StatusCheckCreate(BaseModel):
    client_name: str

class StatusCheckResponse(BaseModel):
    id: int
    check_id: str
    client_name: str
    timestamp: datetime

    class Config:
        from_attributes = True

# Routes
@api_router.get("/")
async def root():
    return {"message": "Hello World"}

@api_router.post("/healthcheck", response_model=StatusCheckResponse)
async def create_status_check(
    status_check: StatusCheckCreate,
    db: Session = Depends(get_db)
):
    """Create a new status check"""
    db_check = DBStatusCheck(
        client_name=status_check.client_name,
        timestamp=datetime.now(timezone.utc)
    )
    db.add(db_check)
    db.commit()
    db.refresh(db_check)
    return db_check

@api_router.get("/status", response_model=List[StatusCheckResponse])
async def get_status_checks(db: Session = Depends(get_db)):
    """Get recent status checks (limited to 100)"""
    checks = db.query(DBStatusCheck).order_by(
        DBStatusCheck.timestamp.desc()
    ).limit(100).all()
    return checks

# Include contact routes
api_router.include_router(contact_mysql.router, tags=["Contact"])

# Include the router in the main app
app.include_router(api_router)

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8001)
