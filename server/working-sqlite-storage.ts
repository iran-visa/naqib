import { eq, count, desc } from 'drizzle-orm'
import { getSQLiteDB } from './db-sqlite'
import * as sqliteSchema from '../shared/sqlite-schema'
import type { IStorage } from './storage'
import type {
  Shareholder, InsertShareholder,
  Employee, InsertEmployee,
  CustomerBalance, InsertCustomerBalance,
  CleaningService, InsertCleaningService,
  ElectricityExpense, InsertElectricityExpense,
  ShopRentalRevenue, InsertShopRentalRevenue,
  MiscellaneousRevenue, InsertMiscellaneousRevenue
} from '../shared/schema'

// Helper function to generate UUID for SQLite
function generateId(): string {
  return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, function(c) {
    const r = Math.random() * 16 | 0
    const v = c == 'x' ? r : (r & 0x3 | 0x8)
    return v.toString(16)
  })
}

// Helper functions to convert between string and number types
function convertToNumber(value: string | number | null | undefined): number | null {
  if (value === null || value === undefined || value === '') return null
  const num = typeof value === 'string' ? parseFloat(value) : value
  return isNaN(num) ? null : num
}

function convertToString(value: number | null | undefined): string | null {
  if (value === null || value === undefined) return null
  return value.toString()
}

// Helper to prepare SQLite insert data by converting strings to numbers
function prepareSQLiteData(data: any): any {
  const converted = { ...data }
  
  // Convert numeric string fields to numbers for SQLite
  const numericFields = [
    'sharePercentage', 'dollarAmount', 'afghaniAmount',
    'dollarBalance', 'afghaniBalance', 'totalBalance',
    'monthlySalaryAfghani', 'usedAmountAfghani', 'generalRevenueDeductionAfghani', 
    'shareholderDeductionAfghani', 'remainingAfghani',
    'totalAmountAfghani', 'totalAmountDollar', 'remainingAfghani', 'remainingDollar',
    'previousReading', 'currentReading', 'consumedKilowatts', 'pricePerKilowattAfghani', 
    'pricePerKilowattDollar', 'totalAmountAfghani', 'totalAmountDollar',
    'monthlyRentDollar', 'monthlyRentAfghani', 'payableDollar', 'payableAfghani',
    'totalContractAmount', 'advancePayment', 'remaining', 'contractMonths', 'amount'
  ]
  
  numericFields.forEach(field => {
    if (field in converted) {
      converted[field] = convertToNumber(converted[field])
    }
  })
  
  // Remove fields that don't exist in SQLite schema
  delete converted.currency
  delete converted.advancePaymentCurrency
  
  return converted
}

// Helper to prepare archive data with proper conversions
function prepareArchiveData(data: any, archivePeriod: string, originalId: string): any {
  const prepared = { ...data }
  prepared.archivePeriod = archivePeriod
  prepared.originalId = originalId
  
  // Convert dates to strings for SQLite
  if (prepared.originalCreatedAt instanceof Date) {
    prepared.originalCreatedAt = prepared.originalCreatedAt.toISOString()
  } else if (typeof prepared.originalCreatedAt === 'string') {
    // Keep as is
  } else {
    prepared.originalCreatedAt = new Date().toISOString()
  }
  
  // Remove the original id field since we use originalId
  delete prepared.id
  delete prepared.createdAt
  
  return prepared
}

// Working SQLite Storage Implementation
export class WorkingSQLiteStorage implements IStorage {
  private db = getSQLiteDB()

  // Shareholders - Working correctly
  async getShareholders(): Promise<Shareholder[]> {
    const result = await this.db.select().from(sqliteSchema.shareholders)
    return result.map(row => ({
      ...row,
      sharePercentage: row.sharePercentage?.toString() || '0',
      dollarAmount: row.dollarAmount?.toString() || null,
      afghaniAmount: row.afghaniAmount?.toString() || null,
      createdAt: row.createdAt ? new Date(row.createdAt) : null
    }))
  }
  
  async getShareholder(id: string): Promise<Shareholder | undefined> {
    const [shareholder] = await this.db.select().from(sqliteSchema.shareholders)
      .where(eq(sqliteSchema.shareholders.id, id))
    return shareholder ? {
      ...shareholder,
      sharePercentage: shareholder.sharePercentage?.toString() || '0',
      dollarAmount: shareholder.dollarAmount?.toString() || null,
      afghaniAmount: shareholder.afghaniAmount?.toString() || null,
      createdAt: shareholder.createdAt ? new Date(shareholder.createdAt) : null
    } : undefined
  }

  async createShareholder(data: InsertShareholder): Promise<Shareholder> {
    const sqliteData = prepareSQLiteData(data)
    const [result] = await this.db.insert(sqliteSchema.shareholders)
      .values(sqliteData)
      .returning()
    return {
      ...result,
      sharePercentage: result.sharePercentage?.toString() || '0',
      dollarAmount: result.dollarAmount?.toString() || null,
      afghaniAmount: result.afghaniAmount?.toString() || null,
      createdAt: result.createdAt ? new Date(result.createdAt) : null
    }
  }

  async updateShareholder(id: string, data: any): Promise<Shareholder | undefined> {
    const sqliteData = prepareSQLiteData(data)
    const [result] = await this.db.update(sqliteSchema.shareholders)
      .set(sqliteData)
      .where(eq(sqliteSchema.shareholders.id, id))
      .returning()
    return result ? {
      ...result,
      sharePercentage: result.sharePercentage?.toString() || '0',
      dollarAmount: result.dollarAmount?.toString() || null,
      afghaniAmount: result.afghaniAmount?.toString() || null,
      createdAt: result.createdAt ? new Date(result.createdAt) : null
    } : undefined
  }

  async deleteShareholder(id: string): Promise<boolean> {
    const result = await this.db.delete(sqliteSchema.shareholders)
      .where(eq(sqliteSchema.shareholders.id, id))
    return result.changes > 0
  }

  // Customer Balances - Fixed implementation
  async getCustomerBalances(): Promise<CustomerBalance[]> {
    const result = await this.db.select().from(sqliteSchema.customerBalances)
    return result.map(row => ({
      ...row,
      dollarBalance: row.dollarBalance?.toString() || null,
      afghaniBalance: row.afghaniBalance?.toString() || null,
      totalBalance: row.totalBalance?.toString() || null,
      createdAt: row.createdAt ? new Date(row.createdAt) : null
    }))
  }
  
  async getCustomerBalance(id: string): Promise<CustomerBalance | undefined> {
    const [balance] = await this.db.select().from(sqliteSchema.customerBalances)
      .where(eq(sqliteSchema.customerBalances.id, id))
    return balance ? {
      ...balance,
      dollarBalance: balance.dollarBalance?.toString() || null,
      afghaniBalance: balance.afghaniBalance?.toString() || null,
      totalBalance: balance.totalBalance?.toString() || null,
      createdAt: balance.createdAt ? new Date(balance.createdAt) : null
    } : undefined
  }

