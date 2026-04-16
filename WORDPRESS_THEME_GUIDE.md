# WordPress Theme Installation Guide for KNG

## 📁 File Structure

Upload these files to `/wp-content/themes/kng-visual/`:

```
kng-visual/
├── functions.php
├── style.css
├── header.php
├── footer.php
├── page-home.php
├── archive-project.php
├── single-project.php
├── assets/
│   ├── css/
│   │   └── main.css (copy from React build)
│   └── js/
│       └── main.js (copy from React build)
└── screenshot.png (optional)
```

---

## 🚀 Installation Steps

### 1. Upload Theme (5 minutes)

**Via Plesk File Manager:**
1. Go to: Files → File Manager
2. Navigate to: `/wp-content/themes/`
3. Create folder: `kng-visual`
4. Upload all theme files

**Or via FTP:**
```
Upload to: /wp-content/themes/kng-visual/
```

### 2. Activate Theme (1 minute)

1. **WordPress Admin:** Appearance → Themes
2. **Find:** KNG Visual Merchandising
3. **Click:** Activate

### 3. Configure Homepage (2 minutes)

1. **Pages → Add New**
2. **Title:** Home
3. **Template:** Homepage (from dropdown)
4. **Publish**
5. **Settings → Reading**
6. **Select:** A static page → Home
7. **Save**

### 4. Create Menu (3 minutes)

1. **Appearance → Menus**
2. **Create:** Primary Menu
3. **Add items:**
   - Custom Link: #about (label: ABOUT US)
   - Projects (archive)
   - Custom Link: #contact (label: CONTACT)
4. **Assign to:** Primary Menu
5. **Save**

### 5. Add Project Categories (5 minutes)

1. **Projects → Categories**
2. **Add:**
   - Retail
   - Hotel
   - Commercial
   - Fashion
   - Sports
   - F&B
3. **Add descriptions** for each

### 6. Add Projects (30 minutes)

**For each of your 17 projects:**

1. **Projects → Add New**
2. **Title:** Project name (e.g., Hugo Boss)
3. **Content:** Project description
4. **Featured Image:** Set main project image
5. **Category:** Select category
6. **Custom Fields:**
   - `project_location`: Location
   - `project_year`: Year
   - `project_gallery`: Gallery images (comma-separated IDs)
7. **Publish**

**Projects to add:**
- Hugo Boss
- Dior
- GANT
- UGG
- Lindt
- VfB Stuttgart
- The Mia
- Bullseye Sports Cafe
- Yali
- Levazim
- Yoo
- Amazon
- Relaxan
- Motel One
- Sensai
- Charlotte Tilbury
- (others)

### 7. Import CSS from React Build (10 minutes)

1. **Build your React app:**
   ```bash
   cd frontend
   npm run build
   ```

2. **Extract CSS:**
   - Find: `build/static/css/main.*.css`
   - Copy content to: `assets/css/main.css`

3. **Upload to theme:**
   - Upload to: `/wp-content/themes/kng-visual/assets/css/`

---

## 📊 WordPress Admin Dashboard

**Access:** `https://www.kng.com.tr/wp-admin`

**You can manage:**
- Projects (add, edit, delete)
- Categories
- Contact form submissions (WPForms → Entries)
- Pages and content
- Media library
- Users

---

## 🎨 Customization

### Update Colors

**Edit `style.css`:**
```css
:root {
    --primary-color: #00d4aa;
    --secondary-color: #00b893;
}
```

### Change Logo

1. **Appearance → Customize → Site Identity**
2. **Upload logo**
3. **Save**

### Edit Contact Form

**Edit `page-home.php`** - find contact form section

---

## 🔧 Features Included

✅ Custom Post Type: Projects
✅ Taxonomy: Project Categories  
✅ Contact Form (AJAX)
✅ Project Gallery
✅ Search & Filter
✅ Responsive Design
✅ Admin Panel
✅ Email Notifications

---

## 📝 Custom Fields for Projects

**Add these to each project:**

1. **project_location** (text)
2. **project_year** (text)
3. **project_gallery** (text - comma-separated image IDs)

**To add:**
1. Edit project
2. Scroll to Custom Fields
3. Add field name and value

---

## 🗄️ Database

**Tables created automatically:**
- `wp_contact_inquiries` (contact form submissions)

**View in phpMyAdmin:**
1. Plesk → Databases → phpMyAdmin
2. Select WordPress database
3. Check `wp_contact_inquiries` table

---

## ✅ Testing Checklist

- [ ] Homepage loads with hero video
- [ ] All sections visible (About, Projects, Contact)
- [ ] Projects page shows all projects
- [ ] Category filtering works
- [ ] Search works
- [ ] Single project page displays correctly
- [ ] Contact form submits
- [ ] Email notifications sent
- [ ] Admin dashboard accessible
- [ ] Mobile responsive

---

## 🚀 Performance Tips

**Install plugins:**
1. **WP Rocket** or **LiteSpeed Cache** (caching)
2. **Smush** (image optimization)
3. **Autoptimize** (CSS/JS optimization)

**Settings:**
- Enable caching
- Optimize images
- Minify CSS/JS
- Enable lazy loading

---

## Summary

✅ **WordPress theme with your exact design**
✅ **No React build needed on server**
✅ **Easy content management**
✅ **Works on Plesk without Python**
✅ **Built-in admin panel**
✅ **Contact form included**

**Installation time: ~1 hour**

Your website will be live at `https://www.kng.com.tr` with full admin control! 🎉
