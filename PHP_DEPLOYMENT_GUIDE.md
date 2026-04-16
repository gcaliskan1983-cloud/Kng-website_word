# KNG Visual Merchandising - PHP Deployment Guide for Plesk

## 📋 Complete Manual Deployment Guide

### Prerequisites
- Plesk panel access
- MySQL database access
- Domain: www.kng.com.tr

---

## Part 1: Database Setup (5 minutes)

### Step 1: Create MySQL Database

1. **Plesk Panel:** Databases → Add Database
2. **Create:**
   - Database: `kng_website`
   - User: `kng_user`
   - Password: [create strong password]

### Step 2: Run SQL Schema

1. **Open phpMyAdmin** (Databases → phpMyAdmin)
2. **Select** `kng_website` database
3. **Go to SQL tab**
4. **Copy and paste** the contents of `database.sql`
5. **Click "Go"**

✅ Tables created: `contact_inquiries`, `status_checks`

---

## Part 2: Upload Backend (PHP)

### Upload These Files to `/httpdocs/api/`:

```
/httpdocs/api/
├── config.php
├── index.php
├── status.php
├── contact.php
├── .htaccess
└── admin/
    ├── login.php
    ├── inquiries.php
    ├── stats.php
    └── inquiry.php
```

### Step 1: Configure Database

**Edit `config.php`** and update:

```php
define('DB_HOST', 'localhost');
define('DB_NAME', 'kng_website');
define('DB_USER', 'kng_user');
define('DB_PASS', 'YOUR_MYSQL_PASSWORD'); // ⚠️ Change this!
```

### Step 2: Set Permissions

```bash
chmod 644 /httpdocs/api/*.php
chmod 644 /httpdocs/api/admin/*.php
chmod 644 /httpdocs/api/.htaccess
```

---

## Part 3: Upload Frontend (React)

### Step 1: Build Frontend

**On your computer (or in Emergent):**

```bash
cd frontend
npm install
npm run build
```

### Step 2: Upload to Plesk

**Upload `build` folder contents to `/httpdocs/`:**

```
/httpdocs/
├── index.html
├── favicon.ico
├── static/
│   ├── css/
│   ├── js/
│   └── media/
└── .htaccess
```

### Step 3: Create .htaccess for React Router

**File: `/httpdocs/.htaccess`**

```apache
RewriteEngine On
RewriteBase /

# Don't rewrite API requests
RewriteCond %{REQUEST_URI} ^/api/
RewriteRule ^ - [L]

# React Router - serve index.html for all routes
RewriteCond %{REQUEST_FILENAME} !-f
RewriteCond %{REQUEST_FILENAME} !-d
RewriteRule ^ index.html [L]
```

---

## Part 4: Configure Domain

### Step 1: Set Document Root

1. **Plesk:** Websites & Domains → Hosting Settings
2. **Document root:** `/httpdocs`
3. **Save**

### Step 2: Enable SSL

1. **Plesk:** SSL/TLS Certificates
2. **Install** Let's Encrypt certificate
3. **Domain:** www.kng.com.tr
4. **Enable:** Redirect HTTP to HTTPS

---

## Part 5: Test Everything

### Test Checklist:

**1. API Root:**
```
https://www.kng.com.tr/api/
→ Should return: {"message":"Hello World"}
```

**2. Homepage:**
```
https://www.kng.com.tr
→ Should load with projects
```

**3. Contact Form:**
```
Fill form and submit
→ Should show success message
→ Check phpMyAdmin: contact_inquiries table should have data
```

**4. Admin Login:**
```
https://www.kng.com.tr/admin/login
→ Password: kng2025
→ Should show dashboard
```

**5. Admin Dashboard:**
```
Should show inquiry from contact form
→ Can view, update status, delete
```

---

## File Structure

```
/var/www/vhosts/kng.com.tr/httpdocs/
├── index.html                    ← React app entry
├── favicon.ico
├── static/                       ← React build assets
│   ├── css/
│   ├── js/
│   └── media/
├── .htaccess                     ← React Router config
└── api/                          ← PHP Backend
    ├── config.php               ← Database config
    ├── index.php
    ├── contact.php              ← Contact form handler
    ├── status.php
    ├── .htaccess                ← API routing
    └── admin/
        ├── login.php            ← Admin login
        ├── inquiries.php        ← Get inquiries
        ├── stats.php            ← Get stats
        └── inquiry.php          ← Update/delete inquiry
```

---

## API Endpoints

### Public:
- `POST /api/contact` - Submit contact form
- `GET /api/status` - Health check

### Admin (requires Bearer token):
- `POST /api/admin/login` - Admin login
- `GET /api/admin/inquiries` - Get all inquiries
- `GET /api/admin/stats` - Get statistics
- `PATCH /api/admin/inquiries/{id}` - Update inquiry
- `DELETE /api/admin/inquiries/{id}` - Delete inquiry

---

## Configuration

### Admin Credentials

**In `config.php`:**
```php
define('ADMIN_PASSWORD', 'kng2025');
define('ADMIN_TOKEN', 'kng_admin_token_2025_secure');
```

### Database

**In `config.php`:**
```php
define('DB_HOST', 'localhost');
define('DB_NAME', 'kng_website');
define('DB_USER', 'kng_user');
define('DB_PASS', 'your_password');
```

---

## Troubleshooting

### 500 Error on API:
```bash
# Check PHP error log
tail -f /var/log/plesk-php-error.log

# Check .htaccess syntax
# Make sure mod_rewrite is enabled
```

### Database Connection Error:
```bash
# Test in phpMyAdmin SQL tab:
SELECT * FROM contact_inquiries LIMIT 1;

# Verify credentials in config.php
```

### Frontend 404 on Routes:
```bash
# Check .htaccess in /httpdocs/
# Make sure RewriteEngine On
# Verify document root points to /httpdocs
```

---

## Summary

✅ PHP backend (no Python needed)
✅ MySQL database with phpMyAdmin
✅ React frontend (static files)
✅ Works on any Plesk hosting
✅ SSL certificate via Let's Encrypt
✅ Admin panel at /admin/login

**Admin Access:**
- URL: https://www.kng.com.tr/admin/login
- Password: kng2025
- Database: phpMyAdmin in Plesk

**Your website will be fully functional!** 🎉