  async createCustomerBalance(data: InsertCustomerBalance): Promise<CustomerBalance> {
    const sqliteData = prepareSQLiteData(data)
    const [result] = await this.db.insert(sqliteSchema.customerBalances)
      .values(sqliteData)
      .returning()
    return {
      ...result,
      dollarBalance: result.dollarBalance?.toString() || null,
      afghaniBalance: result.afghaniBalance?.toString() || null,
      totalBalance: result.totalBalance?.toString() || null,
      createdAt: result.createdAt ? new Date(result.createdAt) : null
    }
  }

  async updateCustomerBalance(id: string, data: any): Promise<CustomerBalance | undefined> {
    const sqliteData = prepareSQLiteData(data)
    const [result] = await this.db.update(sqliteSchema.customerBalances)
      .set(sqliteData)
      .where(eq(sqliteSchema.customerBalances.id, id))
      .returning()
    return result ? {
      ...result,
      dollarBalance: result.dollarBalance?.toString() || null,
      afghaniBalance: result.afghaniBalance?.toString() || null,
      totalBalance: result.totalBalance?.toString() || null,
      createdAt: result.createdAt ? new Date(result.createdAt) : null
    } : undefined
  }

  async deleteCustomerBalance(id: string): Promise<boolean> {
    const result = await this.db.delete(sqliteSchema.customerBalances)
      .where(eq(sqliteSchema.customerBalances.id, id))
    return result.changes > 0
  }

  // Employees - Fixed implementation
  async getEmployees(): Promise<Employee[]> {
    const result = await this.db.select().from(sqliteSchema.employees)
    return result.map(row => ({
      ...row,
      monthlySalaryAfghani: row.monthlySalaryAfghani?.toString() || null,
      usedAmountAfghani: row.usedAmountAfghani?.toString() || null,
      generalRevenueDeductionAfghani: row.generalRevenueDeductionAfghani?.toString() || null,
      shareholderDeductionAfghani: row.shareholderDeductionAfghani?.toString() || null,
      remainingAfghani: row.remainingAfghani?.toString() || null,
      createdAt: row.createdAt ? new Date(row.createdAt) : null
    }))
  }
  
  async getEmployee(id: string): Promise<Employee | undefined> {
    const [employee] = await this.db.select().from(sqliteSchema.employees)
      .where(eq(sqliteSchema.employees.id, id))
    return employee ? {
      ...employee,
      monthlySalaryAfghani: employee.monthlySalaryAfghani?.toString() || null,
      usedAmountAfghani: employee.usedAmountAfghani?.toString() || null,
      generalRevenueDeductionAfghani: employee.generalRevenueDeductionAfghani?.toString() || null,
      shareholderDeductionAfghani: employee.shareholderDeductionAfghani?.toString() || null,
      remainingAfghani: employee.remainingAfghani?.toString() || null,
      createdAt: employee.createdAt ? new Date(employee.createdAt) : null
    } : undefined
  }

  async createEmployee(data: InsertEmployee): Promise<Employee> {
    const sqliteData = prepareSQLiteData(data)
    const [result] = await this.db.insert(sqliteSchema.employees)
      .values(sqliteData)
      .returning()
    return {
      ...result,
      monthlySalaryAfghani: result.monthlySalaryAfghani?.toString() || null,
      usedAmountAfghani: result.usedAmountAfghani?.toString() || null,
      generalRevenueDeductionAfghani: result.generalRevenueDeductionAfghani?.toString() || null,
      shareholderDeductionAfghani: result.shareholderDeductionAfghani?.toString() || null,
      remainingAfghani: result.remainingAfghani?.toString() || null,
      createdAt: result.createdAt ? new Date(result.createdAt) : null
    }
  }

  async updateEmployee(id: string, data: any): Promise<Employee | undefined> {
    const sqliteData = prepareSQLiteData(data)
    const [result] = await this.db.update(sqliteSchema.employees)
      .set(sqliteData)
      .where(eq(sqliteSchema.employees.id, id))
      .returning()
    return result ? {
      ...result,
      monthlySalaryAfghani: result.monthlySalaryAfghani?.toString() || null,
      usedAmountAfghani: result.usedAmountAfghani?.toString() || null,
      generalRevenueDeductionAfghani: result.generalRevenueDeductionAfghani?.toString() || null,
      shareholderDeductionAfghani: result.shareholderDeductionAfghani?.toString() || null,
      remainingAfghani: result.remainingAfghani?.toString() || null,
      createdAt: result.createdAt ? new Date(result.createdAt) : null
    } : undefined
  }

  async deleteEmployee(id: string): Promise<boolean> {
    const result = await this.db.delete(sqliteSchema.employees)
      .where(eq(sqliteSchema.employees.id, id))
    return result.changes > 0
  }

  // Cleaning Services - Fixed implementation
  async getCleaningServices(): Promise<CleaningService[]> {
    const result = await this.db.select().from(sqliteSchema.cleaningServices)
    return result.map(row => ({
      ...row,
      currency: 'AFN', // Default value since SQLite schema doesn't have this field
      totalAmountAfghani: row.totalAmountAfghani?.toString() || null,
      totalAmountDollar: null, // Not in SQLite schema
      remainingAfghani: row.remainingAfghani?.toString() || null,
      remainingDollar: null, // Not in SQLite schema
      createdAt: row.createdAt ? new Date(row.createdAt) : null
    }))
  }
  
  async getCleaningService(id: string): Promise<CleaningService | undefined> {
    const [service] = await this.db.select().from(sqliteSchema.cleaningServices)
      .where(eq(sqliteSchema.cleaningServices.id, id))
    return service ? {
      ...service,
      currency: 'AFN', // Default value since SQLite schema doesn't have this field
      totalAmountAfghani: service.totalAmountAfghani?.toString() || null,
      totalAmountDollar: null, // Not in SQLite schema
      remainingAfghani: service.remainingAfghani?.toString() || null,
      remainingDollar: null, // Not in SQLite schema
      createdAt: service.createdAt ? new Date(service.createdAt) : null
    } : undefined
  }

  async createCleaningService(data: InsertCleaningService): Promise<CleaningService> {
    const sqliteData = prepareSQLiteData(data)
    const [result] = await this.db.insert(sqliteSchema.cleaningServices)
      .values(sqliteData)
      .returning()
    return {
      ...result,
      currency: 'AFN', // Default value since SQLite schema doesn't have this field
      totalAmountAfghani: result.totalAmountAfghani?.toString() || null,
      totalAmountDollar: null, // Not in SQLite schema
      remainingAfghani: result.remainingAfghani?.toString() || null,
      remainingDollar: null, // Not in SQLite schema
      createdAt: result.createdAt ? new Date(result.createdAt) : null
    }
  }

