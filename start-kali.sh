
#!/bin/bash

# Almadina Center Management System - Kali Linux Startup Script
echo "═══════════════════════════════════════════════════════════════"
echo "          سیستم مدیریت مرکز تجارتی المدینه"
echo "               اسکریپت اجرای کالی لینوکس"
echo "═══════════════════════════════════════════════════════════════"
echo ""
echo "🚀 شروع سیستم..."

# Check if Node.js is installed
if ! command -v node &> /dev/null; then
    echo "❌ Node.js نصب نیست. لطفا Node.js نصب کنید:"
    echo "sudo apt update && sudo apt install nodejs npm"
    exit 1
fi

# Check if npm is installed
if ! command -v npm &> /dev/null; then
    echo "❌ npm نصب نیست. لطفا npm نصب کنید:"
    echo "sudo apt install npm"
    exit 1
fi

# Set environment variables
export NODE_ENV=production
export PORT=2000
export STORAGE=sqlite
export SQLITE_DB_PATH=./data/almadina.db

# Create data directory if it doesn't exist
mkdir -p data

# Check if dependencies are installed
if [ ! -d "node_modules" ]; then
    echo "📦 نصب وابستگی‌ها..."
    npm install
fi

# Build the application if needed
if [ ! -d "dist" ] || [ ! -f "dist/index.js" ]; then
    echo "🔧 ساخت برنامه..."
    npm run build
fi

# Display system capabilities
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

# Start the application
echo "🌐 شروع سرور روی پورت 2000..."
echo ""
echo "📱 آدرس‌های دسترسی:"
echo "   • صفحه اصلی: http://localhost:2000"
echo "   • آموزش تعاملی: http://localhost:2000/tutorial"
echo ""
echo "⏹️  برای توقف برنامه از Ctrl+C استفاده کنید"
echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
echo ""

# Start the server
node dist/index.js
