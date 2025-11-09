# 🚀 البداية السريعة - مطعم AZ

دليل سريع للبدء في العمل على المشروع محلياً قبل النشر.

---

## 📦 الخطوة 1: على جهازك (Windows)

### 1.1 تشغيل Backend محلياً

```powershell
# انتقل إلى مجلد backend
cd backend

# تنصيب dependencies
npm install

# نسخ ملف .env
copy .env.example .env

# ملاحظة: يجب أن يكون لديك PostgreSQL منصّب على جهازك
# أو عدّل .env لتشير إلى خادم بعيد
```

**تعديل `.env` للتطوير المحلي:**
```env
DB_HOST=localhost
DB_PORT=5432
DB_NAME=restaurant_az
DB_USER=postgres
DB_PASSWORD=your_postgres_password

PORT=5000
NODE_ENV=development

JWT_SECRET=dev_secret_key_12345
ADMIN_PASSWORD=admin123

FRONTEND_URL=http://localhost:5173
```

```powershell
# إعداد قاعدة البيانات (إذا كان PostgreSQL منصّب)
npm run setup-db

# تشغيل Backend
npm run dev

# يجب أن يعمل على: http://localhost:5000
```

### 1.2 تشغيل Frontend

```powershell
# في نافذة terminal أخرى، ارجع إلى المجلد الرئيسي
cd ..

# تنصيب dependencies (إذا لم تكن منصّبة)
npm install

# تشغيل Frontend
npm run dev

# يجب أن يعمل على: http://localhost:5173
```

الآن افتح المتصفح على `http://localhost:5173`

---

## 🏗️ الخطوة 2: بناء للإنتاج

عندما تكون جاهزاً للنشر:

```powershell
# بناء Frontend
npm run build

# سينشئ مجلد dist/
```

---

## 📤 الخطوة 3: النشر على Ubuntu

### خيار 1: نقل الملفات يدوياً

```powershell
# نقل Backend
scp -r backend username@your_server_ip:/var/www/restaurant-az/

# نقل Frontend المبني
scp -r dist username@your_server_ip:/var/www/restaurant-az/frontend/

# نقل ملفات قاعدة البيانات
scp -r database username@your_server_ip:/var/www/restaurant-az/

# نقل ملف Nginx
scp nginx.conf username@your_server_ip:/var/www/restaurant-az/
```

### خيار 2: استخدام Git

```powershell
# على Ubuntu
cd /var/www/restaurant-az
git clone https://github.com/yourusername/restaurant-az.git .
```

---

## 🔧 الخطوة 4: على Ubuntu VM

```bash
# 1. إعداد Backend
cd /var/www/restaurant-az/backend
npm install
cp .env.example .env
nano .env  # عدّل القيم
npm run setup-db

# 2. تشغيل بـ PM2
pm2 start ecosystem.config.js
pm2 save

# 3. إعداد Nginx
sudo cp /var/www/restaurant-az/nginx.conf /etc/nginx/sites-available/restaurant-az
sudo ln -s /etc/nginx/sites-available/restaurant-az /etc/nginx/sites-enabled/
sudo nginx -t
sudo systemctl reload nginx
```

---

## ✅ الخطوة 5: التحقق

1. افتح `http://your_server_ip` في المتصفح
2. تصفح القائمة
3. أنشئ طلباً
4. ادخل إلى Admin Panel
5. جرّب إضافة/حذف عناصر من القائمة

---

## 🆘 إذا واجهت مشاكل

### Backend لا يعمل:
```bash
pm2 logs restaurant-az-api
```

### Frontend لا يظهر:
```bash
sudo tail -f /var/log/nginx/restaurant-az-error.log
```

### قاعدة البيانات:
```bash
psql -U restaurant_admin -d restaurant_az -h localhost
```

---

## 📚 المزيد من المعلومات

- **دليل النشر الكامل**: راجع `DEPLOYMENT_GUIDE_AR.md`
- **وثائق Backend**: راجع `backend/README.md`
- **وثائق API**: موجودة في كل ملف route

---

**بالتوفيق! 🎉**
