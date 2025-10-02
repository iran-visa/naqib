import { app, BrowserWindow, Menu } from 'electron'
import path from 'path'
import { spawn } from 'child_process'
import net from 'net'
const isDev = process.env.NODE_ENV === 'development'

// Server process holder
let serverProcess = null
let serverPort = 5000

// Find an available port
function findAvailablePort(startPort) {
  return new Promise((resolve) => {
    const server = net.createServer()
    
    server.listen(startPort, () => {
      const port = server.address().port
      server.close(() => resolve(port))
    })
    
    server.on('error', () => {
      resolve(findAvailablePort(startPort + 1))
    })
  })
}

// Create the main window
function createWindow() {
  const win = new BrowserWindow({
    width: 1200,
    height: 800,
    webPreferences: {
      nodeIntegration: false,
      contextIsolation: true,
      webSecurity: true
    },
    icon: path.join(__dirname, '../assets/icon.png'), // Add icon if available
    show: false // Don't show until ready
  })

  // Set Arabic language for right-to-left support
  win.webContents.session.setSpellCheckerLanguages(['ar'])

  // Hide menu bar for cleaner look
  win.setMenuBarVisibility(false)

  // Load the application
  const loadURL = isDev 
    ? 'http://localhost:5000'
    : `http://localhost:${serverPort}`

  win.loadURL(loadURL)

  // Show window when ready
  win.once('ready-to-show', () => {
    win.show()
    if (isDev) {
      win.webContents.openDevTools()
    }
  })

  // Handle window closed
  win.on('closed', () => {
    if (serverProcess) {
      serverProcess.kill()
    }
  })

  return win
}

// Start the Express server
function startServer() {
  return new Promise((resolve, reject) => {
    const serverScript = path.join(process.resourcesPath, 'server', 'index.js')
    
    // Set environment variables for the server
    const env = {
      ...process.env,
      NODE_ENV: 'production',
      PORT: serverPort.toString(),
      STORAGE: 'sqlite',
      DATABASE_URL: path.join(app.getPath('userData'), 'almadina.db'),
      ELECTRON_RUN_AS_NODE: '1'
    }

    serverProcess = spawn(process.execPath, [serverScript], {
      env,
      stdio: ['ignore', 'pipe', 'pipe']
    })

    let isResolved = false

    serverProcess.stdout.on('data', (data) => {
      const output = data.toString()
      console.log('Server:', output)
      
      if (output.includes('serving on port') && !isResolved) {
        isResolved = true
        resolve()
      }
    })

    serverProcess.stderr.on('data', (data) => {
      console.error('Server Error:', data.toString())
    })

    serverProcess.on('error', (error) => {
      console.error('Failed to start server:', error)
      if (!isResolved) {
        reject(error)
      }
    })

    serverProcess.on('exit', (code, signal) => {
      console.log(`Server exited with code ${code} and signal ${signal}`)
    })

    // Timeout after 10 seconds
    setTimeout(() => {
      if (!isResolved) {
        reject(new Error('Server startup timeout'))
      }
    }, 10000)
  })
}

// App event handlers
app.whenReady().then(async () => {
  try {
    // Find available port first
    serverPort = await findAvailablePort(5000)
    console.log(`Using port: ${serverPort}`)
    
    // Start the server first
    if (!isDev) {
      console.log('Starting server...')
      await startServer()
      console.log('Server started successfully')
    }

    // Create the main window
    createWindow()

    app.on('activate', () => {
      if (BrowserWindow.getAllWindows().length === 0) {
        createWindow()
      }
    })
  } catch (error) {
    console.error('Failed to start application:', error)
    app.quit()
  }
})

app.on('window-all-closed', () => {
  if (serverProcess) {
    serverProcess.kill()
  }
  
  if (process.platform !== 'darwin') {
    app.quit()
  }
})

app.on('before-quit', () => {
  if (serverProcess) {
    serverProcess.kill()
  }
})

// Security: Prevent new window creation
app.on('web-contents-created', (event, contents) => {
  contents.on('new-window', (event, navigationUrl) => {
    event.preventDefault()
  })
})