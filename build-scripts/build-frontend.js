#!/usr/bin/env node

import { execSync } from 'child_process'

console.log('📦 Building frontend for production...')

try {
  // Set environment variables for production build
  process.env.NODE_ENV = 'production'
  
  // Run Vite build
  execSync('npx vite build', { 
    stdio: 'inherit',
    env: {
      ...process.env,
      NODE_ENV: 'production'
    }
  })
  
  console.log('✅ Frontend build completed!')
} catch (error) {
  console.error('❌ Frontend build failed:', error.message)
  process.exit(1)
}