#!/usr/bin/env node

import { execSync } from 'child_process'
import fs from 'fs'

console.log('🚀 Final build for Windows installer...')

try {
  // Step 1: Clean previous builds
  console.log('🧹 Cleaning previous builds...')
  if (fs.existsSync('dist-electron')) {
    execSync('rm -rf dist-electron', { stdio: 'inherit' })
  }

  // Step 2: Build frontend (already done)
  console.log('📦 Checking frontend build...')
  if (!fs.existsSync('dist/public/index.html')) {
    console.log('Building frontend...')
    execSync('node build-scripts/build-frontend.js', { stdio: 'inherit' })
  }

  // Step 3: Build backend (already done if exists)
  console.log('🔧 Checking backend build...')
  if (!fs.existsSync('dist-server/index.js')) {
    console.log('Building backend...')
    execSync('node build-scripts/build-backend.js', { stdio: 'inherit' })
  }

  // Step 4: Rename main.js to main.cjs for CommonJS
  console.log('🔧 Configuring Electron main process...')
  if (fs.existsSync('electron/main.js')) {
    execSync('cp electron/main.js electron/main.cjs', { stdio: 'inherit' })
  }

  // Step 5: Build with electron-builder
  console.log('⚡ Building Windows installer...')
  execSync('npx electron-builder --config electron.config.js --win', { 
    stdio: 'inherit',
    env: {
      ...process.env,
      NODE_ENV: 'production'
    }
  })

  console.log('✅ Windows installer build completed!')
  console.log('📁 Check dist-electron/ for installer files')

} catch (error) {
  console.error('❌ Build failed:', error.message)
  process.exit(1)
}