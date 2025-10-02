@echo off
chcp 65001 >nul
:: اسکریپت اجرای آفلاین برنامه مرکز تجارتی المدینه
:: این اسکریپت برای ویندوز 10 است

echo.
echo ═══════════════════════════════════════════════════════════════
echo           سیستم مدیریت مرکز تجارتی المدینه
echo ═══════════════════════════════════════════════════════════════
echo.
echo 🚀 در حال راه‌اندازی سیستم...
echo.
echo ✨ قابلیت‌های سیستم:
echo    • مدیریت سهم‌داران و کارمندان
echo    • ثبت عواید و مصارفات
echo    • مدیریت قراردادها و رسیدات
echo    • توزیع سود بین شرکا
echo    • آموزش تعاملی 3 بعدی
echo    • گزارش‌گیری و چاپ
echo    • آرشیو داده‌ها
echo    • جستجوی پیشرفته
echo.

:: بررسی نصب Node.js
where node >nul 2>nul
if %ERRORLEVEL% NEQ 0 (
    echo ❌ Node.js نصب نیست!
    echo لطفاً ابتدا Node.js را از سایت زیر دانلود و نصب کنید:
    echo https://nodejs.org/
    pause
    exit /b 1
)

echo ✅ Node.js نصب شده است
node --version
echo.

:: بررسی نصب dependencies
if not exist "node_modules" (
    echo 📦 در حال نصب وابستگی‌ها...
    call npm install
    echo.
)

:: ایجاد پوشه داده‌ها
if not exist "data" mkdir data

:: تنظیم متغیرهای محیطی برای استفاده از SQLite (حالت آفلاین)
set STORAGE=sqlite
set DATABASE_URL=./data/almadina.db
set NODE_ENV=production

echo 🔧 تنظیمات:
echo    - پایگاه داده: SQLite (آفلاین)
echo    - مسیر دیتابیس: ./data/almadina.db
echo    - پورت: 5000
echo.

:: راه‌اندازی برنامه
echo ▶️  در حال اجرای برنامه...
echo 📍 برنامه در آدرس زیر اجرا می‌شود:
echo.
echo    http://localhost:5000
echo.
echo برای توقف برنامه از Ctrl+C استفاده کنید
echo ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
echo.
echo 📚 برای دیدن آموزش تعاملی به آدرس زیر بروید:
echo    http://localhost:5000/tutorial
echo.
echo 💡 نکات مهم:
echo    • سیستم به صورت کامل آفلاین کار می‌کند
echo    • داده‌ها در پوشه data ذخیره می‌شوند
echo    • از آموزش تعاملی برای یادگیری استفاده کنید
echo.

npm run dev