  async updateCleaningService(id: string, data: any): Promise<CleaningService | undefined> {
    const sqliteData = prepareSQLiteData(data)
    const [result] = await this.db.update(sqliteSchema.cleaningServices)
      .set(sqliteData)
      .where(eq(sqliteSchema.cleaningServices.id, id))
      .returning()
    return result ? {
      ...result,
      currency: 'AFN', // Default value since SQLite schema doesn't have this field
      totalAmountAfghani: result.totalAmountAfghani?.toString() || null,
      totalAmountDollar: null, // Not in SQLite schema
      remainingAfghani: result.remainingAfghani?.toString() || null,
      remainingDollar: null, // Not in SQLite schema
      createdAt: result.createdAt ? new Date(result.createdAt) : null
    } : undefined
  }

  async deleteCleaningService(id: string): Promise<boolean> {
    const result = await this.db.delete(sqliteSchema.cleaningServices)
      .where(eq(sqliteSchema.cleaningServices.id, id))
    return result.changes > 0
  }

  // Electricity Expenses - Fixed implementation
  async getElectricityExpenses(): Promise<ElectricityExpense[]> {
    const result = await this.db.select().from(sqliteSchema.electricityExpenses)
    return result.map(row => ({
      ...row,
      currency: 'AFN', // Default value since SQLite schema doesn't have this field
      previousReading: row.previousReading?.toString() || null,
      currentReading: row.currentReading?.toString() || null,
      consumedKilowatts: row.consumedKilowatts?.toString() || null,
      pricePerKilowattAfghani: row.pricePerKilowattAfghani?.toString() || null,
      pricePerKilowattDollar: null, // Not in SQLite schema
      totalAmountAfghani: row.totalAmountAfghani?.toString() || null,
      totalAmountDollar: null, // Not in SQLite schema
      remainingAfghani: row.remainingAfghani?.toString() || null,
      remainingDollar: null, // Not in SQLite schema
      createdAt: row.createdAt ? new Date(row.createdAt) : null
    }))
  }
  
  async getElectricityExpense(id: string): Promise<ElectricityExpense | undefined> {
    const [expense] = await this.db.select().from(sqliteSchema.electricityExpenses)
      .where(eq(sqliteSchema.electricityExpenses.id, id))
    return expense ? {
      ...expense,
      currency: 'AFN', // Default value since SQLite schema doesn't have this field
      previousReading: expense.previousReading?.toString() || null,
      currentReading: expense.currentReading?.toString() || null,
      consumedKilowatts: expense.consumedKilowatts?.toString() || null,
      pricePerKilowattAfghani: expense.pricePerKilowattAfghani?.toString() || null,
      pricePerKilowattDollar: null, // Not in SQLite schema
      totalAmountAfghani: expense.totalAmountAfghani?.toString() || null,
      totalAmountDollar: null, // Not in SQLite schema
      remainingAfghani: expense.remainingAfghani?.toString() || null,
      remainingDollar: null, // Not in SQLite schema
      createdAt: expense.createdAt ? new Date(expense.createdAt) : null
    } : undefined
  }

  async createElectricityExpense(data: InsertElectricityExpense): Promise<ElectricityExpense> {
    const sqliteData = prepareSQLiteData(data)
    const [result] = await this.db.insert(sqliteSchema.electricityExpenses)
      .values(sqliteData)
      .returning()
    return {
      ...result,
      currency: 'AFN', // Default value since SQLite schema doesn't have this field
      previousReading: result.previousReading?.toString() || null,
      currentReading: result.currentReading?.toString() || null,
      consumedKilowatts: result.consumedKilowatts?.toString() || null,
      pricePerKilowattAfghani: result.pricePerKilowattAfghani?.toString() || null,
      pricePerKilowattDollar: null, // Not in SQLite schema
      totalAmountAfghani: result.totalAmountAfghani?.toString() || null,
      totalAmountDollar: null, // Not in SQLite schema
      remainingAfghani: result.remainingAfghani?.toString() || null,
      remainingDollar: null, // Not in SQLite schema
      createdAt: result.createdAt ? new Date(result.createdAt) : null
    }
  }

  async updateElectricityExpense(id: string, data: any): Promise<ElectricityExpense | undefined> {
    const sqliteData = prepareSQLiteData(data)
    const [result] = await this.db.update(sqliteSchema.electricityExpenses)
      .set(sqliteData)
      .where(eq(sqliteSchema.electricityExpenses.id, id))
      .returning()
    return result ? {
      ...result,
      currency: 'AFN', // Default value since SQLite schema doesn't have this field
      previousReading: result.previousReading?.toString() || null,
      currentReading: result.currentReading?.toString() || null,
      consumedKilowatts: result.consumedKilowatts?.toString() || null,
      pricePerKilowattAfghani: result.pricePerKilowattAfghani?.toString() || null,
      pricePerKilowattDollar: null, // Not in SQLite schema
      totalAmountAfghani: result.totalAmountAfghani?.toString() || null,
      totalAmountDollar: null, // Not in SQLite schema
      remainingAfghani: result.remainingAfghani?.toString() || null,
      remainingDollar: null, // Not in SQLite schema
      createdAt: result.createdAt ? new Date(result.createdAt) : null
    } : undefined
  }

  async deleteElectricityExpense(id: string): Promise<boolean> {
    const result = await this.db.delete(sqliteSchema.electricityExpenses)
      .where(eq(sqliteSchema.electricityExpenses.id, id))
    return result.changes > 0
  }

  // Shop Rental Revenue - Fixed implementation
  async getShopRentalRevenues(): Promise<ShopRentalRevenue[]> {
    const result = await this.db.select().from(sqliteSchema.shopRentalRevenue)
    return result.map(row => ({
      ...row,
      currency: 'USD', // Default since SQLite schema doesn't have this field
      monthlyRentDollar: convertToString(row.monthlyRentDollar),
      monthlyRentAfghani: convertToString(row.monthlyRentAfghani),
      totalContractAmount: convertToString(row.totalContractAmount),
      advancePayment: convertToString(row.advancePayment),
      advancePaymentCurrency: row.advancePaymentCurrency || 'USD',
      contractMonths: row.contractMonths || null,
      payableDollar: convertToString(row.payableDollar),
      payableAfghani: convertToString(row.payableAfghani),
      remaining: convertToString(row.remaining),
      createdAt: row.createdAt ? new Date(row.createdAt) : null
    }))
  }
  
