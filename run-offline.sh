#!/bin/bash

# اسکریپت اجرای آفلاین برنامه مرکز تجارتی المدینه
# این اسکریپت برای لینوکس (کالی) است

echo "═══════════════════════════════════════════════════════════════"
echo "          سیستم مدیریت مرکز تجارتی المدینه"
echo "═══════════════════════════════════════════════════════════════"
echo ""
echo "🚀 در حال راه‌اندازی سیستم..."
echo ""
echo "✨ قابلیت‌های سیستم:"
echo "   • مدیریت سهم‌داران و کارمندان"
echo "   • ثبت عواید و مصارفات"
echo "   • مدیریت قراردادها و رسیدات"
echo "   • توزیع سود بین شرکا"
echo "   • آموزش تعاملی 3 بعدی"
echo "   • گزارش‌گیری و چاپ"
echo "   • آرشیو داده‌ها"
echo "   • جستجوی پیشرفته"
echo ""

# بررسی نصب Node.js
if ! command -v node &> /dev/null; then
    echo "❌ Node.js نصب نیست!"
    echo "لطفاً ابتدا Node.js را نصب کنید:"
    echo "sudo apt update && sudo apt install nodejs npm -y"
    exit 1
fi

echo "✅ Node.js نصب شده است"
echo "نسخه Node.js: $(node --version)"
echo ""

# بررسی نصب dependencies
if [ ! -d "node_modules" ]; then
    echo "📦 در حال نصب وابستگی‌ها..."
    npm install
    echo ""
fi

# ایجاد پوشه داده‌ها
mkdir -p data

# تنظیم متغیر محیطی برای استفاده از SQLite (حالت آفلاین)
export STORAGE=sqlite
export DATABASE_URL=./data/almadina.db
export NODE_ENV=production

echo "🔧 تنظیمات:"
echo "   - پایگاه داده: SQLite (آفلاین)"
echo "   - مسیر دیتابیس: ./data/almadina.db"
echo "   - پورت: 5000"
echo ""

# راه‌اندازی برنامه
echo "▶️  در حال اجرای برنامه..."
echo "📍 برنامه در آدرس زیر اجرا می‌شود:"
echo ""
echo "   http://localhost:5000"
echo ""
echo "برای توقف برنامه از Ctrl+C استفاده کنید"
echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
echo ""
echo "📚 برای دیدن آموزش تعاملی به آدرس زیر بروید:"
echo "   http://localhost:5000/tutorial"
echo ""
echo "💡 نکات مهم:"
echo "   • سیستم به صورت کامل آفلاین کار می‌کند"
echo "   • داده‌ها در پوشه data ذخیره می‌شوند"
echo "   • از آموزش تعاملی برای یادگیری استفاده کنید"
echo ""

npm run dev
