
#!/usr/bin/env node

import { execSync } from 'child_process'
import fs from 'fs'
import path from 'path'

console.log('🔧 Building backend for production...')

try {
  // Create dist-server directory if it doesn't exist
  if (!fs.existsSync('dist-server')) {
    fs.mkdirSync('dist-server', { recursive: true })
  }

  // Bundle server with esbuild
  console.log('Bundling server with esbuild...')
  execSync(`npx esbuild server/index.ts --platform=node --packages=external --bundle --format=esm --outfile=dist-server/index.js --target=es2022`, {
    stdio: 'inherit'
  })

  // Copy shared directory to dist-server for schema access
  console.log('Copying shared files...')
  if (fs.existsSync('shared')) {
    execSync('cp -r shared dist-server/', { stdio: 'inherit' })
  }

  // Create a minimal package.json for the server
  console.log('Creating server package.json...')
  const packageJson = JSON.parse(fs.readFileSync('package.json', 'utf8'))
  const serverPackageJson = {
    name: packageJson.name + '-server',
    version: packageJson.version,
    type: 'module',
    main: 'index.js',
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
  console.log('📁 Output: dist-server/index.js')
} catch (error) {
  console.error('❌ Backend build failed:', error.message)
  process.exit(1)
}