  async getShopRentalRevenue(id: string): Promise<ShopRentalRevenue | undefined> {
    const [revenue] = await this.db.select().from(sqliteSchema.shopRentalRevenue)
      .where(eq(sqliteSchema.shopRentalRevenue.id, id))
    return revenue ? {
      ...revenue,
      currency: 'USD', // Default since SQLite schema doesn't have this field
      monthlyRentDollar: convertToString(revenue.monthlyRentDollar),
      monthlyRentAfghani: convertToString(revenue.monthlyRentAfghani),
      totalContractAmount: convertToString(revenue.totalContractAmount),
      advancePayment: convertToString(revenue.advancePayment),
      advancePaymentCurrency: revenue.advancePaymentCurrency || 'USD',
      contractMonths: revenue.contractMonths || null,
      payableDollar: convertToString(revenue.payableDollar),
      payableAfghani: convertToString(revenue.payableAfghani),
      remaining: convertToString(revenue.remaining),
      createdAt: revenue.createdAt ? new Date(revenue.createdAt) : null
    } : undefined
  }

  async createShopRentalRevenue(data: InsertShopRentalRevenue): Promise<ShopRentalRevenue> {
    const sqliteData = prepareSQLiteData(data)
    const [result] = await this.db.insert(sqliteSchema.shopRentalRevenue)
      .values(sqliteData)
      .returning()
    return {
      ...result,
      currency: 'USD', // Default since SQLite schema doesn't have this field
      monthlyRentDollar: convertToString(result.monthlyRentDollar),
      monthlyRentAfghani: convertToString(result.monthlyRentAfghani),
      totalContractAmount: convertToString(result.totalContractAmount),
      advancePayment: convertToString(result.advancePayment),
      advancePaymentCurrency: result.advancePaymentCurrency || 'USD',
      contractMonths: result.contractMonths || null,
      payableDollar: convertToString(result.payableDollar),
      payableAfghani: convertToString(result.payableAfghani),
      remaining: convertToString(result.remaining),
      createdAt: result.createdAt ? new Date(result.createdAt) : null
    }
  }

  async updateShopRentalRevenue(id: string, data: any): Promise<ShopRentalRevenue | undefined> {
    const sqliteData = prepareSQLiteData(data)
    const [result] = await this.db.update(sqliteSchema.shopRentalRevenue)
      .set(sqliteData)
      .where(eq(sqliteSchema.shopRentalRevenue.id, id))
      .returning()
    return result ? {
      ...result,
      currency: 'USD', // Default since SQLite schema doesn't have this field
      monthlyRentDollar: convertToString(result.monthlyRentDollar),
      monthlyRentAfghani: convertToString(result.monthlyRentAfghani),
      totalContractAmount: convertToString(result.totalContractAmount),
      advancePayment: convertToString(result.advancePayment),
      advancePaymentCurrency: result.advancePaymentCurrency || 'USD',
      contractMonths: result.contractMonths || null,
      payableDollar: convertToString(result.payableDollar),
      payableAfghani: convertToString(result.payableAfghani),
      remaining: convertToString(result.remaining),
      createdAt: result.createdAt ? new Date(result.createdAt) : null
    } : undefined
  }

  async deleteShopRentalRevenue(id: string): Promise<boolean> {
    const result = await this.db.delete(sqliteSchema.shopRentalRevenue)
      .where(eq(sqliteSchema.shopRentalRevenue.id, id))
    return result.changes > 0
  }

  // Miscellaneous Revenue - Fixed implementation
  async getMiscellaneousRevenues(): Promise<MiscellaneousRevenue[]> {
    const result = await this.db.select().from(sqliteSchema.miscellaneousRevenue)
    return result.map(row => ({
      ...row,
      currency: row.currency || 'USD',
      monthlyRentDollar: convertToString(row.monthlyRentDollar),
      monthlyRentAfghani: convertToString(row.monthlyRentAfghani),
      payableDollar: convertToString(row.payableDollar),
      payableAfghani: convertToString(row.payableAfghani),
      remaining: convertToString(row.remaining),
      createdAt: row.createdAt ? new Date(row.createdAt) : null
    }))
  }
  
  async getMiscellaneousRevenue(id: string): Promise<MiscellaneousRevenue | undefined> {
    const [revenue] = await this.db.select().from(sqliteSchema.miscellaneousRevenue)
      .where(eq(sqliteSchema.miscellaneousRevenue.id, id))
    return revenue ? {
      ...revenue,
      currency: revenue.currency || 'USD',
      monthlyRentDollar: convertToString(revenue.monthlyRentDollar),
      monthlyRentAfghani: convertToString(revenue.monthlyRentAfghani),
      payableDollar: convertToString(revenue.payableDollar),
      payableAfghani: convertToString(revenue.payableAfghani),
      remaining: convertToString(revenue.remaining),
      createdAt: revenue.createdAt ? new Date(revenue.createdAt) : null
    } : undefined
  }

  async createMiscellaneousRevenue(data: InsertMiscellaneousRevenue): Promise<MiscellaneousRevenue> {
    const sqliteData = prepareSQLiteData(data)
    const [result] = await this.db.insert(sqliteSchema.miscellaneousRevenue)
      .values(sqliteData)
      .returning()
    return {
      ...result,
      currency: result.currency || 'USD',
      monthlyRentDollar: convertToString(result.monthlyRentDollar),
      monthlyRentAfghani: convertToString(result.monthlyRentAfghani),
      payableDollar: convertToString(result.payableDollar),
      payableAfghani: convertToString(result.payableAfghani),
      remaining: convertToString(result.remaining),
      createdAt: result.createdAt ? new Date(result.createdAt) : null
    }
  }

  async updateMiscellaneousRevenue(id: string, data: any): Promise<MiscellaneousRevenue | undefined> {
    const sqliteData = prepareSQLiteData(data)
    const [result] = await this.db.update(sqliteSchema.miscellaneousRevenue)
      .set(sqliteData)
      .where(eq(sqliteSchema.miscellaneousRevenue.id, id))
      .returning()
    return result ? {
      ...result,
      currency: result.currency || 'USD',
      monthlyRentDollar: convertToString(result.monthlyRentDollar),
      monthlyRentAfghani: convertToString(result.monthlyRentAfghani),
      payableDollar: convertToString(result.payableDollar),
      payableAfghani: convertToString(result.payableAfghani),
      remaining: convertToString(result.remaining),
      createdAt: result.createdAt ? new Date(result.createdAt) : null
    } : undefined
  }

  async deleteMiscellaneousRevenue(id: string): Promise<boolean> {
    const result = await this.db.delete(sqliteSchema.miscellaneousRevenue)
      .where(eq(sqliteSchema.miscellaneousRevenue.id, id))
    return result.changes > 0
  }

  // Clear all data - Fixed implementation
  async clearAllData(): Promise<boolean> {
    try {
      await this.db.delete(sqliteSchema.shareholders)
      await this.db.delete(sqliteSchema.customerBalances)
      await this.db.delete(sqliteSchema.employees)
      await this.db.delete(sqliteSchema.cleaningServices)
      await this.db.delete(sqliteSchema.electricityExpenses)
      await this.db.delete(sqliteSchema.shopRentalRevenue)
      await this.db.delete(sqliteSchema.miscellaneousRevenue)
      return true
    } catch (error) {
      console.error('Error clearing all data:', error)
      return false
    }
  }

