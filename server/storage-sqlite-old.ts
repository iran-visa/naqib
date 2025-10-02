import { eq } from 'drizzle-orm'
import { getSQLiteDB } from './db-sqlite'
import * as sqliteSchema from '../shared/sqlite-schema'
import type {
  SelectShareholder, InsertShareholder,
  SelectEmployee, InsertEmployee,
  SelectCustomerBalance, InsertCustomerBalance,
  SelectCleaningService, InsertCleaningService,
  SelectElectricityExpense, InsertElectricityExpense,
  SelectShopRentalRevenue, InsertShopRentalRevenue,
  SelectFinancialTransaction, InsertFinancialTransaction,
  SelectMonthlyReport, InsertMonthlyReport
} from '../shared/sqlite-schema'
import type { IStorage } from './storage'

// SQLite Storage Implementation - تطبيق كامل لواجهة IStorage
export class SQLiteStorage implements IStorage {
  private db = getSQLiteDB()

  // Shareholders
  async getShareholders(): Promise<SelectShareholder[]> {
    return this.db.select().from(sqliteSchema.shareholders)
  }
  
  async getShareholder(id: string): Promise<SelectShareholder | undefined> {
    const [shareholder] = await this.db.select().from(sqliteSchema.shareholders)
      .where(eq(sqliteSchema.shareholders.id, parseInt(id)))
    return shareholder
  }

  async createShareholder(data: InsertShareholder): Promise<SelectShareholder> {
    const [result] = await this.db.insert(sqliteSchema.shareholders).values(data).returning()
    return result
  }

  async updateShareholder(id: number, data: Partial<InsertShareholder>): Promise<SelectShareholder> {
    const [result] = await this.db.update(sqliteSchema.shareholders)
      .set(data)
      .where(eq(sqliteSchema.shareholders.id, id))
      .returning()
    return result
  }

  async deleteShareholder(id: number): Promise<void> {
    await this.db.delete(sqliteSchema.shareholders).where(eq(sqliteSchema.shareholders.id, id))
  }

  // Employees  
  async getAllEmployees(): Promise<SelectEmployee[]> {
    return this.db.select().from(sqliteSchema.employees)
  }

  async createEmployee(data: InsertEmployee): Promise<SelectEmployee> {
    const [result] = await this.db.insert(sqliteSchema.employees).values(data).returning()
    return result
  }

  async updateEmployee(id: number, data: Partial<InsertEmployee>): Promise<SelectEmployee> {
    const [result] = await this.db.update(sqliteSchema.employees)
      .set(data)
      .where(eq(sqliteSchema.employees.id, id))
      .returning()
    return result
  }

  async deleteEmployee(id: number): Promise<void> {
    await this.db.delete(sqliteSchema.employees).where(eq(sqliteSchema.employees.id, id))
  }

  // Customer Balances
  async getAllCustomerBalances(): Promise<SelectCustomerBalance[]> {
    return this.db.select().from(sqliteSchema.customerBalances)
  }

  async createCustomerBalance(data: InsertCustomerBalance): Promise<SelectCustomerBalance> {
    const [result] = await this.db.insert(sqliteSchema.customerBalances).values(data).returning()
    return result
  }

  async updateCustomerBalance(id: number, data: Partial<InsertCustomerBalance>): Promise<SelectCustomerBalance> {
    const [result] = await this.db.update(sqliteSchema.customerBalances)
      .set(data)
      .where(eq(sqliteSchema.customerBalances.id, id))
      .returning()
    return result
  }

  async deleteCustomerBalance(id: number): Promise<void> {
    await this.db.delete(sqliteSchema.customerBalances).where(eq(sqliteSchema.customerBalances.id, id))
  }

  // Cleaning Services
  async getAllCleaningServices(): Promise<SelectCleaningService[]> {
    return this.db.select().from(sqliteSchema.cleaningServices)
  }

  async createCleaningService(data: InsertCleaningService): Promise<SelectCleaningService> {
    const [result] = await this.db.insert(sqliteSchema.cleaningServices).values(data).returning()
    return result
  }

