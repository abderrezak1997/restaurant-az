# 🚀 دليل النشر الكامل - مطعم AZ على Ubuntu

## 📋 المحتويات
1. [المتطلبات](#المتطلبات)
2. [إعداد Ubuntu VM](#إعداد-ubuntu-vm)
3. [تنصيب قاعدة البيانات](#تنصيب-قاعدة-البيانات)
4. [نشر Backend](#نشر-backend)
5. [نشر Frontend](#نشر-frontend)
6. [إعداد Nginx](#إعداد-nginx)
7. [تأمين الموقع بـ SSL](#تأمين-الموقع-بـ-ssl)
8. [الصيانة والمراقبة](#الصيانة-والمراقبة)

---

## 🔧 المتطلبات

### على Ubuntu VM:
- Ubuntu 20.04 LTS أو أحدث
- 2GB RAM على الأقل
- 20GB مساحة تخزين
- اتصال بالإنترنت
- صلاحيات sudo

### على جهازك المحلي:
- Node.js 18+ و npm
- Git (اختياري)
- برنامج SSH client

---

## 📦 المرحلة 1: إعداد Ubuntu VM

### الخطوة 1.1: الاتصال بـ Ubuntu

```bash
# من جهازك (Windows PowerShell أو Terminal)
ssh username@your_server_ip

# مثال:
ssh admin@192.168.1.100
```

### الخطوة 1.2: تحديث النظام

```bash
# تحديث قوائم الحزم
sudo apt update

# ترقية جميع الحزم
sudo apt upgrade -y

# إعادة تشغيل إذا لزم الأمر
sudo reboot
```

### الخطوة 1.3: تنصيب الأدوات الأساسية

```bash
# بعد إعادة الاتصال
sudo apt install -y curl wget git build-essential ufw
```

### الخطوة 1.4: إعداد Firewall

```bash
# السماح بـ SSH (مهم جداً!)
sudo ufw allow OpenSSH
sudo ufw allow 22/tcp

# السماح بـ HTTP و HTTPS
sudo ufw allow 80/tcp
sudo ufw allow 443/tcp

# تفعيل الـ Firewall
sudo ufw enable

# التحقق من الحالة
sudo ufw status
```

---

## 🗄️ المرحلة 2: تنصيب قاعدة البيانات PostgreSQL

### الخطوة 2.1: تنصيب PostgreSQL

```bash
# تنصيب PostgreSQL
sudo apt install -y postgresql postgresql-contrib

# التحقق من التنصيب
psql --version
# النتيجة المتوقعة: psql (PostgreSQL) 14.x

# التحقق من الخدمة
sudo systemctl status postgresql
# يجب أن تكون: active (running)

# جعل PostgreSQL يبدأ تلقائياً
sudo systemctl enable postgresql
```

### الخطوة 2.2: تأمين PostgreSQL

```bash
# الدخول إلى PostgreSQL
sudo -u postgres psql
```

**الآن داخل PostgreSQL، نفذ الأوامر التالية:**

```sql
-- إنشاء قاعدة البيانات
CREATE DATABASE restaurant_az;

-- إنشاء مستخدم خاص (غير كلمة السر!)
CREATE USER restaurant_admin WITH ENCRYPTED PASSWORD 'كلمة_سر_قوية_123!@#';

-- إعطاء جميع الصلاحيات
GRANT ALL PRIVILEGES ON DATABASE restaurant_az TO restaurant_admin;

-- الاتصال بقاعدة البيانات
\c restaurant_az

-- إعطاء صلاحيات على schema
GRANT ALL ON SCHEMA public TO restaurant_admin;

-- التحقق من المستخدمين
\du

-- الخروج
\q
```

### الخطوة 2.3: اختبار الاتصال

```bash
# اختبار الدخول بالمستخدم الجديد
psql -U restaurant_admin -d restaurant_az -h localhost

# إذا طلب كلمة السر، أدخلها
# إذا نجح الاتصال، اكتب:
\q
```

**إذا فشل الاتصال، عدّل ملف التكوين:**

```bash
# تعديل pg_hba.conf
sudo nano /etc/postgresql/14/main/pg_hba.conf
```

ابحث عن السطر:
```
local   all             all                                     peer
```

وغيره إلى:
```
local   all             all                                     md5
```

ثم أعد تشغيل PostgreSQL:
```bash
sudo systemctl restart postgresql
```

---

## 🔙 المرحلة 3: نشر Backend

### الخطوة 3.1: تنصيب Node.js

```bash
# إضافة مستودع Node.js 18
curl -fsSL https://deb.nodesource.com/setup_18.x | sudo -E bash -

# تنصيب Node.js
sudo apt install -y nodejs

# التحقق من التنصيب
node --version  # v18.x.x
npm --version   # 9.x.x
```

### الخطوة 3.2: تنصيب PM2

```bash
# تنصيب PM2 عالمياً
sudo npm install -g pm2

# التحقق
pm2 --version
```

### الخطوة 3.3: إنشاء مجلد المشروع

```bash
# إنشاء المجلد الرئيسي
sudo mkdir -p /var/www/restaurant-az

# إعطاء الصلاحيات لمستخدمك
sudo chown -R $USER:$USER /var/www/restaurant-az

# الانتقال إلى المجلد
cd /var/www/restaurant-az
```

### الخطوة 3.4: نقل ملفات Backend

**من جهازك (Windows PowerShell):**

```powershell
# انتقل إلى مجلد المشروع
cd "C:\Users\Windows 11\Desktop\resturant"

# انقل Backend إلى Ubuntu
scp -r backend username@your_server_ip:/var/www/restaurant-az/
scp -r database username@your_server_ip:/var/www/restaurant-az/

# مثال:
scp -r backend admin@192.168.1.100:/var/www/restaurant-az/
scp -r database admin@192.168.1.100:/var/www/restaurant-az/
```

### الخطوة 3.5: إعداد Backend على Ubuntu

```bash
# على Ubuntu، انتقل إلى مجلد backend
cd /var/www/restaurant-az/backend

# تنصيب dependencies
npm install

# نسخ ملف .env
cp .env.example .env

# تعديل ملف .env
nano .env
```

**عدّل القيم التالية في .env:**

```env
DB_HOST=localhost
DB_PORT=5432
DB_NAME=restaurant_az
DB_USER=restaurant_admin
DB_PASSWORD=كلمة_السر_التي_اخترتها

PORT=5000
NODE_ENV=production

JWT_SECRET=اكتب_كلمة_سر_عشوائية_طويلة_هنا
ADMIN_PASSWORD=admin123

FRONTEND_URL=http://your_server_ip
```

احفظ بـ `Ctrl+O` ثم `Enter`، واخرج بـ `Ctrl+X`

### الخطوة 3.6: إعداد قاعدة البيانات

```bash
# تطبيق Schema والبيانات الأولية
npm run setup-db

# يجب أن ترى:
# ✅ Tables created successfully!
# ✅ Data seeded successfully!
# 📊 Total menu items: 12
```

### الخطوة 3.7: اختبار Backend

```bash
# تشغيل تجريبي
npm start

# يجب أن ترى:
# ✅ Connected to PostgreSQL database
# 🚀 Server running on port 5000

# افتح نافذة terminal أخرى واختبر:
curl http://localhost:5000/api/health

# يجب أن ترى: {"status":"ok",...}

# أوقف الخادم بـ Ctrl+C
```

### الخطوة 3.8: تشغيل Backend بـ PM2

```bash
# في مجلد backend
cd /var/www/restaurant-az/backend

# إنشاء مجلد logs
mkdir -p logs

# تشغيل Backend بـ PM2
pm2 start ecosystem.config.js

# التحقق من الحالة
pm2 status

# عرض logs
pm2 logs restaurant-az-api

# حفظ التكوين ليبدأ تلقائياً عند إعادة التشغيل
pm2 save
pm2 startup

# نفذ الأمر الذي سيظهر لك
```

---

## 🎨 المرحلة 4: نشر Frontend

### الخطوة 4.1: بناء Frontend على جهازك

**على Windows، في مجلد المشروع:**

```powershell
# تنصيب dependencies (إذا لم تكن منصّبة)
npm install

# بناء المشروع للإنتاج
npm run build

# سينشئ مجلد dist/
```

### الخطوة 4.2: نقل Frontend إلى Ubuntu

```powershell
# نقل مجلد dist
scp -r dist username@your_server_ip:/var/www/restaurant-az/frontend/

# مثال:
scp -r dist admin@192.168.1.100:/var/www/restaurant-az/frontend/
```

**أو انقل كامل مجلد src لبنائه على Ubuntu:**

```powershell
# نقل كامل المشروع (بدون node_modules)
scp -r src public package.json vite.config.js index.html postcss.config.js tailwind.config.js username@your_server_ip:/var/www/restaurant-az/frontend/
```

**ثم على Ubuntu:**

```bash
cd /var/www/restaurant-az/frontend
npm install
npm run build
```

---

## 🌐 المرحلة 5: إعداد Nginx

### الخطوة 5.1: تنصيب Nginx

```bash
# تنصيب Nginx
sudo apt install -y nginx

# التحقق من التنصيب
nginx -v

# تشغيل Nginx
sudo systemctl start nginx
sudo systemctl enable nginx

# التحقق من الحالة
sudo systemctl status nginx
```

### الخطوة 5.2: إعداد Nginx للمشروع

```bash
# نسخ ملف التكوين
sudo cp /var/www/restaurant-az/nginx.conf /etc/nginx/sites-available/restaurant-az

# تعديل الملف
sudo nano /etc/nginx/sites-available/restaurant-az
```

**غيّر السطر:**
```nginx
server_name your_domain.com www.your_domain.com;
```

**إلى IP الخاص بك أو domain:**
```nginx
server_name 192.168.1.100;  # أو domain إذا كان لديك
```

احفظ واخرج.

### الخطوة 5.3: تفعيل التكوين

```bash
# إنشاء symbolic link
sudo ln -s /etc/nginx/sites-available/restaurant-az /etc/nginx/sites-enabled/

# إزالة التكوين الافتراضي
sudo rm /etc/nginx/sites-enabled/default

# اختبار التكوين
sudo nginx -t

# يجب أن ترى: syntax is ok

# إعادة تحميل Nginx
sudo systemctl reload nginx
```

---

## 🎉 المرحلة 6: الاختبار النهائي

### الخطوة 6.1: اختبار من المتصفح

افتح المتصفح واذهب إلى:
```
http://your_server_ip
```

يجب أن ترى موقع المطعم!

### الخطوة 6.2: اختبار الميزات

1. ✅ تصفح القائمة (بيتزا وتاكو)
2. ✅ إضافة عناصر إلى السلة
3. ✅ إنشاء طلب جديد
4. ✅ الدخول إلى Admin Panel (كلمة السر: admin123)
5. ✅ عرض الطلبات في Admin
6. ✅ إضافة/حذف عناصر من القائمة

---

## 🔒 المرحلة 7: تأمين الموقع بـ SSL (اختياري)

### إذا كان لديك Domain:

```bash
# تنصيب Certbot
sudo apt install -y certbot python3-certbot-nginx

# الحصول على شهادة SSL
sudo certbot --nginx -d yourdomain.com -d www.yourdomain.com

# اتبع التعليمات
# سيتم تجديد الشهادة تلقائياً
```

---

## 🔍 المرحلة 8: الصيانة والمراقبة

### مراقبة Backend

```bash
# عرض حالة PM2
pm2 status

# عرض logs
pm2 logs restaurant-az-api

# عرض آخر 100 سطر
pm2 logs restaurant-az-api --lines 100

# إعادة تشغيل Backend
pm2 restart restaurant-az-api

# إيقاف Backend
pm2 stop restaurant-az-api
```

### مراقبة Nginx

```bash
# التحقق من حالة Nginx
sudo systemctl status nginx

# عرض logs
sudo tail -f /var/log/nginx/restaurant-az-access.log
sudo tail -f /var/log/nginx/restaurant-az-error.log

# إعادة تحميل التكوين
sudo systemctl reload nginx
```

### مراقبة PostgreSQL

```bash
# التحقق من حالة PostgreSQL
sudo systemctl status postgresql

# الدخول إلى قاعدة البيانات
psql -U restaurant_admin -d restaurant_az -h localhost

# داخل PostgreSQL:
# عرض جميع الطلبات
SELECT * FROM orders ORDER BY timestamp DESC LIMIT 10;

# عرض إحصائيات
SELECT status, COUNT(*) FROM orders GROUP BY status;

# الخروج
\q
```

### النسخ الاحتياطي

```bash
# إنشاء نسخة احتياطية من قاعدة البيانات
pg_dump -U restaurant_admin -d restaurant_az -h localhost > backup_$(date +%Y%m%d).sql

# استعادة من نسخة احتياطية
psql -U restaurant_admin -d restaurant_az -h localhost < backup_20250109.sql
```

---

## 🚨 حل المشاكل الشائعة

### مشكلة: Backend لا يعمل

```bash
# التحقق من logs
pm2 logs restaurant-az-api

# التحقق من .env
cat /var/www/restaurant-az/backend/.env

# التحقق من اتصال قاعدة البيانات
psql -U restaurant_admin -d restaurant_az -h localhost
```

### مشكلة: Frontend لا يظهر

```bash
# التحقق من ملفات dist
ls -la /var/www/restaurant-az/frontend/dist

# التحقق من تكوين Nginx
sudo nginx -t

# التحقق من logs
sudo tail -f /var/log/nginx/restaurant-az-error.log
```

### مشكلة: قاعدة البيانات لا تقبل الاتصال

```bash
# التحقق من PostgreSQL
sudo systemctl status postgresql

# إعادة تشغيل PostgreSQL
sudo systemctl restart postgresql

# التحقق من التكوين
sudo nano /etc/postgresql/14/main/pg_hba.conf
```

---

## 📞 الدعم

إذا واجهت أي مشاكل:
1. راجع logs بعناية
2. تأكد من صلاحيات الملفات
3. تحقق من Firewall settings
4. تأكد من .env صحيح

---

## ✅ قائمة التحقق النهائية

- [ ] Ubuntu محدّث ومجهّز
- [ ] PostgreSQL منصّب ويعمل
- [ ] قاعدة البيانات منشأة وتحتوي على بيانات
- [ ] Node.js و PM2 منصّبان
- [ ] Backend يعمل على PM2
- [ ] Frontend مبني ومنسوخ
- [ ] Nginx منصّب ومُعَدّ
- [ ] الموقع يعمل من المتصفح
- [ ] جميع الميزات تعمل
- [ ] Firewall معد بشكل صحيح

**مبروك! موقعك أصبح على الهواء! 🎉**