  // Dashboard Statistics - Working implementation
  async getDashboardStats(): Promise<{
    shareholdersCount: number;
    employeesCount: number;
    customerBalancesCount: number;
    totalRevenueUSD: number;
    totalRevenueAFN: number;
    totalExpenses: number;
    receiptsCount: number;
    totalReceiptsAmountUSD: number;
    totalReceiptsAmountAFN: number;
  }> {
    try {
      // Count records from each table
      const [shareholdersResult] = await this.db.select({ count: count() }).from(sqliteSchema.shareholders)
      const [employeesResult] = await this.db.select({ count: count() }).from(sqliteSchema.employees)
      const [customersResult] = await this.db.select({ count: count() }).from(sqliteSchema.customerBalances)
      const [receiptsResult] = await this.db.select({ count: count() }).from(sqliteSchema.receipts)
      
      // Calculate total receipts amount
      const allReceipts = await this.db.select({
        amountPaid: sqliteSchema.receipts.amountPaid,
        currency: sqliteSchema.receipts.currency
      }).from(sqliteSchema.receipts)

      const totalReceiptsAmount = allReceipts.reduce((total, receipt) => {
        const amount = Number(receipt.amountPaid || 0)
        if (receipt.currency === 'AFN') {
          return total + (amount / 85) // Convert AFN to USD
        }
        return total + amount
      }, 0)
      
      return {
        shareholdersCount: shareholdersResult.count || 0,
        employeesCount: employeesResult.count || 0,
        customerBalancesCount: customersResult.count || 0,
        totalRevenueUSD: 0, // Simple implementation for now
        totalRevenueAFN: 0, // Simple implementation for now
        totalExpenses: 0, // Simple implementation for now
        receiptsCount: receiptsResult.count || 0,
        totalReceiptsAmountUSD: totalReceiptsAmount,
        totalReceiptsAmountAFN: 0, // Simple implementation for now
      }
    } catch (error) {
      console.error('Error getting dashboard stats:', error)
      return {
        shareholdersCount: 0,
        employeesCount: 0,
        customerBalancesCount: 0,
        totalRevenueUSD: 0,
        totalRevenueAFN: 0,
        totalExpenses: 0,
        receiptsCount: 0,
        totalReceiptsAmountUSD: 0,
        totalReceiptsAmountAFN: 0,
      }
    }
  }

  // Receipts methods - Added missing implementation
  async getReceipts(): Promise<any[]> {
    try {
      const result = await this.db.select().from(sqliteSchema.receipts)
      return result.map(row => ({
        ...row,
        createdAt: row.createdAt ? new Date(row.createdAt) : null
      }))
    } catch (error) {
      console.error('Error getting receipts:', error)
      return []
    }
  }

  async createReceipt(data: any): Promise<any> {
    const id = generateId()
    const now = new Date().toISOString()
    const [result] = await this.db.insert(sqliteSchema.receipts)
      .values({ ...data, id, createdAt: now })
      .returning()
    return {
      ...result,
      createdAt: result.createdAt ? new Date(result.createdAt) : null
    }
  }

  async updateReceipt(id: string, data: any): Promise<any> {
    const [result] = await this.db.update(sqliteSchema.receipts)
      .set(data)
      .where(eq(sqliteSchema.receipts.id, id))
      .returning()
    return result ? {
      ...result,
      createdAt: result.createdAt ? new Date(result.createdAt) : null
    } : undefined
  }

  async deleteReceipt(id: string): Promise<void> {
    await this.db.delete(sqliteSchema.receipts)
      .where(eq(sqliteSchema.receipts.id, id))
  }

  // Notes methods - Added missing implementation
  async getNotes(): Promise<any[]> {
    try {
      const result = await this.db.select().from(sqliteSchema.notes)
      return result.map(row => ({
        ...row,
        createdAt: row.createdAt ? new Date(row.createdAt) : null
      }))
    } catch (error) {
      console.error('Error getting notes:', error)
      return []
    }
  }

  async createNote(data: any): Promise<any> {
    const id = generateId()
    const now = new Date().toISOString()
    const [result] = await this.db.insert(sqliteSchema.notes)
      .values({ ...data, id, createdAt: now })
      .returning()
    return {
      ...result,
      createdAt: result.createdAt ? new Date(result.createdAt) : null
    }
  }

  async updateNote(id: string, data: any): Promise<any> {
    const [result] = await this.db.update(sqliteSchema.notes)
      .set(data)
      .where(eq(sqliteSchema.notes.id, id))
      .returning()
    return result ? {
      ...result,
      createdAt: result.createdAt ? new Date(result.createdAt) : null
    } : undefined
  }

  async deleteNote(id: string): Promise<void> {
    await this.db.delete(sqliteSchema.notes)
      .where(eq(sqliteSchema.notes.id, id))
  }

  async getRecentNotes(): Promise<any[]> {
    try {
      const result = await this.db.select().from(sqliteSchema.notes)
        .orderBy(desc(sqliteSchema.notes.createdAt))
        .limit(5)
      return result.map(row => ({
        ...row,
        createdAt: row.createdAt ? new Date(row.createdAt) : null
      }))
    } catch (error) {
      console.error('Error getting recent notes:', error)
      return []
    }
  }

  async getExpiringContracts(): Promise<any[]> {
    try {
      // For SQLite, return recent shop rental revenue as a simple implementation
      const result = await this.db.select().from(sqliteSchema.shopRentalRevenue)
        .limit(10)
      return result.map(row => ({
        ...row,
        createdAt: row.createdAt ? new Date(row.createdAt) : null
      }))
    } catch (error) {
      console.error('Error getting expiring contracts:', error)
      return []
    }
  }

  async getExportData(): Promise<any> {
    // Simple implementation for export data
    return {}
  }

  // Expenses methods
  async getExpenses(): Promise<any[]> {
    try {
      const result = await this.db.select().from(sqliteSchema.expenses)
      return result.map(row => ({
        ...row,
        createdAt: row.createdAt ? new Date(row.createdAt) : null
      }))
    } catch (error) {
      console.error('Error fetching expenses:', error)
      return []
    }
  }

  async getExpense(id: string): Promise<any | undefined> {
    const [expense] = await this.db.select().from(sqliteSchema.expenses)
      .where(eq(sqliteSchema.expenses.id, id))
    return expense ? {
      ...expense,
      createdAt: expense.createdAt ? new Date(expense.createdAt) : null
    } : undefined
  }