  async updateCleaningService(id: number, data: Partial<InsertCleaningService>): Promise<SelectCleaningService> {
    const [result] = await this.db.update(sqliteSchema.cleaningServices)
      .set(data)
      .where(eq(sqliteSchema.cleaningServices.id, id))
      .returning()
    return result
  }

  async deleteCleaningService(id: number): Promise<void> {
    await this.db.delete(sqliteSchema.cleaningServices).where(eq(sqliteSchema.cleaningServices.id, id))
  }

  // Electricity Expenses
  async getAllElectricityExpenses(): Promise<SelectElectricityExpense[]> {
    return this.db.select().from(sqliteSchema.electricityExpenses)
  }

  async createElectricityExpense(data: InsertElectricityExpense): Promise<SelectElectricityExpense> {
    const [result] = await this.db.insert(sqliteSchema.electricityExpenses).values(data).returning()
    return result
  }

  async updateElectricityExpense(id: number, data: Partial<InsertElectricityExpense>): Promise<SelectElectricityExpense> {
    const [result] = await this.db.update(sqliteSchema.electricityExpenses)
      .set(data)
      .where(eq(sqliteSchema.electricityExpenses.id, id))
      .returning()
    return result
  }

  async deleteElectricityExpense(id: number): Promise<void> {
    await this.db.delete(sqliteSchema.electricityExpenses).where(eq(sqliteSchema.electricityExpenses.id, id))
  }

  // Shop Rental Revenue
  async getAllShopRentalRevenue(): Promise<SelectShopRentalRevenue[]> {
    return this.db.select().from(sqliteSchema.shopRentalRevenue)
  }

  async createShopRentalRevenue(data: InsertShopRentalRevenue): Promise<SelectShopRentalRevenue> {
    const [result] = await this.db.insert(sqliteSchema.shopRentalRevenue).values(data).returning()
    return result
  }

  async updateShopRentalRevenue(id: number, data: Partial<InsertShopRentalRevenue>): Promise<SelectShopRentalRevenue> {
    const [result] = await this.db.update(sqliteSchema.shopRentalRevenue)
      .set(data)
      .where(eq(sqliteSchema.shopRentalRevenue.id, id))
      .returning()
    return result
  }

  async deleteShopRentalRevenue(id: number): Promise<void> {
    await this.db.delete(sqliteSchema.shopRentalRevenue).where(eq(sqliteSchema.shopRentalRevenue.id, id))
  }

  // Financial Transactions
  async getAllFinancialTransactions(): Promise<SelectFinancialTransaction[]> {
    return this.db.select().from(sqliteSchema.financialTransactions)
  }

  async createFinancialTransaction(data: InsertFinancialTransaction): Promise<SelectFinancialTransaction> {
    const [result] = await this.db.insert(sqliteSchema.financialTransactions).values(data).returning()
    return result
  }

  async updateFinancialTransaction(id: number, data: Partial<InsertFinancialTransaction>): Promise<SelectFinancialTransaction> {
    const [result] = await this.db.update(sqliteSchema.financialTransactions)
      .set(data)
      .where(eq(sqliteSchema.financialTransactions.id, id))
      .returning()
    return result
  }

  async deleteFinancialTransaction(id: number): Promise<void> {
    await this.db.delete(sqliteSchema.financialTransactions).where(eq(sqliteSchema.financialTransactions.id, id))
  }

  // Monthly Reports
  async getAllMonthlyReports(): Promise<SelectMonthlyReport[]> {
    return this.db.select().from(sqliteSchema.monthlyReports)
  }

  async createMonthlyReport(data: InsertMonthlyReport): Promise<SelectMonthlyReport> {
    const [result] = await this.db.insert(sqliteSchema.monthlyReports).values(data).returning()
    return result
  }

  async updateMonthlyReport(id: number, data: Partial<InsertMonthlyReport>): Promise<SelectMonthlyReport> {
    const [result] = await this.db.update(sqliteSchema.monthlyReports)
      .set(data)
      .where(eq(sqliteSchema.monthlyReports.id, id))
      .returning()
    return result
  }

  async deleteMonthlyReport(id: number): Promise<void> {
    await this.db.delete(sqliteSchema.monthlyReports).where(eq(sqliteSchema.monthlyReports.id, id))
  }
}