# K&G Visual Merchandising - Backend Integration Contracts

## Overview
Adding functional backend features to the K&G website including working contact form, database storage, and admin panel.

## API Endpoints

### 1. Contact Form Submission
**Endpoint**: `POST /api/contact`
**Purpose**: Submit contact form inquiries
**Request Body**:
```json
{
  "name": "string (required)",
  "company": "string (optional)",
  "email": "string (required, email format)",
  "service": "string (optional)",
  "message": "string (required)"
}
```
**Response**: 
```json
{
  "success": true,
  "message": "Thank you for contacting us. We'll get back to you soon.",
  "inquiry_id": "uuid"
}
```

### 2. Get All Contact Inquiries (Admin)
**Endpoint**: `GET /api/admin/inquiries`
**Purpose**: Retrieve all contact form submissions
**Query Parameters**:
- `page`: int (default: 1)
- `limit`: int (default: 20)
- `status`: string (optional: "new", "read", "responded")

**Response**:
```json
{
  "inquiries": [...],
  "total": 100,
  "page": 1,
  "pages": 5
}
```

### 3. Get Single Inquiry
**Endpoint**: `GET /api/admin/inquiries/{inquiry_id}`
**Purpose**: Get detailed inquiry information

### 4. Update Inquiry Status
**Endpoint**: `PATCH /api/admin/inquiries/{inquiry_id}`
**Purpose**: Update inquiry status or add notes
**Request Body**:
```json
{
  "status": "read|responded",
  "notes": "string (optional)"
}
```

### 5. Delete Inquiry
**Endpoint**: `DELETE /api/admin/inquiries/{inquiry_id}`
**Purpose**: Delete an inquiry

## Database Schema

### Contact Inquiries Collection
```python
{
  "_id": ObjectId,
  "inquiry_id": "uuid",
  "name": "string",
  "company": "string",
  "email": "string",
  "service": "string",
  "message": "string",
  "status": "new|read|responded",
  "notes": "string",
  "created_at": "datetime",
  "updated_at": "datetime",
  "ip_address": "string",
  "user_agent": "string"
}
```

## Frontend Changes

### 1. Contact Form (ContactSection.jsx)
- Replace mock submission with actual API call
- Add loading state during submission
- Show success/error messages
- Form validation

### 2. Admin Panel (New Component)
**Route**: `/admin`
**Features**:
- List all inquiries with pagination
- Filter by status (new, read, responded)
- Search by name/email
- View inquiry details
- Update status
- Add notes
- Delete inquiries
- Export to CSV

### 3. Admin Authentication (Simple)
**Route**: `/admin/login`
- Simple password protection
- Store auth token in localStorage
- Protected admin routes

## Email Notifications (Optional Enhancement)
- Send confirmation email to user
- Send notification email to admin (info@kng.com.tr)
- Email template with company branding

## Implementation Steps
1. Create database models
2. Implement API endpoints
3. Add email service (optional)
4. Update frontend contact form
5. Build admin panel components
6. Add admin authentication
7. Test all functionality

## Security Considerations
- Input validation and sanitization
- Rate limiting on contact form
- CSRF protection
- SQL injection prevention (using MongoDB)
- Admin authentication
- HTTPS only in production

## Mock Data Removal
Currently mocked in ContactSection.jsx:
- Form submission logic (lines 20-40)
- Success toast message

Will be replaced with actual API calls.