  async createExpense(data: any): Promise<any> {
    try {
      const id = generateId()
      const now = new Date().toISOString()
      const [result] = await this.db.insert(sqliteSchema.expenses)
        .values({ 
          ...data, 
          createdAt: now,
          currency: data.currency || 'USD',
          expenseType: data.expenseType || 'general'
        })
        .returning()
      return {
        ...result,
        createdAt: result.createdAt ? new Date(result.createdAt) : null
      }
    } catch (error) {
      console.error('Error creating expense:', error)
      throw error
    }
  }

  async updateExpense(id: string, data: any): Promise<any | undefined> {
    const [result] = await this.db.update(sqliteSchema.expenses)
      .set(data)
      .where(eq(sqliteSchema.expenses.id, id))
      .returning()
    return result ? {
      ...result,
      createdAt: result.createdAt ? new Date(result.createdAt) : null
    } : undefined
  }

  async deleteExpense(id: string): Promise<boolean> {
    const result = await this.db.delete(sqliteSchema.expenses)
      .where(eq(sqliteSchema.expenses.id, id))
    return result.changes > 0
  }

  // Revenue Distribution History methods
  async getRevenueDistributionHistory(): Promise<any[]> {
    try {
      const result = await this.db.select().from(sqliteSchema.revenueDistributionHistory)
        .orderBy(desc(sqliteSchema.revenueDistributionHistory.createdAt))
      return result.map(row => ({
        ...row,
        createdAt: row.createdAt ? new Date(row.createdAt) : null
      }))
    } catch (error) {
      console.error('Error fetching revenue distribution history:', error)
      return []
    }
  }

  async createRevenueDistributionHistory(data: any): Promise<any> {
    try {
      const id = generateId()
      const now = new Date().toISOString()
      const [result] = await this.db.insert(sqliteSchema.revenueDistributionHistory)
        .values({ ...data, createdAt: now })
        .returning()
      return {
        ...result,
        createdAt: result.createdAt ? new Date(result.createdAt) : null
      }
    } catch (error) {
      console.error('Error creating revenue distribution history:', error)
      throw error
    }
  }

  async saveDistributionAndClearData(distributionData: any[], distributionTitle: string): Promise<boolean> {
    try {
      const distributionDate = new Date().toISOString().split('T')[0]
      
      // Save each shareholder's distribution to history
      for (const distribution of distributionData) {
        await this.createRevenueDistributionHistory({
          distributionDate,
          distributionTitle,
          shareholderName: distribution.shareholderName,
          sharePercentage: distribution.sharePercentage.toString(),
          totalRevenueUSD: distribution.totalRevenueUSD.toString(),
          totalRevenueAFN: distribution.totalRevenueAFN.toString(),
          receiptRevenueUSD: distribution.receiptRevenueUSD.toString(),
          receiptRevenueAFN: distribution.receiptRevenueAFN.toString(),
          miscellaneousRevenueUSD: distribution.miscellaneousRevenueUSD.toString(),
          miscellaneousRevenueAFN: distribution.miscellaneousRevenueAFN.toString(),
          generalExpensesUSD: distribution.generalExpensesUSD.toString(),
          generalExpensesAFN: distribution.generalExpensesAFN.toString(),
          individualExpensesUSD: distribution.individualExpensesUSD.toString(),
          individualExpensesAFN: distribution.individualExpensesAFN.toString(),
          finalAmountUSD: distribution.finalAmountUSD.toString(),
          finalAmountAFN: distribution.finalAmountAFN.toString(),
        })
      }

      // Clear receipts, expenses and miscellaneous revenues for next distribution
      await this.db.delete(sqliteSchema.receipts)
      await this.db.delete(sqliteSchema.expenses)  
      await this.db.delete(sqliteSchema.miscellaneousRevenue)

      return true
    } catch (error) {
      console.error('Error saving distribution and clearing data:', error)
      return false
    }
  }

  async deleteRevenueDistributionHistory(id: string): Promise<boolean> {
    const result = await this.db.delete(sqliteSchema.revenueDistributionHistory)
      .where(eq(sqliteSchema.revenueDistributionHistory.id, id))
    return result.changes > 0
  }

  // Archive data transfer methods
  async archiveAllData(archivePeriod: string): Promise<{
    receiptCount: number;
    expenseCount: number;
    miscRevenueCount: number;
    electricityCount: number;
    cleaningCount: number;
  }> {
    try {
      // Archive receipts
      const currentReceipts = await this.db.select().from(sqliteSchema.receipts)
      const receiptsArchived = currentReceipts.length
      for (const receipt of currentReceipts) {
        await this.db.insert(sqliteSchema.archivedReceipts).values({
          originalId: receipt.id,
          archivePeriod,
          receiptNumber: receipt.receiptNumber,
          date: receipt.date,
          tenantName: receipt.tenantName,
          shopNumber: receipt.shopNumber,
          paymentType: receipt.paymentType,
          amountPaid: receipt.amountPaid || 0,
          currency: receipt.currency,
          description: receipt.description,
          customerBalanceId: receipt.customerBalanceId,
          originalCreatedAt: receipt.createdAt || new Date().toISOString(),
        })
      }

      // Archive expenses
      const currentExpenses = await this.db.select().from(sqliteSchema.expenses)
      const expensesArchived = currentExpenses.length
      for (const expense of currentExpenses) {
        await this.db.insert(sqliteSchema.archivedExpenses).values({
          originalId: expense.id,
          archivePeriod,
          date: expense.date,
          description: expense.description,
          amount: convertToNumber(expense.amount) || 0,
          currency: expense.currency,
          expenseType: expense.expenseType,
          shareholderId: expense.shareholderId,
          originalCreatedAt: expense.createdAt || new Date().toISOString(),
        })
      }

      // Archive miscellaneous revenue
      const currentMiscRevenue = await this.db.select().from(sqliteSchema.miscellaneousRevenue)
      const miscRevenueArchived = currentMiscRevenue.length
      for (const revenue of currentMiscRevenue) {
        await this.db.insert(sqliteSchema.archivedMiscellaneousRevenue).values({
          originalId: revenue.id,
          archivePeriod,
          date: revenue.date,
          tenantName: revenue.tenantName,
          shopNumber: revenue.shopNumber,
          currency: revenue.currency || 'USD',
          monthlyRentDollar: convertToString(revenue.monthlyRentDollar),
          monthlyRentAfghani: convertToString(revenue.monthlyRentAfghani),
          payableDollar: convertToString(revenue.payableDollar),
          payableAfghani: convertToString(revenue.payableAfghani),
          contractDue: revenue.contractDue,
          details: revenue.details,
          monthlyPaymentDueDollar: revenue.monthlyPaymentDueDollar,
          monthlyPaymentDueAfghani: revenue.monthlyPaymentDueAfghani,
          startDate: revenue.startDate,
          endDate: revenue.endDate,
          remaining: convertToString(revenue.remaining),
          originalCreatedAt: revenue.createdAt || new Date().toISOString(),
        })
      }

      // Archive electricity expenses
      const electricityArchiveResult = await this.archiveElectricityExpenses(archivePeriod)
      const electricityArchived = electricityArchiveResult.archivedCount

      // Archive cleaning services
      const currentCleaningServices = await this.db.select().from(sqliteSchema.cleaningServices)
      const cleaningArchived = currentCleaningServices.length
      for (const cleaningService of currentCleaningServices) {
        await this.db.insert(sqliteSchema.archivedCleaningServices).values({
          originalId: cleaningService.id,
          archivePeriod,
          tenantName: cleaningService.tenantName,
          shopNumber: cleaningService.shopNumber,
          serviceMonths: cleaningService.serviceMonths,
          currency: 'AFN', // Default since SQLite cleaning services don't have currency
          totalAmountAfghani: cleaningService.totalAmountAfghani || 0,
          totalAmountDollar: 0,
          details: cleaningService.details,
          remainingAfghani: cleaningService.remainingAfghani || 0,
          remainingDollar: 0,
          originalCreatedAt: cleaningService.createdAt || new Date().toISOString(),
        })
      }

      return {
        receiptCount: receiptsArchived,
        expenseCount: expensesArchived,
        miscRevenueCount: miscRevenueArchived,
        electricityCount: electricityArchived,
        cleaningCount: cleaningArchived,
      }
    } catch (error) {
      console.error('Error archiving data:', error)
      throw error
    }
  }

