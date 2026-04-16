# KNG Visual Merchandising - MySQL Deployment Guide for Plesk

## Overview
This guide will help you deploy your React + FastAPI application with MySQL database on Plesk.

## Prerequisites
- Plesk access with MySQL and Python/Node.js support
- Domain: www.kng.com.tr configured in Plesk
- Git repository with your code

---

## Part 1: Database Setup (5 minutes)

### Step 1: Create MySQL Database in Plesk

1. **Log into Plesk Panel**
2. **Navigate to:** Databases → Add Database
3. **Create Database:**
   - Database name: `kng_website`
   - Database user: `kng_user`
   - Password: [Create strong password]
   - Click **OK**

4. **Note your database credentials:**
   ```
   Database: kng_website
   Username: kng_user
   Password: [your password]
   Host: localhost
   Port: 3306
   ```

### Step 2: Create Database Tables

You'll do this after uploading the code. Skip for now.

---

## Part 2: Upload Code to Plesk (10 minutes)

### Option A: Via Git (Recommended)

1. **Push your code to GitHub** (use "Save to GitHub" in Emergent)
2. **In Plesk:** Go to Websites & Domains → Git
3. **Add Repository:**
   - URL: `https://github.com/yourusername/kng-website.git`
   - Path: `/httpdocs/kng`
   - Branch: `main`
4. **Click "Pull"** to download

### Option B: Via File Manager

1. **In Plesk:** Go to Files → File Manager
2. Upload all your code to `/httpdocs/kng/`

---

## Part 3: Backend Setup (Python/FastAPI)

### Step 1: Configure Python Application

1. **In Plesk:** Go to Websites & Domains → **Python**
2. **Enable Python** if not already enabled
3. **Configure:**
   - Python version: **3.11** or latest
   - Application root: `/httpdocs/kng/backend`
   - Application startup file: `server_mysql.py` ⚠️ (MySQL version!)
   - Application URL: `/api`

### Step 2: Install Python Dependencies

**SSH Terminal or Plesk Terminal:**

```bash
cd /var/www/vhosts/kng.com.tr/httpdocs/kng/backend
pip install -r requirements_mysql.txt
```

### Step 3: Configure Environment Variables

**Create `.env` file in `/httpdocs/kng/backend/`:**

```bash
MYSQL_URL=mysql+pymysql://kng_user:YOUR_PASSWORD@localhost:3306/kng_website
DB_NAME=kng_website
ADMIN_PASSWORD=kng2025
ADMIN_TOKEN=kng_admin_token_2025_secure
CORS_ORIGINS=*
```

⚠️ **Replace `YOUR_PASSWORD` with your actual MySQL password!**

### Step 4: Create Database Tables

```bash
cd /var/www/vhosts/kng.com.tr/httpdocs/kng/backend
python create_tables.py
```

You should see:
```
Creating database tables...
✅ Tables created successfully!
Tables: contact_inquiries, status_checks
```

### Step 5: Start Backend

**Option A: Via Plesk Python Manager**
- Plesk will auto-start the application

**Option B: Manually**
```bash
cd /var/www/vhosts/kng.com.tr/httpdocs/kng/backend
nohup python server_mysql.py &
```

---

## Part 4: Frontend Setup (React)

### Step 1: Configure Node.js

1. **In Plesk:** Go to Websites & Domains → **Node.js**
2. **Enable Node.js** if not enabled
3. **Configure:**
   - Node.js version: **18.x** or latest
   - Document root: `/httpdocs/kng/frontend`

### Step 2: Build React Application

**SSH Terminal:**

```bash
cd /var/www/vhosts/kng.com.tr/httpdocs/kng/frontend
npm install
npm run build
```

This creates `/frontend/build/` folder with production files.

### Step 3: Configure Document Root

1. **In Plesk:** Go to Hosting Settings
2. **Document root:** Change to `/httpdocs/kng/frontend/build`
3. **Save**

---

## Part 5: Configure Web Server

