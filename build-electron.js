#!/usr/bin/env node

const { execSync } = require('child_process')
const fs = require('fs')
const path = require('path')

console.log('🚀 Building Almadina Center Management for Windows...')

try {
  // Step 1: Build frontend
  console.log('📦 Building frontend...')
  execSync('npm run build:frontend', { stdio: 'inherit' })

  // Step 2: Build backend
  console.log('🔧 Building backend...')
  execSync('npm run build:backend', { stdio: 'inherit' })

  // Step 3: Ensure directories exist
  if (!fs.existsSync('dist-electron')) {
    fs.mkdirSync('dist-electron', { recursive: true })
  }

  // Step 4: Build Electron app
  console.log('⚡ Building Electron application...')
  execSync('npx electron-builder --config electron.config.js', { stdio: 'inherit' })

  console.log('✅ Build completed successfully!')
  console.log('📁 Output files are in: dist-electron/')
  
  // List output files
  const outputDir = path.join(__dirname, 'dist-electron')
  if (fs.existsSync(outputDir)) {
    const files = fs.readdirSync(outputDir)
    console.log('\n📋 Generated files:')
    files.forEach(file => {
      const filePath = path.join(outputDir, file)
      const stats = fs.statSync(filePath)
      const sizeInMB = (stats.size / (1024 * 1024)).toFixed(2)
      console.log(`  • ${file} (${sizeInMB} MB)`)
    })
  }

} catch (error) {
  console.error('❌ Build failed:', error.message)
  process.exit(1)
}