  async archiveElectricityExpenses(periodName: string): Promise<{
    archivedCount: number;
    updatedCount: number;
  }> {
    try {
      const currentExpenses = await this.getElectricityExpenses()

      if (currentExpenses.length === 0) {
        return { archivedCount: 0, updatedCount: 0 }
      }

      let archivedCount = 0
      let updatedCount = 0

      // Archive current data
      for (const expense of currentExpenses) {
        try {
          await this.db.insert(sqliteSchema.archivedElectricityExpenses).values({
            originalId: expense.id,
            archivePeriod: periodName,
            tenantName: expense.tenantName || '',
            shopNumber: expense.shopNumber || '',
            previousReading: expense.previousReading?.toString() || '0',
            currentReading: expense.currentReading?.toString() || '0',
            consumedKilowatts: expense.consumedKilowatts?.toString() || '0',
            currency: 'AFN', // Default since SQLite electricity expenses don't have currency
            pricePerKilowattAfghani: expense.pricePerKilowattAfghani?.toString() || '0',
            pricePerKilowattDollar: expense.pricePerKilowattDollar?.toString() || '0',
            totalAmountAfghani: expense.totalAmountAfghani?.toString() || '0',
            totalAmountDollar: expense.totalAmountDollar?.toString() || '0',
            details: expense.details || '',
            remainingAfghani: expense.remainingAfghani?.toString() || '0',
            remainingDollar: expense.remainingDollar?.toString() || '0',
            originalCreatedAt: typeof expense.createdAt === 'string' ? expense.createdAt : (expense.createdAt ? expense.createdAt.toISOString() : new Date().toISOString()),
          })
          archivedCount++

          // Update current reading to previous reading and reset other fields
          await this.db.update(sqliteSchema.electricityExpenses).set({
            previousReading: convertToNumber(expense.currentReading) || 0,
            currentReading: 0,
            consumedKilowatts: 0,
            totalAmountAfghani: 0,
            details: '',
            remainingAfghani: 0,
          }).where(eq(sqliteSchema.electricityExpenses.id, expense.id))
          updatedCount++
        } catch (itemError) {
          console.error(`Error archiving expense ${expense.id}:`, itemError)
        }
      }

      return { archivedCount, updatedCount }
    } catch (error) {
      console.error('Error in archiveElectricityExpenses:', error)
      throw error
    }
  }

  async getArchivedData(archivePeriod?: string): Promise<{
    receipts: any[];
    expenses: any[];
    miscellaneousRevenue: any[];
    electricityExpenses: any[];
    cleaningServices: any[];
  }> {
    try {
      const where = archivePeriod 
        ? eq(sqliteSchema.archivedReceipts.archivePeriod, archivePeriod)
        : undefined

      const [receipts, expenses, miscellaneousRevenue, electricityExpenses, cleaningServices] = await Promise.all([
        this.db.select().from(sqliteSchema.archivedReceipts).where(where),
        this.db.select().from(sqliteSchema.archivedExpenses).where(archivePeriod ? eq(sqliteSchema.archivedExpenses.archivePeriod, archivePeriod) : undefined),
        this.db.select().from(sqliteSchema.archivedMiscellaneousRevenue).where(archivePeriod ? eq(sqliteSchema.archivedMiscellaneousRevenue.archivePeriod, archivePeriod) : undefined),
        this.db.select().from(sqliteSchema.archivedElectricityExpenses).where(archivePeriod ? eq(sqliteSchema.archivedElectricityExpenses.archivePeriod, archivePeriod) : undefined),
        this.db.select().from(sqliteSchema.archivedCleaningServices).where(archivePeriod ? eq(sqliteSchema.archivedCleaningServices.archivePeriod, archivePeriod) : undefined),
      ])

      return {
        receipts,
        expenses,
        miscellaneousRevenue,
        electricityExpenses,
        cleaningServices,
      }
    } catch (error) {
      console.error('Error getting archived data:', error)
      throw error
    }
  }

  async getArchivedElectricityExpenses(): Promise<any[]> {
    const result = await this.db.select().from(sqliteSchema.archivedElectricityExpenses).orderBy(desc(sqliteSchema.archivedElectricityExpenses.archivedAt))
    return result
  }

  async clearMainTablesAfterArchive(): Promise<boolean> {
    try {
      // For electricity expenses, preserve current readings as previous readings for next period
      const currentElectricityExpenses = await this.db.select().from(sqliteSchema.electricityExpenses)

      // Clear all main tables first
      await this.db.delete(sqliteSchema.receipts)
      await this.db.delete(sqliteSchema.expenses)
      await this.db.delete(sqliteSchema.miscellaneousRevenue)
      await this.db.delete(sqliteSchema.cleaningServices)
      await this.db.delete(sqliteSchema.electricityExpenses)

      // Restore electricity expenses with current readings as previous readings
      for (const expense of currentElectricityExpenses) {
        const id = generateId()
        const now = new Date().toISOString()
        await this.db.insert(sqliteSchema.electricityExpenses).values({
          id,
          tenantName: expense.tenantName,
          shopNumber: expense.shopNumber,
          previousReading: expense.currentReading,
          currentReading: 0,
          consumedKilowatts: 0,
          currency: expense.currency,
          pricePerKilowattAfghani: 0,
          pricePerKilowattDollar: 0,
          totalAmountAfghani: 0,
          totalAmountDollar: 0,
          details: '',
          remainingAfghani: 0,
          remainingDollar: 0,
          createdAt: now,
        })
      }

      return true
    } catch (error) {
      console.error('Error clearing main tables after archive:', error)
      return false
    }
  }

