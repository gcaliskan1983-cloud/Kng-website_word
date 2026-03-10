from fastapi import APIRouter, HTTPException, Request, Header
from typing import Optional, List
from datetime import datetime
import os

from models import (
    ContactInquiryCreate,
    ContactInquiry,
    InquiryUpdate,
    InquiryResponse,
)

router = APIRouter()

# Get database from app state (will be set in server.py)
db = None


def set_db(database):
    global db
    db = database


@router.post("/contact", response_model=InquiryResponse)
async def submit_contact_form(
    inquiry_data: ContactInquiryCreate,
    request: Request
):
    """Submit a contact form inquiry"""
    try:
        # Create inquiry object
        inquiry = ContactInquiry(
            **inquiry_data.dict(),
            ip_address=request.client.host,
            user_agent=request.headers.get("user-agent", "")
        )
        
        # Save to database
        result = await db.contact_inquiries.insert_one(inquiry.dict())
        
        if result.inserted_id:
            return InquiryResponse(
                success=True,
                message="Thank you for contacting us. We'll get back to you soon.",
                inquiry_id=inquiry.inquiry_id
            )
        else:
            raise HTTPException(status_code=500, detail="Failed to save inquiry")
    
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Error submitting inquiry: {str(e)}")


@router.get("/admin/inquiries")
async def get_all_inquiries(
    page: int = 1,
    limit: int = 20,
    status: Optional[str] = None,
    search: Optional[str] = None,
    authorization: Optional[str] = Header(None)
):
    """Get all contact inquiries (Admin only)"""
    # Simple auth check
    if not authorization or authorization != f"Bearer {os.environ.get('ADMIN_TOKEN', 'admin123')}":
        raise HTTPException(status_code=401, detail="Unauthorized")
    
    try:
        # Build query
        query = {}
        if status:
            query["status"] = status
        if search:
            query["$or"] = [
                {"name": {"$regex": search, "$options": "i"}},
                {"email": {"$regex": search, "$options": "i"}},
                {"company": {"$regex": search, "$options": "i"}}
            ]
        
        # Get total count
        total = await db.contact_inquiries.count_documents(query)
        
        # Get paginated results
        skip = (page - 1) * limit
        inquiries = await db.contact_inquiries.find(
            query,
            {"_id": 0}
        ).sort("created_at", -1).skip(skip).limit(limit).to_list(limit)
        
        return {
            "inquiries": inquiries,
            "total": total,
            "page": page,
            "limit": limit,
            "pages": (total + limit - 1) // limit
        }
    
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Error fetching inquiries: {str(e)}")


@router.get("/admin/inquiries/{inquiry_id}")
async def get_inquiry(
    inquiry_id: str,
    authorization: Optional[str] = Header(None)
):
    """Get a single inquiry by ID"""
    if not authorization or authorization != f"Bearer {os.environ.get('ADMIN_TOKEN', 'admin123')}":
        raise HTTPException(status_code=401, detail="Unauthorized")
    
    inquiry = await db.contact_inquiries.find_one(
        {"inquiry_id": inquiry_id},
        {"_id": 0}
    )
    
    if not inquiry:
        raise HTTPException(status_code=404, detail="Inquiry not found")
    
    return inquiry


@router.patch("/admin/inquiries/{inquiry_id}")
async def update_inquiry(
    inquiry_id: str,
    update_data: InquiryUpdate,
    authorization: Optional[str] = Header(None)
):
    """Update inquiry status or notes"""
    if not authorization or authorization != f"Bearer {os.environ.get('ADMIN_TOKEN', 'admin123')}":
        raise HTTPException(status_code=401, detail="Unauthorized")
    
    update_dict = {k: v for k, v in update_data.dict().items() if v is not None}
    update_dict["updated_at"] = datetime.utcnow()
    
    result = await db.contact_inquiries.update_one(
        {"inquiry_id": inquiry_id},
        {"$set": update_dict}
    )
    
    if result.matched_count == 0:
        raise HTTPException(status_code=404, detail="Inquiry not found")
    
    return {"success": True, "message": "Inquiry updated successfully"}


@router.delete("/admin/inquiries/{inquiry_id}")
async def delete_inquiry(
    inquiry_id: str,
    authorization: Optional[str] = Header(None)
):
    """Delete an inquiry"""
    if not authorization or authorization != f"Bearer {os.environ.get('ADMIN_TOKEN', 'admin123')}":
        raise HTTPException(status_code=401, detail="Unauthorized")
    
    result = await db.contact_inquiries.delete_one({"inquiry_id": inquiry_id})
    
    if result.deleted_count == 0:
        raise HTTPException(status_code=404, detail="Inquiry not found")
    
    return {"success": True, "message": "Inquiry deleted successfully"}


@router.post("/admin/login")
async def admin_login(request: Request):
    """Simple admin login"""
    try:
        # Get password from request body (sent as raw string)
        password = await request.body()
        password = password.decode('utf-8').strip('"')  # Remove quotes if present
        
        admin_password = os.environ.get('ADMIN_PASSWORD', 'kng2025')
        
        if password == admin_password:
            token = os.environ.get('ADMIN_TOKEN', 'admin123')
            return {
                "success": True,
                "token": token,
                "message": "Login successful"
            }
        else:
            raise HTTPException(status_code=401, detail="Invalid password")
    except Exception as e:
        raise HTTPException(status_code=401, detail="Invalid password")


@router.get("/admin/stats")
async def get_admin_stats(
    authorization: Optional[str] = Header(None)
):
    """Get inquiry statistics"""
    if not authorization or authorization != f"Bearer {os.environ.get('ADMIN_TOKEN', 'admin123')}":
        raise HTTPException(status_code=401, detail="Unauthorized")
    
    total = await db.contact_inquiries.count_documents({})
    new = await db.contact_inquiries.count_documents({"status": "new"})
    read = await db.contact_inquiries.count_documents({"status": "read"})
    responded = await db.contact_inquiries.count_documents({"status": "responded"})
    
    return {
        "total": total,
        "new": new,
        "read": read,
        "responded": responded
    }
