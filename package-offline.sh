#!/bin/bash

# Cross-Platform Offline Packaging Script
# Builds Al-Madina Management System for Windows and Linux

set -e

echo "🚀 Starting offline packaging for Al-Madina Management System"

# Colors for output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
NC='\033[0m' # No Color

# Function to print colored output
print_status() {
    echo -e "${BLUE}[INFO]${NC} $1"
}

print_success() {
    echo -e "${GREEN}[SUCCESS]${NC} $1"
}

print_warning() {
    echo -e "${YELLOW}[WARNING]${NC} $1"
}

print_error() {
    echo -e "${RED}[ERROR]${NC} $1"
}

# Check dependencies
print_status "Checking dependencies..."

if ! command -v node &> /dev/null; then
    print_error "Node.js is not installed"
    exit 1
fi

if ! command -v npm &> /dev/null; then
    print_error "npm is not installed"
    exit 1
fi

print_success "Dependencies check passed"

# Create offline configuration
print_status "Creating offline configuration..."

cat > .env.production << EOF
# Offline Production Configuration
STORAGE=sqlite
PORT=50000
NODE_ENV=production
DATABASE_URL=./data/almadina.db
EOF

print_success "Offline configuration created"

# Ensure data directory exists
print_status "Setting up database directory..."
mkdir -p data

# Clean previous builds
print_status "Cleaning previous builds..."
rm -rf dist dist-electron dist-server node_modules/.cache

# Install dependencies if needed
if [ ! -d "node_modules" ]; then
    print_status "Installing dependencies..."
    npm install
fi

# Build the application
print_status "Building frontend..."
npm run build:frontend

print_status "Building backend..."
npm run build:backend

