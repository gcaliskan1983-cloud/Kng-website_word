from pydantic import BaseModel, EmailStr, Field
from typing import Optional, Literal
from datetime import datetime
import uuid


class ContactInquiryCreate(BaseModel):
    name: str = Field(..., min_length=1, max_length=100)
    company: Optional[str] = Field(None, max_length=100)
    email: EmailStr
    service: Optional[str] = None
    message: str = Field(..., min_length=10, max_length=2000)


class ContactInquiry(BaseModel):
    inquiry_id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    name: str
    company: Optional[str] = None
    email: str
    service: Optional[str] = None
    message: str
    status: Literal["new", "read", "responded"] = "new"
    notes: Optional[str] = None
    created_at: datetime = Field(default_factory=datetime.utcnow)
    updated_at: datetime = Field(default_factory=datetime.utcnow)
    ip_address: Optional[str] = None
    user_agent: Optional[str] = None


class InquiryUpdate(BaseModel):
    status: Optional[Literal["new", "read", "responded"]] = None
    notes: Optional[str] = None


class InquiryResponse(BaseModel):
    success: bool
    message: str
    inquiry_id: Optional[str] = None


class AdminLogin(BaseModel):
    password: str


class AdminToken(BaseModel):
    token: str
    expires_at: datetime
