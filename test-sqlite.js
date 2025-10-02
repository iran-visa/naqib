// Quick test for SQLite mode
import { spawn } from 'child_process'

console.log('🧪 Testing SQLite mode...')

const env = {
  ...process.env,
  NODE_ENV: 'production',
  STORAGE: 'sqlite',
  DATABASE_URL: './test-almadina.db',
  PORT: '3001'
}

const server = spawn('node', ['dist-server/index.js'], {
  env,
  stdio: 'inherit'
})

setTimeout(() => {
  server.kill()
  console.log('✅ SQLite test completed')
}, 5000)