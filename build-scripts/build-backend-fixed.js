#!/usr/bin/env node

import { execSync } from 'child_process'
import fs from 'fs'

console.log('🔧 Building backend for production...')

try {
  // Create dist-server directory if it doesn't exist
  if (!fs.existsSync('dist-server')) {
    fs.mkdirSync('dist-server', { recursive: true })
  }

  // Use TypeScript compiler directly to avoid vite.config issues
  console.log('Compiling server TypeScript files...')
  execSync(`npx tsc --project tsconfig.json --outDir dist-server --target es2022 --module es2022 --moduleResolution bundler --esModuleInterop --allowSyntheticDefaultImports --skipLibCheck --resolveJsonModule`, {
    stdio: 'inherit'
  })

  // Copy only necessary files
  console.log('Copying essential server files...')
  
  // Copy shared directory
  if (fs.existsSync('shared')) {
    execSync('cp -r shared dist-server/', { stdio: 'inherit' })
  }

  // Create minimal package.json for production
  const packageJson = JSON.parse(fs.readFileSync('package.json', 'utf8'))
  const serverPackageJson = {
    name: packageJson.name + '-server',
    version: packageJson.version,
    type: 'module',
    main: 'server/index.js',
    dependencies: {
      'better-sqlite3': packageJson.dependencies['better-sqlite3'],
      'drizzle-orm': packageJson.dependencies['drizzle-orm'],
      'express': packageJson.dependencies['express'],
      'zod': packageJson.dependencies['zod'],
      'zod-validation-error': packageJson.dependencies['zod-validation-error']
    }
  }
  
  fs.writeFileSync(
    'dist-server/package.json', 
    JSON.stringify(serverPackageJson, null, 2)
  )

  console.log('✅ Backend build completed!')
  console.log('📁 Output: dist-server/')
} catch (error) {
  console.error('❌ Backend build failed:', error.message)
  process.exit(1)
}