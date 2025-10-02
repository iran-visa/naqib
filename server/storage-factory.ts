// Storage Factory to choose between PostgreSQL and SQLite
import { WorkingSQLiteStorage } from './working-sqlite-storage'
import { initSQLiteDB } from './db-sqlite'
import type { IStorage } from './storage'

export async function createStorage(): Promise<IStorage> {
  // Force SQLite for now until database issues are resolved
  const storageType = 'sqlite' // process.env.STORAGE || 'sqlite'
  
  console.log(`Initializing storage: ${storageType}`)
  
  if (storageType === 'sqlite') {
    // Initialize SQLite database
    initSQLiteDB()
    return new WorkingSQLiteStorage()
  } else {
    // Use PostgreSQL only when explicitly requested - dynamic import to avoid loading db.ts unless needed
    const { DatabaseStorage } = await import('./storage')
    return new DatabaseStorage()
  }
}

// Export a promise that resolves to the storage instance
export const storagePromise = createStorage()