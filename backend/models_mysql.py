from sqlalchemy import Column, String, DateTime, Text, Integer
from datetime import datetime, timezone
from database_mysql import Base
import uuid

class ContactInquiry(Base):
    __tablename__ = "contact_inquiries"
    
    id = Column(Integer, primary_key=True, index=True, autoincrement=True)
    inquiry_id = Column(String(100), unique=True, index=True, default=lambda: str(uuid.uuid4()))
    name = Column(String(200), nullable=False)
    email = Column(String(200), nullable=False)
    phone = Column(String(50), nullable=True)
    company = Column(String(200), nullable=True)
    service = Column(String(200), nullable=True)
    message = Column(Text, nullable=False)
    status = Column(String(50), default="new")
    ip_address = Column(String(100), nullable=True)
    user_agent = Column(Text, nullable=True)
    created_at = Column(DateTime, default=lambda: datetime.now(timezone.utc))
    updated_at = Column(DateTime, default=lambda: datetime.now(timezone.utc), onupdate=lambda: datetime.now(timezone.utc))

class StatusCheck(Base):
    __tablename__ = "status_checks"
    
    id = Column(Integer, primary_key=True, index=True, autoincrement=True)
    check_id = Column(String(100), unique=True, default=lambda: str(uuid.uuid4()))
    client_name = Column(String(200), nullable=False)
    timestamp = Column(DateTime, default=lambda: datetime.now(timezone.utc))
