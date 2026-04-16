import os
from sqlalchemy import create_engine
from sqlalchemy.ext.declarative import declarative_base
from sqlalchemy.orm import sessionmaker
from dotenv import load_dotenv

load_dotenv()

# MySQL connection string
# Format: mysql+pymysql://username:password@host:port/database
MYSQL_URL = os.getenv(
    "MYSQL_URL",
    "mysql+pymysql://kng_user:password@localhost:3306/kng_website"
)

# Create SQLAlchemy engine
engine = create_engine(MYSQL_URL, pool_pre_ping=True)

# Create SessionLocal class
SessionLocal = sessionmaker(autocommit=False, autoflush=False, bind=engine)

# Create Base class
Base = declarative_base()

# Dependency to get DB session
def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()
