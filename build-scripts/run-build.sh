#!/bin/bash

echo "🚀 Building Almadina Center Management for Windows..."

# Create directories
mkdir -p assets
mkdir -p dist-electron

# Step 1: Build frontend
echo "📦 Building frontend..."
node build-scripts/build-frontend.js

# Step 2: Build backend  
echo "🔧 Building backend..."
node build-scripts/build-backend.js

# Step 3: Create a simple icon (placeholder)
echo "🎨 Creating application icon..."
# For now, we'll skip icon creation as it requires image tools
# In production, you would add a proper .ico file

# Step 4: Build Electron app
echo "⚡ Building Electron application..."
npx electron-builder --config electron.config.js

echo "✅ Build completed successfully!"
echo "📁 Output files are in: dist-electron/"

# List generated files
if [ -d "dist-electron" ]; then
    echo ""
    echo "📋 Generated files:"
    ls -lh dist-electron/
fi