#!/usr/bin/env node
/**
 * Offline Build Script for Cross-Platform Deployment
 * Builds the application for Windows and Linux without internet dependencies
 */

const { execSync } = require('child_process')
const fs = require('fs')
const path = require('path')

console.log('🚀 Building Al-Madina Management System for Offline Deployment')

function run(command, description) {
  console.log(`\n📦 ${description}...`)
  try {
    execSync(command, { stdio: 'inherit' })
    console.log(`✅ ${description} completed`)
  } catch (error) {
    console.error(`❌ ${description} failed:`, error.message)
    process.exit(1)
  }
}

// Ensure offline configuration
function setupOfflineConfig() {
  console.log('\n⚙️ Setting up offline configuration...')
  
  // Create environment file for offline deployment
  const offlineEnv = `
# Offline Configuration
STORAGE=sqlite
PORT=50000
NODE_ENV=production
DATABASE_URL=./data/almadina.db
`
  
  fs.writeFileSync('.env.offline', offlineEnv)
  console.log('✅ Offline configuration created')
}

// Create data directory for SQLite
function setupDataDirectory() {
  console.log('\n📁 Setting up data directory...')
  
  if (!fs.existsSync('data')) {
    fs.mkdirSync('data', { recursive: true })
  }
  
  // Create a default SQLite database
  const sqlite3 = require('better-sqlite3')
  const db = sqlite3('./data/almadina.db')
  db.close()
  
  console.log('✅ Data directory and SQLite database created')
}

// Main build process
async function build() {
  setupOfflineConfig()
  setupDataDirectory()
  
  // Clean previous builds
  run('rm -rf dist dist-electron dist-server', 'Cleaning previous builds')
  
  // Build frontend
  run('npm run build:frontend', 'Building frontend')
  
  // Build backend
  run('npm run build:backend', 'Building backend')
  
  // Copy shared files
  run('mkdir -p dist-server/shared && cp -r shared/* dist-server/shared/', 'Copying shared files')
  
  // Copy SQLite database
  run('mkdir -p dist-server/data && cp -r data/* dist-server/data/', 'Copying database')
  
  // Build Electron packages for all platforms
  console.log('\n🔧 Building cross-platform packages...')
  
  // Windows
  run('npx electron-builder --win --x64 --ia32', 'Building Windows packages')
  
  // Linux (for Kali Linux and other distributions)
  run('npx electron-builder --linux --x64', 'Building Linux packages')
  
  console.log('\n🎉 Offline build completed successfully!')
  console.log('\n📂 Build artifacts:')
  console.log('   Windows: dist-electron/*.exe')
  console.log('   Linux: dist-electron/*.AppImage, *.deb, *.rpm')
  console.log('\n🚀 Ready for offline deployment!')
}

// Run the build
build().catch(error => {
  console.error('❌ Build failed:', error)
  process.exit(1)
})