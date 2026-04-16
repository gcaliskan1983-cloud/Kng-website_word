from fastapi import APIRouter, HTTPException, Request, Header, Depends
from sqlalchemy.orm import Session
from typing import Optional
from datetime import datetime, timezone
import os
import uuid

from database_mysql import get_db
from models_mysql import ContactInquiry as DBContactInquiry
from models import ContactInquiryCreate, InquiryResponse, InquiryUpdate

router = APIRouter()

@router.post("/contact", response_model=InquiryResponse)
async def submit_contact_form(
    inquiry_data: ContactInquiryCreate,
    request: Request,
    db: Session = Depends(get_db)
):
    """Submit a contact form inquiry"""
    try:
        # Create inquiry object
        inquiry = DBContactInquiry(
            inquiry_id=str(uuid.uuid4()),
            name=inquiry_data.name,
            email=inquiry_data.email,
            phone=inquiry_data.phone,
            company=inquiry_data.company,
            service=inquiry_data.service,
            message=inquiry_data.message,
            status="new",
            ip_address=request.client.host,
            user_agent=request.headers.get("user-agent", ""),
            created_at=datetime.now(timezone.utc)
        )
        
        # Save to database
        db.add(inquiry)
        db.commit()
        db.refresh(inquiry)
        
        return InquiryResponse(
            success=True,
            message="Thank you for contacting us. We'll get back to you soon.",
            inquiry_id=inquiry.inquiry_id
        )
    
    except Exception as e:
        db.rollback()
        raise HTTPException(status_code=500, detail=f"Error submitting inquiry: {str(e)}")


@router.get("/admin/inquiries")
async def get_all_inquiries(
    page: int = 1,
    limit: int = 20,
    status: Optional[str] = None,
    search: Optional[str] = None,
    authorization: Optional[str] = Header(None),
    db: Session = Depends(get_db)
):
    """Get all contact inquiries (Admin only)"""
    # Simple auth check
    if not authorization or authorization != f"Bearer {os.environ.get('ADMIN_TOKEN', 'admin123')}":
        raise HTTPException(status_code=401, detail="Unauthorized")
    
    try:
        # Build query
        query = db.query(DBContactInquiry)
        
        if status:
            query = query.filter(DBContactInquiry.status == status)
        
        if search:
            search_filter = f"%{search}%"
            query = query.filter(
                (DBContactInquiry.name.like(search_filter)) |
                (DBContactInquiry.email.like(search_filter)) |
                (DBContactInquiry.company.like(search_filter))
            )
        
        # Get total count
        total = query.count()
        
        # Pagination
        skip = (page - 1) * limit
        inquiries = query.order_by(DBContactInquiry.created_at.desc()).offset(skip).limit(limit).all()
        
        # Convert to dict
        inquiries_list = [
            {
                "id": str(inq.id),
                "inquiry_id": inq.inquiry_id,
                "name": inq.name,
                "email": inq.email,
                "phone": inq.phone or "",
                "company": inq.company or "",
                "service": inq.service or "",
                "message": inq.message,
                "status": inq.status,
                "created_at": inq.created_at.isoformat(),
                "updated_at": inq.updated_at.isoformat() if inq.updated_at else None
            }
            for inq in inquiries
        ]
        
        return {
            "inquiries": inquiries_list,
            "total": total,
            "page": page,
            "limit": limit,
            "total_pages": (total + limit - 1) // limit
        }
    
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Error fetching inquiries: {str(e)}")


@router.get("/admin/stats")
async def get_inquiry_stats(
    authorization: Optional[str] = Header(None),
    db: Session = Depends(get_db)
):
    """Get inquiry statistics (Admin only)"""
    if not authorization or authorization != f"Bearer {os.environ.get('ADMIN_TOKEN', 'admin123')}":
        raise HTTPException(status_code=401, detail="Unauthorized")
    
    try:
        total = db.query(DBContactInquiry).count()
        new = db.query(DBContactInquiry).filter(DBContactInquiry.status == "new").count()
        read = db.query(DBContactInquiry).filter(DBContactInquiry.status == "read").count()
        responded = db.query(DBContactInquiry).filter(DBContactInquiry.status == "responded").count()
        
        return {
            "total": total,
            "new": new,
            "read": read,
            "responded": responded
        }
    
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Error fetching stats: {str(e)}")


@router.patch("/admin/inquiries/{inquiry_id}")
async def update_inquiry(
    inquiry_id: str,
    update_data: InquiryUpdate,
    authorization: Optional[str] = Header(None),
    db: Session = Depends(get_db)
):
    """Update inquiry status (Admin only)"""
    if not authorization or authorization != f"Bearer {os.environ.get('ADMIN_TOKEN', 'admin123')}":
        raise HTTPException(status_code=401, detail="Unauthorized")
    
    try:
        inquiry = db.query(DBContactInquiry).filter(DBContactInquiry.inquiry_id == inquiry_id).first()
        
        if not inquiry:
            raise HTTPException(status_code=404, detail="Inquiry not found")
        
        if update_data.status:
            inquiry.status = update_data.status
            inquiry.updated_at = datetime.now(timezone.utc)
        
        db.commit()
        
        return {"success": True, "message": "Inquiry updated successfully"}
    
    except HTTPException:
        raise
    except Exception as e:
        db.rollback()
        raise HTTPException(status_code=500, detail=f"Error updating inquiry: {str(e)}")


@router.delete("/admin/inquiries/{inquiry_id}")
async def delete_inquiry(
    inquiry_id: str,
    authorization: Optional[str] = Header(None),
    db: Session = Depends(get_db)
):
    """Delete an inquiry (Admin only)"""
    if not authorization or authorization != f"Bearer {os.environ.get('ADMIN_TOKEN', 'admin123')}":
        raise HTTPException(status_code=401, detail="Unauthorized")
    
    try:
        inquiry = db.query(DBContactInquiry).filter(DBContactInquiry.inquiry_id == inquiry_id).first()
        
        if not inquiry:
            raise HTTPException(status_code=404, detail="Inquiry not found")
        
        db.delete(inquiry)
        db.commit()
        
        return {"success": True, "message": "Inquiry deleted successfully"}
    
    except HTTPException:
        raise
    except Exception as e:
        db.rollback()
        raise HTTPException(status_code=500, detail=f"Error deleting inquiry: {str(e)}")


@router.post("/admin/login")
async def admin_login(password: str, request: Request):
    """Admin login endpoint"""
    admin_password = os.environ.get("ADMIN_PASSWORD", "kng2025")
    
    if password == admin_password:
        token = os.environ.get("ADMIN_TOKEN", "kng_admin_token_2025_secure")
        return {"success": True, "token": token, "message": "Login successful"}
    else:
        raise HTTPException(status_code=401, detail="Invalid password")