  // Additional missing methods for customer accounts
  async getShopRentalsByCustomer(customerBalanceId: string): Promise<any[]> {
    try {
      const rentals = await this.db.select().from(sqliteSchema.shopRentalRevenue)
        .where(eq(sqliteSchema.shopRentalRevenue.tenantName, customerBalanceId))
      return rentals.map(rental => ({
        ...rental,
        createdAt: rental.createdAt ? new Date(rental.createdAt) : null
      }))
    } catch (error) {
      console.error('Error getting shop rentals by customer:', error)
      return []
    }
  }

  async getReceiptsByCustomer(customerBalanceId: string): Promise<any[]> {
    try {
      const receipts = await this.db.select().from(sqliteSchema.receipts)
        .where(eq(sqliteSchema.receipts.customerBalanceId, customerBalanceId))
      return receipts.map(receipt => ({
        ...receipt,
        createdAt: receipt.createdAt ? new Date(receipt.createdAt) : null
      }))
    } catch (error) {
      console.error('Error getting receipts by customer:', error)
      return []
    }
  }

  async archiveMiscellaneousRevenues(periodName: string): Promise<{
    archivedCount: number;
  }> {
    try {
      const currentRevenues = await this.getMiscellaneousRevenues()

      if (currentRevenues.length === 0) {
        return { archivedCount: 0 }
      }

      let archivedCount = 0

      // Archive current miscellaneous revenues
      for (const revenue of currentRevenues) {
        try {
          const id = generateId()
          await this.db.insert(sqliteSchema.archivedMiscellaneousRevenue).values({
            id,
            originalId: revenue.id,
            archivePeriod: periodName,
            date: revenue.date,
            tenantName: revenue.tenantName || '',
            shopNumber: revenue.shopNumber || '',
            currency: revenue.currency || 'AFN',
            monthlyRentDollar: revenue.monthlyRentDollar?.toString() || '0',
            monthlyRentAfghani: revenue.monthlyRentAfghani?.toString() || '0',
            payableDollar: revenue.payableDollar?.toString() || '0',
            payableAfghani: revenue.payableAfghani?.toString() || '0',
            contractDue: revenue.contractDue || '',
            details: revenue.details || '',
            monthlyPaymentDueDollar: revenue.monthlyPaymentDueDollar?.toString() || '0',
            monthlyPaymentDueAfghani: revenue.monthlyPaymentDueAfghani?.toString() || '0',
            startDate: revenue.startDate || '',
            endDate: revenue.endDate || '',
            remaining: revenue.remaining || '',
            originalCreatedAt: revenue.createdAt || new Date().toISOString(),
          })
          archivedCount++
        } catch (itemError) {
          console.error(`Error archiving miscellaneous revenue ${revenue.id}:`, itemError)
        }
      }

      // Clear all miscellaneous revenues after archiving
      await this.db.delete(sqliteSchema.miscellaneousRevenue)

      return { archivedCount }
    } catch (error) {
      console.error('Error in archiveMiscellaneousRevenues:', error)
      throw error
    }
  }

  async archiveExpenses(periodName: string): Promise<{
    archivedCount: number;
  }> {
    try {
      const currentExpenses = await this.getExpenses()

      if (currentExpenses.length === 0) {
        return { archivedCount: 0 }
      }

      let archivedCount = 0

      // Archive current expenses
      for (const expense of currentExpenses) {
        try {
          const id = generateId()
          await this.db.insert(sqliteSchema.archivedExpenses).values({
            id,
            originalId: expense.id,
            archivePeriod: periodName,
            date: expense.date,
            description: expense.description || '',
            amount: expense.amount?.toString() || '0',
            currency: expense.currency || 'AFN',
            expenseType: expense.expenseType || '',
            shareholderId: expense.shareholderId || '',
            originalCreatedAt: expense.createdAt || new Date().toISOString(),
          })
          archivedCount++
        } catch (itemError) {
          console.error(`Error archiving expense ${expense.id}:`, itemError)
        }
      }

      // Clear all expenses after archiving
      await this.db.delete(sqliteSchema.expenses)

      return { archivedCount }
    } catch (error) {
      console.error('Error in archiveExpenses:', error)
      throw error
    }
  }

  async archiveCleaningServices(periodName: string): Promise<{
    archivedCount: number;
  }> {
    try {
      const currentServices = await this.getCleaningServices()

      if (currentServices.length === 0) {
        return { archivedCount: 0 }
      }

      let archivedCount = 0

      // Archive current cleaning services
      for (const service of currentServices) {
        try {
          const id = generateId()
          await this.db.insert(sqliteSchema.archivedCleaningServices).values({
            id,
            originalId: service.id,
            archivePeriod: periodName,
            tenantName: service.tenantName || '',
            shopNumber: service.shopNumber || '',
            serviceMonths: service.serviceMonths || '',
            currency: service.currency || 'AFN',
            totalAmountAfghani: service.totalAmountAfghani?.toString() || '0',
            totalAmountDollar: null,
            details: service.details || '',
            remainingAfghani: service.remainingAfghani?.toString() || '0',
            remainingDollar: null,
            originalCreatedAt: service.createdAt || new Date().toISOString(),
          })
          archivedCount++
        } catch (itemError) {
          console.error(`Error archiving cleaning service ${service.id}:`, itemError)
        }
      }

      // Clear all cleaning services after archiving
      await this.db.delete(sqliteSchema.cleaningServices)

      return { archivedCount }
    } catch (error) {
      console.error('Error in archiveCleaningServices:', error)
      throw error
    }
  }

  async getArchivedMiscellaneousRevenues(): Promise<any[]> {
    try {
      const result = await this.db.select().from(sqliteSchema.archivedMiscellaneousRevenue)
        .orderBy(desc(sqliteSchema.archivedMiscellaneousRevenue.archivedAt))
      return result
    } catch (error) {
      console.error('Error getting archived miscellaneous revenues:', error)
      return []
    }
  }

  async getArchivedExpenses(): Promise<any[]> {
    try {
      const result = await this.db.select().from(sqliteSchema.archivedExpenses)
        .orderBy(desc(sqliteSchema.archivedExpenses.archivedAt))
      return result
    } catch (error) {
      console.error('Error getting archived expenses:', error)
      return []
    }
  }

  async getArchivedCleaningServices(): Promise<any[]> {
    try {
      const result = await this.db.select().from(sqliteSchema.archivedCleaningServices)
        .orderBy(desc(sqliteSchema.archivedCleaningServices.archivedAt))
      return result
    } catch (error) {
      console.error('Error getting archived cleaning services:', error)
      return []
    }
  }
}