### Create .htaccess in Document Root

**File:** `/var/www/vhosts/kng.com.tr/httpdocs/kng/frontend/build/.htaccess`

```apache
<IfModule mod_rewrite.c>
  RewriteEngine On
  
  # Proxy /api requests to Python backend
  RewriteCond %{REQUEST_URI} ^/api/
  RewriteRule ^api/(.*)$ http://localhost:8001/api/$1 [P,L]
  
  # Serve React app for all other routes
  RewriteBase /
  RewriteRule ^index\.html$ - [L]
  RewriteCond %{REQUEST_FILENAME} !-f
  RewriteCond %{REQUEST_FILENAME} !-d
  RewriteRule . /index.html [L]
</IfModule>
```

---

## Part 6: SSL Certificate

1. **In Plesk:** Go to SSL/TLS Certificates
2. **Click "Install"** → **"Get it free"** (Let's Encrypt)
3. **Domain:** `www.kng.com.tr`
4. **Click "Get it free"**
5. **Enable:** Permanent SEO-safe 301 redirect from HTTP to HTTPS

---

## Part 7: Test Your Website

### Test Checklist:

1. **Homepage:** https://www.kng.com.tr
   - Should load with projects and hero section ✅

2. **Projects Page:** https://www.kng.com.tr/projects
   - Should show all 17 projects ✅

3. **Contact Form:** Scroll to contact section
   - Fill and submit form ✅
   - Should show success message ✅

4. **Admin Login:** https://www.kng.com.tr/admin/login
   - Password: `kng2025` ✅
   - Should redirect to dashboard ✅

5. **phpMyAdmin:** Check data was saved
   - Go to Databases → phpMyAdmin
   - Select `kng_website` database
   - Check `contact_inquiries` table ✅

---

## Troubleshooting

### Backend not responding (500 errors):

```bash
# Check if Python app is running
ps aux | grep python

# Check backend logs
tail -f /var/log/plesk/python_app.log

# Restart Python app in Plesk Python manager
```

### Database connection error:

```bash
# Test MySQL connection
mysql -u kng_user -p kng_website

# Verify .env file
cat /var/www/vhosts/kng.com.tr/httpdocs/kng/backend/.env
```

### Frontend showing blank page:

```bash
# Check build folder exists
ls -la /var/www/vhosts/kng.com.tr/httpdocs/kng/frontend/build/

# Rebuild if needed
cd /var/www/vhosts/kng.com.tr/httpdocs/kng/frontend
npm run build
```

---

## File Structure After Deployment

```
/var/www/vhosts/kng.com.tr/
└── httpdocs/
    └── kng/
        ├── backend/
        │   ├── server_mysql.py      ← Main server (MySQL)
        │   ├── database_mysql.py    ← Database connection
        │   ├── models_mysql.py      ← Database models
        │   ├── create_tables.py     ← Table creation script
        │   ├── requirements_mysql.txt
        │   ├── .env                 ← Your credentials HERE
        │   └── routes/
        │       └── contact_mysql.py
        └── frontend/
            ├── build/               ← Production build (this is served)
            │   ├── index.html
            │   ├── static/
            │   └── .htaccess       ← Apache config
            ├── src/
            ├── package.json
            └── .env.production
```

---

## Important MySQL Files

1. **server_mysql.py** - Use this instead of server.py
2. **requirements_mysql.txt** - Install these packages
3. **contact_mysql.py** - MySQL version of contact routes
4. **database_mysql.py** - MySQL connection setup
5. **models_mysql.py** - Database table definitions

---

## Summary

✅ MySQL database created in Plesk
✅ Backend running with MySQL (not MongoDB)
✅ Frontend built and served
✅ SSL certificate installed
✅ Website live at www.kng.com.tr

**Admin Access:**
- URL: https://www.kng.com.tr/admin/login
- Password: kng2025
- Database: phpMyAdmin in Plesk

**Need Help?**
Check logs in Plesk → Logs section for error details.
