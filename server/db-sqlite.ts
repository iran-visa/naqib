import Database from 'better-sqlite3'
import { drizzle } from 'drizzle-orm/better-sqlite3'
import path from 'path'
import fs from 'fs'
// SQLite database setup for Electron
let db: ReturnType<typeof drizzle>
let sqlite: Database.Database

export function initSQLiteDB(dbPath?: string) {
  try {
    // Use provided path or environment variable or default path
    const defaultPath = process.env.SQLITE_DB_PATH || path.join('./data', 'almadina.db')
    const databasePath = dbPath || defaultPath

    // Ensure directory exists
    const dbDir = path.dirname(databasePath)
    if (!fs.existsSync(dbDir)) {
      fs.mkdirSync(dbDir, { recursive: true })
    }

    console.log(`Initializing SQLite database at: ${databasePath}`)

    sqlite = new Database(databasePath)

    // Enable foreign keys
    sqlite.pragma('foreign_keys = ON')

    // Create drizzle instance
    db = drizzle(sqlite)

    // Create tables if they don't exist
    createTables()

    return db
  } catch (error) {
    console.error('Failed to initialize SQLite database:', error)
    throw error
  }
}

function createTables() {
  if (!sqlite) {
    console.error('SQLite database not initialized')
    return
  }

  try {
    // Create all tables matching the new schema structure
    sqlite.exec(`
    CREATE TABLE IF NOT EXISTS shareholders (
      id TEXT PRIMARY KEY,
      name TEXT NOT NULL,
      share_percentage TEXT NOT NULL,
      recipient TEXT,
      dollar_amount TEXT,
      afghani_amount TEXT,
      date TEXT,
      details TEXT,
      created_at TEXT
    );

    CREATE TABLE IF NOT EXISTS employees (
      id TEXT PRIMARY KEY,
      name TEXT NOT NULL,
      phone TEXT,
      position TEXT NOT NULL,
      monthly_salary_afghani TEXT,
      date TEXT,
      summary TEXT,
      details TEXT,
      receipt TEXT,
      used_by TEXT,
      used_amount_afghani TEXT,
      general_revenue_deduction_afghani TEXT,
      shareholder_deduction_afghani TEXT,
      notes TEXT,
      remaining_afghani TEXT,
      created_at TEXT
    );

    CREATE TABLE IF NOT EXISTS customer_balances (
      id TEXT PRIMARY KEY,
      tenant_name TEXT NOT NULL,
      dollar_balance TEXT,
      afghani_balance TEXT,
      total_balance TEXT,
      details TEXT,
      created_at TEXT
    );

    CREATE TABLE IF NOT EXISTS cleaning_services (
      id TEXT PRIMARY KEY,
      tenant_name TEXT NOT NULL,
      shop_number TEXT NOT NULL,
      service_months TEXT,
      currency TEXT DEFAULT 'AFN',
      total_amount_afghani TEXT,
      total_amount_dollar TEXT,
      details TEXT,
      remaining_afghani TEXT,
      remaining_dollar TEXT,
      created_at TEXT
    );

    CREATE TABLE IF NOT EXISTS electricity_expenses (
      id TEXT PRIMARY KEY,
      tenant_name TEXT NOT NULL,
      shop_number TEXT NOT NULL,
      previous_reading TEXT,
      current_reading TEXT,
      consumed_kilowatts TEXT,
      currency TEXT DEFAULT 'AFN',
      price_per_kilowatt_afghani TEXT,
      price_per_kilowatt_dollar TEXT,
      total_amount_afghani TEXT,
      total_amount_dollar TEXT,
      details TEXT,
      remaining_afghani TEXT,
      remaining_dollar TEXT,
      created_at TEXT
    );

    CREATE TABLE IF NOT EXISTS shop_rental_revenue (
      id TEXT PRIMARY KEY,
      date TEXT,
      tenant_name TEXT NOT NULL,
      father_name TEXT,
      shop_number TEXT NOT NULL,
      phone TEXT,
      national_id TEXT,
      currency TEXT DEFAULT 'USD',
      monthly_rent_dollar TEXT,
      monthly_rent_afghani TEXT,
      total_contract_amount TEXT,
      advance_payment TEXT,
      advance_payment_currency TEXT DEFAULT 'USD',
      contract_months INTEGER,
      payable_dollar TEXT,
      payable_afghani TEXT,
      contract_due TEXT,
      details TEXT,
      monthly_payment_due_dollar TEXT,
      monthly_payment_due_afghani TEXT,
      start_date TEXT,
      end_date TEXT,
      remaining TEXT,
      created_at TEXT
    );

    CREATE TABLE IF NOT EXISTS miscellaneous_revenue (
      id TEXT PRIMARY KEY,
      date TEXT,
      tenant_name TEXT NOT NULL,
      shop_number TEXT NOT NULL,
      monthly_rent_dollar TEXT,
      monthly_rent_afghani TEXT,
      payable_dollar TEXT,
      payable_afghani TEXT,
      contract_due TEXT,
      details TEXT,
      monthly_payment_due_dollar TEXT,
      monthly_payment_due_afghani TEXT,
      start_date TEXT,
      end_date TEXT,
      remaining TEXT,
      currency TEXT DEFAULT 'USD',
      created_at TEXT
    );

    CREATE TABLE IF NOT EXISTS revenue_distribution (
      id TEXT PRIMARY KEY DEFAULT (lower(hex(randomblob(16)))),
      shareholder_name TEXT NOT NULL,
      share_percentage REAL NOT NULL,
      revenue_dollar REAL,
      revenue_afghani REAL,
      expense_dollar REAL,
      expense_afghani REAL,
      final_dollar REAL,
      final_afghani REAL,
      remaining REAL,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    );

    -- Create receipts table
    CREATE TABLE IF NOT EXISTS receipts (
      id TEXT PRIMARY KEY DEFAULT (lower(hex(randomblob(16)))),
      receipt_number TEXT NOT NULL,
      date TEXT NOT NULL,
      tenant_name TEXT NOT NULL,
      shop_number TEXT,
      payment_type TEXT NOT NULL,
      amount_paid TEXT NOT NULL,
      currency TEXT NOT NULL DEFAULT 'USD',
      description TEXT,
      customer_balance_id TEXT,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    );

    -- Create notes table
    CREATE TABLE IF NOT EXISTS notes (
      id TEXT PRIMARY KEY DEFAULT (lower(hex(randomblob(16)))),
      date TEXT NOT NULL,
      subject TEXT NOT NULL,
      content TEXT,
      created_at TEXT DEFAULT (datetime('now'))
    );

    -- Create expenses table
    CREATE TABLE IF NOT EXISTS expenses (
      id TEXT PRIMARY KEY DEFAULT (lower(hex(randomblob(16)))),
      date TEXT NOT NULL,
      expense_number TEXT,
      description TEXT NOT NULL,
      amount TEXT NOT NULL,
      currency TEXT NOT NULL DEFAULT 'USD',
      performed_by TEXT,
      expense_type TEXT NOT NULL,
      shareholder_id TEXT,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    );

    -- Create revenue distribution history table
    CREATE TABLE IF NOT EXISTS revenue_distribution_history (
      id TEXT PRIMARY KEY DEFAULT (lower(hex(randomblob(16)))),
      distribution_date TEXT NOT NULL,
      distribution_title TEXT NOT NULL,
      shareholder_name TEXT NOT NULL,
      share_percentage REAL NOT NULL,
      total_revenue_usd REAL,
      total_revenue_afn REAL,
      receipt_revenue_usd REAL,
      receipt_revenue_afn REAL,
      miscellaneous_revenue_usd REAL,
      miscellaneous_revenue_afn REAL,
      general_expenses_usd REAL,
      general_expenses_afn REAL,
      individual_expenses_usd REAL,
      individual_expenses_afn REAL,
      final_amount_usd REAL,
      final_amount_afn REAL,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    );

    -- Create archived tables for historical data
    CREATE TABLE IF NOT EXISTS archived_receipts (
      id TEXT PRIMARY KEY DEFAULT (lower(hex(randomblob(16)))),
      original_id TEXT NOT NULL,
      archive_period TEXT NOT NULL,
      receipt_number TEXT NOT NULL,
      date TEXT NOT NULL,
      tenant_name TEXT NOT NULL,
      shop_number TEXT,
      payment_type TEXT NOT NULL,
      amount_paid REAL NOT NULL,
      currency TEXT DEFAULT 'USD',
      description TEXT,
      customer_balance_id TEXT,
      original_created_at TEXT,
      archived_at TEXT DEFAULT (datetime('now'))
    );

    CREATE TABLE IF NOT EXISTS archived_expenses (
      id TEXT PRIMARY KEY DEFAULT (lower(hex(randomblob(16)))),
      original_id TEXT NOT NULL,
      archive_period TEXT NOT NULL,
      date TEXT NOT NULL,
      description TEXT NOT NULL,
      amount REAL NOT NULL,
      currency TEXT DEFAULT 'USD',
      expense_type TEXT NOT NULL,
      shareholder_id TEXT,
      original_created_at TEXT,
      archived_at TEXT DEFAULT (datetime('now'))
    );

    CREATE TABLE IF NOT EXISTS archived_miscellaneous_revenue (
      id TEXT PRIMARY KEY DEFAULT (lower(hex(randomblob(16)))),
      original_id TEXT NOT NULL,
      archive_period TEXT NOT NULL,
      date TEXT,
      tenant_name TEXT NOT NULL,
      shop_number TEXT NOT NULL,
      currency TEXT DEFAULT 'USD',
      monthly_rent_dollar REAL,
      monthly_rent_afghani REAL,
      payable_dollar REAL,
      payable_afghani REAL,
      contract_due TEXT,
      details TEXT,
      monthly_payment_due_dollar TEXT,
      monthly_payment_due_afghani TEXT,
      start_date TEXT,
      end_date TEXT,
      remaining REAL,
      original_created_at TEXT,
      archived_at TEXT DEFAULT (datetime('now'))
    );

    CREATE TABLE IF NOT EXISTS archived_electricity_expenses (
      id TEXT PRIMARY KEY DEFAULT (lower(hex(randomblob(16)))),
      original_id TEXT NOT NULL,
      archive_period TEXT NOT NULL,
      tenant_name TEXT NOT NULL,
      shop_number TEXT NOT NULL,
      previous_reading TEXT,
      current_reading TEXT,
      consumed_kilowatts TEXT,
      currency TEXT DEFAULT 'AFN',
      price_per_kilowatt_afghani TEXT,
      price_per_kilowatt_dollar TEXT,
      total_amount_afghani TEXT,
      total_amount_dollar TEXT,
      details TEXT,
      remaining_afghani TEXT,
      remaining_dollar TEXT,
      original_created_at TEXT,
      archived_at TEXT DEFAULT (datetime('now'))
    );

    CREATE TABLE IF NOT EXISTS archived_cleaning_services (
      id TEXT PRIMARY KEY DEFAULT (lower(hex(randomblob(16)))),
      original_id TEXT NOT NULL,
      archive_period TEXT NOT NULL,
      tenant_name TEXT NOT NULL,
      shop_number TEXT NOT NULL,
      service_months TEXT,
      currency TEXT DEFAULT 'AFN',
      total_amount_afghani REAL,
      total_amount_dollar REAL,
      details TEXT,
      remaining_afghani REAL,
      remaining_dollar REAL,
      original_created_at TEXT,
      archived_at TEXT DEFAULT (datetime('now'))
    );
  `)

  console.log('All tables created successfully')
  
  // Add missing columns to existing tables (migrations)
  try {
    // Helper function to check if column exists
    const hasColumn = (tableName: string, columnName: string) => {
      const columns = sqlite.prepare(`PRAGMA table_info(${tableName})`).all();
      return columns.some((col: any) => col.name === columnName);
    };

    // Add missing columns to expenses table
    if (!hasColumn('expenses', 'currency')) {
      console.log('Adding missing currency column to expenses table');
      sqlite.exec(`ALTER TABLE expenses ADD COLUMN currency TEXT NOT NULL DEFAULT 'USD';`);
    }

    // Add missing columns to electricity_expenses table
    if (!hasColumn('electricity_expenses', 'currency')) {
      console.log('Adding missing currency column to electricity_expenses table');
      sqlite.exec(`ALTER TABLE electricity_expenses ADD COLUMN currency TEXT DEFAULT 'AFN';`);
    }
    if (!hasColumn('electricity_expenses', 'price_per_kilowatt_dollar')) {
      console.log('Adding missing price_per_kilowatt_dollar column to electricity_expenses table');
      sqlite.exec(`ALTER TABLE electricity_expenses ADD COLUMN price_per_kilowatt_dollar TEXT;`);
    }
    if (!hasColumn('electricity_expenses', 'total_amount_dollar')) {
      console.log('Adding missing total_amount_dollar column to electricity_expenses table');
      sqlite.exec(`ALTER TABLE electricity_expenses ADD COLUMN total_amount_dollar TEXT;`);
    }
    if (!hasColumn('electricity_expenses', 'remaining_dollar')) {
      console.log('Adding missing remaining_dollar column to electricity_expenses table');
      sqlite.exec(`ALTER TABLE electricity_expenses ADD COLUMN remaining_dollar TEXT;`);
    }

    // Add missing columns to cleaning_services table
    if (!hasColumn('cleaning_services', 'currency')) {
      console.log('Adding missing currency column to cleaning_services table');
      sqlite.exec(`ALTER TABLE cleaning_services ADD COLUMN currency TEXT DEFAULT 'AFN';`);
    }
    if (!hasColumn('cleaning_services', 'total_amount_dollar')) {
      console.log('Adding missing total_amount_dollar column to cleaning_services table');
      sqlite.exec(`ALTER TABLE cleaning_services ADD COLUMN total_amount_dollar TEXT;`);
    }
    if (!hasColumn('cleaning_services', 'remaining_dollar')) {
      console.log('Adding missing remaining_dollar column to cleaning_services table');
      sqlite.exec(`ALTER TABLE cleaning_services ADD COLUMN remaining_dollar TEXT;`);
    }

    // Add missing currency column to shop_rental_revenue table
    if (!hasColumn('shop_rental_revenue', 'currency')) {
      console.log('Adding missing currency column to shop_rental_revenue table');
      sqlite.exec(`ALTER TABLE shop_rental_revenue ADD COLUMN currency TEXT DEFAULT 'USD';`);
    }

    // Add missing currency column to miscellaneous_revenue table if needed
    if (!hasColumn('miscellaneous_revenue', 'currency')) {
      console.log('Adding missing currency column to miscellaneous_revenue table');
      sqlite.exec(`ALTER TABLE miscellaneous_revenue ADD COLUMN currency TEXT DEFAULT 'USD';`);
    }

  } catch (migrationError) {
    console.error('Error applying migrations:', migrationError);
  }
  
  } catch (error) {
    console.error('Error creating tables:', error)
    throw error
  }
}

export function getSQLiteDB() {
  if (!db) {
    throw new Error('SQLite database not initialized. Call initSQLiteDB() first.')
  }
  return db
}

export { db as sqliteDB }

// Initialize with environment-based path
if (process.env.STORAGE === 'sqlite') {
  initSQLiteDB()
}