# Copy necessary files for packaging
print_status "Preparing files for packaging..."
mkdir -p dist-server/shared
cp -r shared/* dist-server/shared/
cp -r data dist-server/

# Build for different platforms
print_status "Building Windows packages..."
npx electron-builder --win --x64 --ia32

print_status "Building Linux packages..."
npx electron-builder --linux --x64 --arm64

print_success "All builds completed successfully!"

# Create portable packages
print_status "Creating portable packages..."

# Create Windows portable package
if [ -d "dist-electron" ]; then
    cd dist-electron
    
    # Find Windows executable
    WIN_EXE=$(find . -name "*.exe" -not -name "*setup*" | head -1)
    if [ -n "$WIN_EXE" ]; then
        print_status "Creating Windows portable package..."
        PORTABLE_DIR="almadina-management-windows-portable"
        mkdir -p "$PORTABLE_DIR"
        cp "$WIN_EXE" "$PORTABLE_DIR/"
        cp -r ../data "$PORTABLE_DIR/"
        
        # Create startup script
        WIN_EXE_NAME=$(basename "$WIN_EXE")
        cat > "$PORTABLE_DIR/start.bat" << EOF
@echo off
echo Starting Al-Madina Management System...
set PORT=50000
set STORAGE=sqlite
set SQLITE_DB_PATH=%~dp0data\\almadina.db
start "" "%~dp0$WIN_EXE_NAME"
EOF
        
        # Create README
        cat > "$PORTABLE_DIR/README.txt" << 'EOF'
Al-Madina Management System - Offline Version

To run the application:
1. Double-click start.bat OR
2. Double-click the executable file directly

The application will start on port 50000
Open your browser and go to: http://localhost:50000

Data is stored in the 'data' folder - keep this folder with the executable.
EOF
        
        zip -r "almadina-management-windows-portable.zip" "$PORTABLE_DIR"
        print_success "Windows portable package created"
    fi
    
    # Find Linux AppImage
    APPIMAGE=$(find . -name "*.AppImage" | head -1)
    if [ -n "$APPIMAGE" ]; then
        print_status "Creating Linux portable package..."
        PORTABLE_DIR="almadina-management-linux-portable"
        mkdir -p "$PORTABLE_DIR"
        cp "$APPIMAGE" "$PORTABLE_DIR/"
        cp -r ../data "$PORTABLE_DIR/"
        
        # Make AppImage executable
        chmod +x "$PORTABLE_DIR/$(basename "$APPIMAGE")"
        
        # Create startup script
        cat > "$PORTABLE_DIR/start.sh" << EOF
#!/bin/bash
export PORT=50000
export STORAGE=sqlite
cd "\$(dirname "\$0")"
./$(basename "$APPIMAGE")
EOF
        chmod +x "$PORTABLE_DIR/start.sh"
        
        # Create README
        cat > "$PORTABLE_DIR/README.md" << 'EOF'
# Al-Madina Management System - Offline Version

## To run the application:

1. Make the script executable: `chmod +x start.sh`
2. Run: `./start.sh`
   OR
3. Run the AppImage directly: `./almadina-management-*.AppImage`

The application will start on port 50000.
Open your browser and go to: http://localhost:50000

Data is stored in the 'data' folder - keep this folder with the executable.

## For Kali Linux:
This AppImage should work on Kali Linux without any additional dependencies.
EOF
        
        tar -czf "almadina-management-linux-portable.tar.gz" "$PORTABLE_DIR"
        print_success "Linux portable package created"
    fi
    
    cd ..
fi

# Create installation guide
print_status "Creating installation guide..."

cat > OFFLINE_DEPLOYMENT_GUIDE.md << 'EOF'
# Al-Madina Management System - Offline Deployment Guide

## Overview
This application can run completely offline without internet connection on Windows and Linux systems.

## Files Generated

### Windows
- `almadina-center-management-setup.exe` - Windows installer
- `almadina-management-windows-portable.zip` - Portable version

### Linux (Including Kali Linux)
- `*.AppImage` - Universal Linux application
- `*.deb` - Debian package (for Kali Linux)
- `*.rpm` - RPM package
- `almadina-management-linux-portable.tar.gz` - Portable version

## Installation

### Windows
1. Run `almadina-center-management-setup.exe` for full installation
   OR
2. Extract `almadina-management-windows-portable.zip` and run `start.bat`

### Kali Linux (Debian-based)
```bash
# Install .deb package
sudo dpkg -i almadina-center-management_*.deb
sudo apt-get install -f  # Fix dependencies if needed

# Or use portable version
tar -xzf almadina-management-linux-portable.tar.gz
cd almadina-management-linux-portable
./start.sh
```

### Other Linux Distributions
```bash
# Use AppImage (universal)
chmod +x almadina-center-management-*.AppImage
./almadina-center-management-*.AppImage

# Or use portable version
tar -xzf almadina-management-linux-portable.tar.gz
cd almadina-management-linux-portable
./start.sh
```

## Running the Application
1. The application starts automatically on port 50000
2. Open your web browser
3. Navigate to: http://localhost:50000
4. The application is now ready for use

## Database
- Uses SQLite database stored in the `data` folder
- No internet connection required
- All data is stored locally

## Troubleshooting
- If port 50000 is in use, the application will fail to start
- Ensure the `data` folder is in the same directory as the executable
- For Linux: Ensure the executable has proper permissions (`chmod +x`)

## System Requirements
- Windows 7+ or Linux (any distribution)
- 4GB RAM minimum
- 1GB disk space
- No internet connection required
EOF

print_success "Installation guide created"

# Summary
echo ""
echo "======================================"
print_success "OFFLINE PACKAGING COMPLETED!"
echo "======================================"
echo ""
print_status "Generated files:"
echo "  📦 Windows installer: dist-electron/almadina-center-management-setup.exe"
echo "  📦 Windows portable: dist-electron/almadina-management-windows-portable.zip"
echo "  📦 Linux AppImage: dist-electron/*.AppImage"
echo "  📦 Linux DEB (Kali): dist-electron/*.deb"
echo "  📦 Linux portable: dist-electron/almadina-management-linux-portable.tar.gz"
echo "  📋 Installation guide: OFFLINE_DEPLOYMENT_GUIDE.md"
echo ""
print_status "The application will run on port 50000"
print_status "All packages are ready for offline deployment!"
echo ""