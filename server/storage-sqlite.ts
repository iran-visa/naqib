import { eq, count, sum, sql } from 'drizzle-orm'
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
  MiscellaneousRevenue, InsertMiscellaneousRevenue, Expenses
} from '../shared/schema'
import crypto from 'crypto'

// Helper function to generate UUID for SQLite
function generateId(): string {
  return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, function(c) {
    const r = Math.random() * 16 | 0
    const v = c == 'x' ? r : (r & 0x3 | 0x8)
    return v.toString(16)
  })
}

// SQLite Storage Implementation - تطبيق كامل لواجهة IStorage  
export class SQLiteStorage implements IStorage {
  private db = getSQLiteDB()

  // Shareholders
  async getShareholders(): Promise<Shareholder[]> {
    const result = await this.db.select().from(sqliteSchema.shareholders)
    return result.map(row => ({
      ...row,
      createdAt: row.createdAt ? new Date(row.createdAt) : null
    }))
  }

  async getShareholder(id: string): Promise<Shareholder | undefined> {
    const [shareholder] = await this.db.select().from(sqliteSchema.shareholders)
      .where(eq(sqliteSchema.shareholders.id, id))
    return shareholder ? {
      ...shareholder,
      createdAt: shareholder.createdAt ? new Date(shareholder.createdAt) : null
    } : undefined
  }

  async createShareholder(data: InsertShareholder): Promise<Shareholder> {
    const id = generateId()
    const now = new Date().toISOString()
    const [result] = await this.db.insert(sqliteSchema.shareholders)
      .values({ ...data, id, createdAt: now })
      .returning()
    return {
      ...result,
      createdAt: result.createdAt ? new Date(result.createdAt) : null
    }
  }

  async updateShareholder(id: string, data: any): Promise<Shareholder | undefined> {
    const [result] = await this.db.update(sqliteSchema.shareholders)
      .set(data)
      .where(eq(sqliteSchema.shareholders.id, id))
      .returning()
    return result ? {
      ...result,
      createdAt: result.createdAt ? new Date(result.createdAt) : null
    } : undefined
  }

  async deleteShareholder(id: string): Promise<boolean> {
    const result = await this.db.delete(sqliteSchema.shareholders)
      .where(eq(sqliteSchema.shareholders.id, id))
    return result.changes > 0
  }

  // Customer Balances
  async getCustomerBalances(): Promise<CustomerBalance[]> {
    const result = await this.db.select().from(sqliteSchema.customerBalances)
    return result.map(row => ({
      ...row,
      createdAt: row.createdAt ? new Date(row.createdAt) : null
    }))
  }

  async getCustomerBalance(id: string): Promise<CustomerBalance | undefined> {
    const [balance] = await this.db.select().from(sqliteSchema.customerBalances)
      .where(eq(sqliteSchema.customerBalances.id, id))
    return balance ? {
      ...balance,
      createdAt: balance.createdAt ? new Date(balance.createdAt) : null
    } : undefined
  }

  async createCustomerBalance(data: InsertCustomerBalance): Promise<CustomerBalance> {
    const id = generateId()
    const now = new Date().toISOString()
    const [result] = await this.db.insert(sqliteSchema.customerBalances)
      .values({ ...data, id, createdAt: now })
      .returning()
    return {
      ...result,
      createdAt: result.createdAt ? new Date(result.createdAt) : null
    }
  }

  async updateCustomerBalance(id: string, data: any): Promise<CustomerBalance | undefined> {
    const [result] = await this.db.update(sqliteSchema.customerBalances)
      .set(data)
      .where(eq(sqliteSchema.customerBalances.id, id))
      .returning()
    return result ? {
      ...result,
      createdAt: result.createdAt ? new Date(result.createdAt) : null
    } : undefined
  }

  async deleteCustomerBalance(id: string): Promise<boolean> {
    const result = await this.db.delete(sqliteSchema.customerBalances)
      .where(eq(sqliteSchema.customerBalances.id, id))
    return result.changes > 0
  }

  // Employees
  async getEmployees(): Promise<any[]> {
    const result = await this.db.select().from(sqliteSchema.employees)
    return result.map(row => ({
      ...row,
      createdAt: row.createdAt ? new Date(row.createdAt) : null
    }))
  }

  async getEmployee(id: string): Promise<any | undefined> {
    const [employee] = await this.db.select().from(sqliteSchema.employees)
      .where(eq(sqliteSchema.employees.id, id))
    return employee ? {
      ...employee,
      createdAt: employee.createdAt ? new Date(employee.createdAt) : null
    } : undefined
  }

  async createEmployee(data: any): Promise<any> {
    const id = generateId()
    const now = new Date().toISOString()
    const [result] = await this.db.insert(sqliteSchema.employees)
      .values({ ...data, id, createdAt: now })
      .returning()
    return {
      ...result,
      createdAt: result.createdAt ? new Date(result.createdAt) : null
    }
  }

  async updateEmployee(id: string, data: any): Promise<any | undefined> {
    const [result] = await this.db.update(sqliteSchema.employees)
      .set(data)
      .where(eq(sqliteSchema.employees.id, id))
      .returning()
    return result ? {
      ...result,
      createdAt: result.createdAt ? new Date(result.createdAt) : null
    } : undefined
  }

  async deleteEmployee(id: string): Promise<boolean> {
    const result = await this.db.delete(sqliteSchema.employees)
      .where(eq(sqliteSchema.employees.id, id))
    return result.changes > 0
  }

  // Cleaning Services
  async getCleaningServices(): Promise<any[]> {
    const result = await this.db.select().from(sqliteSchema.cleaningServices)
    return result.map(row => ({
      ...row,
      createdAt: row.createdAt ? new Date(row.createdAt) : null
    }))
  }

  async getCleaningService(id: string): Promise<any | undefined> {
    const [service] = await this.db.select().from(sqliteSchema.cleaningServices)
      .where(eq(sqliteSchema.cleaningServices.id, id))
    return service ? {
      ...service,
      createdAt: service.createdAt ? new Date(service.createdAt) : null
    } : undefined
  }

  async createCleaningService(data: any): Promise<any> {
    const id = generateId()
    const now = new Date().toISOString()
    const [result] = await this.db.insert(sqliteSchema.cleaningServices)
      .values({ ...data, id, createdAt: now })
      .returning()
    return {
      ...result,
      createdAt: result.createdAt ? new Date(result.createdAt) : null
    }
  }

  async updateCleaningService(id: string, data: any): Promise<any | undefined> {
    const [result] = await this.db.update(sqliteSchema.cleaningServices)
      .set(data)
      .where(eq(sqliteSchema.cleaningServices.id, id))
      .returning()
    return result ? {
      ...result,
      createdAt: result.createdAt ? new Date(result.createdAt) : null
    } : undefined
  }

  async deleteCleaningService(id: string): Promise<boolean> {
    const result = await this.db.delete(sqliteSchema.cleaningServices)
      .where(eq(sqliteSchema.cleaningServices.id, id))
    return result.changes > 0
  }

  // Electricity Expenses
  async getElectricityExpenses(): Promise<any[]> {
    const result = await this.db.select().from(sqliteSchema.electricityExpenses)
    return result.map(row => ({
      ...row,
      createdAt: row.createdAt ? new Date(row.createdAt) : null
    }))
  }

  async getElectricityExpense(id: string): Promise<any | undefined> {
    const [expense] = await this.db.select().from(sqliteSchema.electricityExpenses)
      .where(eq(sqliteSchema.electricityExpenses.id, id))
    return expense ? {
      ...expense,
      createdAt: expense.createdAt ? new Date(expense.createdAt) : null
    } : undefined
  }

  async createElectricityExpense(data: any): Promise<any> {
    const id = generateId()
    const now = new Date().toISOString()
    const [result] = await this.db.insert(sqliteSchema.electricityExpenses)
      .values({ ...data, id, createdAt: now })
      .returning()
    return {
      ...result,
      createdAt: result.createdAt ? new Date(result.createdAt) : null
    }
  }

  async updateElectricityExpense(id: string, data: any): Promise<any | undefined> {
    const [result] = await this.db.update(sqliteSchema.electricityExpenses)
      .set(data)
      .where(eq(sqliteSchema.electricityExpenses.id, id))
      .returning()
    return result ? {
      ...result,
      createdAt: result.createdAt ? new Date(result.createdAt) : null
    } : undefined
  }

  async deleteElectricityExpense(id: string): Promise<boolean> {
    const result = await this.db.delete(sqliteSchema.electricityExpenses)
      .where(eq(sqliteSchema.electricityExpenses.id, id))
    return result.changes > 0
  }

  // Shop Rental Revenues
  async getShopRentalRevenues(): Promise<any[]> {
    const result = await this.db.select().from(sqliteSchema.shopRentalRevenue)
    return result.map(row => ({ ...row, id: row.id.toString() }))
  }

  async getShopRentalRevenue(id: string): Promise<any | undefined> {
    const [revenue] = await this.db.select().from(sqliteSchema.shopRentalRevenue)
      .where(eq(sqliteSchema.shopRentalRevenue.id, parseInt(id)))
    return revenue ? { ...revenue, id: revenue.id.toString() } : undefined
  }

  async createShopRentalRevenue(data: any): Promise<any> {
    const [result] = await this.db.insert(sqliteSchema.shopRentalRevenue).values(data).returning()
    return { ...result, id: result.id.toString() }
  }

  async updateShopRentalRevenue(id: string, data: any): Promise<any | undefined> {
    const [result] = await this.db.update(sqliteSchema.shopRentalRevenue)
      .set(data)
      .where(eq(sqliteSchema.shopRentalRevenue.id, parseInt(id)))
      .returning()
    return result ? { ...result, id: result.id.toString() } : undefined
  }

  async deleteShopRentalRevenue(id: string): Promise<boolean> {
    const result = await this.db.delete(sqliteSchema.shopRentalRevenue)
      .where(eq(sqliteSchema.shopRentalRevenue.id, parseInt(id)))
    return result.changes > 0
  }

  // Miscellaneous Revenues
  async getMiscellaneousRevenues(): Promise<any[]> {
    const result = await this.db.select().from(sqliteSchema.miscellaneousRevenue)
    return result.map(row => ({
      ...row,
      createdAt: row.createdAt ? new Date(row.createdAt) : null
    }))
  }

  async getMiscellaneousRevenue(id: string): Promise<any | undefined> {
    const [revenue] = await this.db.select().from(sqliteSchema.miscellaneousRevenue)
      .where(eq(sqliteSchema.miscellaneousRevenue.id, id))
    return revenue ? {
      ...revenue,
      createdAt: revenue.createdAt ? new Date(revenue.createdAt) : null
    } : undefined
  }

  async createMiscellaneousRevenue(data: any): Promise<any> {
    const id = generateId()
    const now = new Date().toISOString()
    const [result] = await this.db.insert(sqliteSchema.miscellaneousRevenue)
      .values({ ...data, id, createdAt: now })
      .returning()
    return {
      ...result,
      createdAt: result.createdAt ? new Date(result.createdAt) : null
    }
  }

  async updateMiscellaneousRevenue(id: string, data: any): Promise<any | undefined> {
    const [result] = await this.db.update(sqliteSchema.miscellaneousRevenue)
      .set(data)
      .where(eq(sqliteSchema.miscellaneousRevenue.id, id))
      .returning()
    return result ? {
      ...result,
      createdAt: result.createdAt ? new Date(result.createdAt) : null
    } : undefined
  }

  async deleteMiscellaneousRevenue(id: string): Promise<boolean> {
    const result = await this.db.delete(sqliteSchema.miscellaneousRevenue)
      .where(eq(sqliteSchema.miscellaneousRevenue.id, id))
    return result.changes > 0
  }

  // Notes methods with proper database instance
  async getNotes(): Promise<any[]> {
    try {
      return this.db.select().from(sqliteSchema.notes).orderBy(sqliteSchema.notes.createdAt).all() || [];
    } catch (error) {
      console.error('Error fetching notes:', error);
      return [];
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
        .orderBy(sqliteSchema.notes.createdAt)
        .limit(5)
      return result || [];
    } catch (error) {
      console.error('Error fetching recent notes:', error);
      return [];
    }
  }


  // Receipts methods with proper implementation
  async getReceipts(): Promise<any[]> {
    try {
      const result = await this.db.select().from(sqliteSchema.receipts)
      return result.map(row => ({
        ...row,
        createdAt: row.createdAt ? new Date(row.createdAt) : null
      }))
    } catch (error) {
      console.error('Error fetching receipts:', error);
      return [];
    }
  }

  async createReceipt(data: any): Promise<any> {
    try {
      const id = generateId()
      const now = new Date().toISOString()

      const [result] = await this.db.insert(sqliteSchema.receipts)
        .values({ 
          ...data, 
          id, 
          createdAt: now,
          currency: data.currency || 'USD'
        })
        .returning()

      // Update customer balance if customerBalanceId is provided
      if (data.customerBalanceId && data.customerBalanceId !== "none" && data.amountPaid) {
        const amountPaid = parseFloat(data.amountPaid);
        const dollarAmount = data.currency === "AFN" ? amountPaid / 85 : amountPaid;
        
        const customerBalance = await this.db.select().from(sqliteSchema.customerBalances)
          .where(eq(sqliteSchema.customerBalances.id, data.customerBalanceId))
          .limit(1)

        if (customerBalance.length > 0) {
          const currentBalance = parseFloat(customerBalance[0].totalBalance || "0")
          const newBalance = Math.max(0, currentBalance - dollarAmount) // Don't go negative

          await this.db.update(sqliteSchema.customerBalances)
            .set({ 
              totalBalance: newBalance.toString(),
              details: `${customerBalance[0].details || ""} | رسید ${result.receiptNumber}: -${dollarAmount.toFixed(2)}$`
            })
            .where(eq(sqliteSchema.customerBalances.id, data.customerBalanceId))
        }
      }

      return {
        ...result,
        createdAt: result.createdAt ? new Date(result.createdAt) : null
      }
    } catch (error) {
      console.error('Error creating receipt:', error);
      throw error;
    }
  }

  async updateReceipt(id: string, data: any): Promise<any> {
    try {
      const [result] = await this.db.update(sqliteSchema.receipts)
        .set({...data, currency: data.currency || 'USD'})
        .where(eq(sqliteSchema.receipts.id, id))
        .returning()

      return result ? {
        ...result,
        createdAt: result.createdAt ? new Date(result.createdAt) : null
      } : undefined
    } catch (error) {
      console.error('Error updating receipt:', error);
      throw error;
    }
  }

  async deleteReceipt(id: string): Promise<void> {
    try {
      await this.db.delete(sqliteSchema.receipts)
        .where(eq(sqliteSchema.receipts.id, id))
    } catch (error) {
      console.error('Error deleting receipt:', error);
      throw error;
    }
  }

  // Expenses methods using raw SQL
  async getExpenses(): Promise<Expenses[]> {
    try {
      const results = this.db.select({
        id: sqliteSchema.expenses.id,
        date: sqliteSchema.expenses.date,
        description: sqliteSchema.expenses.description,
        amount: sqliteSchema.expenses.amount,
        currency: sqliteSchema.expenses.currency,
        expenseType: sqliteSchema.expenses.expenseType,
        shareholderId: sqliteSchema.expenses.shareholderId,
        createdAt: sqliteSchema.expenses.createdAt,
      }).from(sqliteSchema.expenses).all();
      return results;
    } catch (error) {
      console.error('Error fetching expenses:', error);
      throw error;
    }
  }

  async getExpense(id: string): Promise<any | undefined> {
    try {
      return this.db.prepare('SELECT * FROM expenses WHERE id = ?').get(id);
    } catch (error) {
      console.error('Error fetching expense:', error);
      return undefined;
    }
  }

  async createExpense(data: any): Promise<any> {
    try {
      const id = crypto.randomUUID();
      const stmt = this.db.prepare(`
        INSERT INTO expenses (id, date, expense_number, description, amount, performed_by, expense_type, shareholder_id, created_at)
        VALUES (?, ?, ?, ?, ?, ?, ?, ?, datetime('now'))
      `);

      stmt.run(id, data.date, data.expenseNumber || null, data.description, data.amount, data.performedBy || null, data.expenseType, data.shareholderId || null);

      return this.db.prepare('SELECT * FROM expenses WHERE id = ?').get(id);
    } catch (error) {
      console.error('Error creating expense:', error);
      throw error;
    }
  }

  async updateExpense(id: string, data: any): Promise<any | undefined> {
    try {
      const stmt = this.db.prepare(`
        UPDATE expenses 
        SET date = ?, expense_number = ?, description = ?, amount = ?, performed_by = ?, expense_type = ?, shareholder_id = ?
        WHERE id = ?
      `);

      stmt.run(data.date, data.expenseNumber || null, data.description, data.amount, data.performedBy || null, data.expenseType, data.shareholderId || null, id);

      return this.db.prepare('SELECT * FROM expenses WHERE id = ?').get(id);
    } catch (error) {
      console.error('Error updating expense:', error);
      throw error;
    }
  }

  async deleteExpense(id: string): Promise<boolean> {
    try {
      const result = this.db.prepare('DELETE FROM expenses WHERE id = ?').run(id);
      return result.changes > 0;
    } catch (error) {
      console.error('Error deleting expense:', error);
      return false;
    }
  }

  async getExpiringContracts(): Promise<any[]> {
    const today = new Date();
    const futureDate = new Date();
    futureDate.setDate(today.getDate() + 30); // 30 days from now

    return this.db.prepare(`
      SELECT 
        tenant_name as tenantName,
        shop_number as shopNumber,
        end_date as endDate,
        CASE 
          WHEN end_date <= date('now') THEN 0
          ELSE julianday(end_date) - julianday('now')
        END as daysRemaining
      FROM shop_rental_revenue 
      WHERE end_date IS NOT NULL 
      AND end_date != ''
      AND julianday(end_date) - julianday('now') <= 30
      ORDER BY daysRemaining ASC
    `).all();
  }

  // Clear all data
  async clearAllData(): Promise<boolean> {
    try {
      // Use raw SQL to clear all tables
      this.db.prepare('DELETE FROM expenses').run();
      this.db.prepare('DELETE FROM notes').run();
      this.db.prepare('DELETE FROM receipts').run();
      this.db.prepare('DELETE FROM miscellaneous_revenue').run();
      this.db.prepare('DELETE FROM shop_rental_revenue').run();
      this.db.prepare('DELETE FROM electricity_expenses').run();
      this.db.prepare('DELETE FROM cleaning_services').run();
      this.db.prepare('DELETE FROM customer_balances').run();
      this.db.prepare('DELETE FROM employees').run();
      this.db.prepare('DELETE FROM shareholders').run();
      return true
    } catch (error) {
      console.error('Error clearing data:', error)
      return false
    }
  }

  // Dashboard Statistics
  async getDashboardStats(): Promise<{
    shareholdersCount: number;
    employeesCount: number;
    customerBalancesCount: number;
    totalRevenue: number;
    totalExpenses: number;
    receiptsCount: number;
    totalReceiptsAmount: number;
    totalReceiptsAmountUSD: number;
    totalReceiptsAmountAFN: number;
    totalExpensesUSD: number;
    totalExpensesAFN: number;
    totalMiscRevenueUSD: number;
    totalMiscRevenueAFN: number;
    totalShopRentalsUSD: number;
    totalShopRentalsAFN: number;
    totalCustomerBalanceUSD: number;
    totalCustomerBalanceAFN: number;
    totalCleaningServicesAFN: number;
    totalElectricityExpensesAFN: number;
  }> {
    try {
      // Count records from each table
      const [shareholdersResult] = await this.db.select({ count: count() }).from(sqliteSchema.shareholders)
      const [employeesResult] = await this.db.select({ count: count() }).from(sqliteSchema.employees)
      const [customersResult] = await this.db.select({ count: count() }).from(sqliteSchema.customerBalances)
      const [receiptsResult] = await this.db.select({ count: count() }).from(sqliteSchema.receipts)

      // Calculate total receipts amounts by currency
      const allReceipts = await this.db.select({
        amountPaid: sqliteSchema.receipts.amountPaid,
        currency: sqliteSchema.receipts.currency
      }).from(sqliteSchema.receipts)

      let totalReceiptsAmountUSD = 0
      let totalReceiptsAmountAFN = 0
      let totalReceiptsAmount = 0

      allReceipts.forEach(receipt => {
        const amount = Number(receipt.amountPaid || 0)
        if (receipt.currency === 'AFN') {
          totalReceiptsAmountAFN += amount
          totalReceiptsAmount += (amount / 85) // Convert to USD for total
        } else {
          totalReceiptsAmountUSD += amount
          totalReceiptsAmount += amount
        }
      })

      // Calculate total expenses by currency
      const allExpenses = await this.db.select({
        amount: sqliteSchema.expenses.amount,
        currency: sqliteSchema.expenses.currency
      }).from(sqliteSchema.expenses)

      let totalExpensesUSD = 0
      let totalExpensesAFN = 0
      let totalExpenses = 0

      allExpenses.forEach(expense => {
        const amount = Number(expense.amount || 0)
        if (expense.currency === 'AFN') {
          totalExpensesAFN += amount
          totalExpenses += (amount / 85) // Convert to USD for total
        } else {
          totalExpensesUSD += amount
          totalExpenses += amount
        }
      })

      // Calculate miscellaneous revenue totals
      const allMiscRevenues = await this.db.select({
        monthlyRentDollar: sqliteSchema.miscellaneousRevenue.monthlyRentDollar,
        monthlyRentAfghani: sqliteSchema.miscellaneousRevenue.monthlyRentAfghani,
        payableDollar: sqliteSchema.miscellaneousRevenue.payableDollar,
        payableAfghani: sqliteSchema.miscellaneousRevenue.payableAfghani
      }).from(sqliteSchema.miscellaneousRevenue)

      let totalMiscRevenueUSD = 0
      let totalMiscRevenueAFN = 0

      allMiscRevenues.forEach(misc => {
        totalMiscRevenueUSD += Number(misc.monthlyRentDollar || 0) + Number(misc.payableDollar || 0)
        totalMiscRevenueAFN += Number(misc.monthlyRentAfghani || 0) + Number(misc.payableAfghani || 0)
      })

      // Calculate shop rental totals
      const allShopRentals = await this.db.select({
        monthlyRentDollar: sqliteSchema.shopRentalRevenue.monthlyRentDollar,
        monthlyRentAfghani: sqliteSchema.shopRentalRevenue.monthlyRentAfghani,
        totalContractAmount: sqliteSchema.shopRentalRevenue.totalContractAmount,
        advancePayment: sqliteSchema.shopRentalRevenue.advancePayment
      }).from(sqliteSchema.shopRentalRevenue)

      let totalShopRentalsUSD = 0
      let totalShopRentalsAFN = 0

      allShopRentals.forEach(rental => {
        totalShopRentalsUSD += Number(rental.monthlyRentDollar || 0) + Number(rental.totalContractAmount || 0) + Number(rental.advancePayment || 0)
        totalShopRentalsAFN += Number(rental.monthlyRentAfghani || 0)
      })

      // Calculate customer balance totals
      const allCustomerBalances = await this.db.select({
        dollarBalance: sqliteSchema.customerBalances.dollarBalance,
        afghaniBalance: sqliteSchema.customerBalances.afghaniBalance
      }).from(sqliteSchema.customerBalances)

      let totalCustomerBalanceUSD = 0
      let totalCustomerBalanceAFN = 0

      allCustomerBalances.forEach(balance => {
        totalCustomerBalanceUSD += Number(balance.dollarBalance || 0)
        totalCustomerBalanceAFN += Number(balance.afghaniBalance || 0)
      })

      // Calculate cleaning services total (AFN only)
      const allCleaningServices = await this.db.select({
        totalAmountAfghani: sqliteSchema.cleaningServices.totalAmountAfghani
      }).from(sqliteSchema.cleaningServices)

      const totalCleaningServicesAFN = allCleaningServices.reduce((total, service) => {
        return total + Number(service.totalAmountAfghani || 0)
      }, 0)

      // Calculate electricity expenses total (AFN only)
      const allElectricityExpenses = await this.db.select({
        totalAmountAfghani: sqliteSchema.electricityExpenses.totalAmountAfghani
      }).from(sqliteSchema.electricityExpenses)

      const totalElectricityExpensesAFN = allElectricityExpenses.reduce((total, expense) => {
        return total + Number(expense.totalAmountAfghani || 0)
      }, 0)

      const totalRevenue = totalReceiptsAmount + (totalMiscRevenueUSD + totalMiscRevenueAFN / 85) + (totalShopRentalsUSD + totalShopRentalsAFN / 85)

      return {
        shareholdersCount: shareholdersResult.count || 0,
        employeesCount: employeesResult.count || 0,
        customerBalancesCount: customersResult.count || 0,
        totalRevenue,
        totalExpenses,
        receiptsCount: receiptsResult.count || 0,
        totalReceiptsAmount,
        totalReceiptsAmountUSD,
        totalReceiptsAmountAFN,
        totalExpensesUSD,
        totalExpensesAFN,
        totalMiscRevenueUSD,
        totalMiscRevenueAFN,
        totalShopRentalsUSD,
        totalShopRentalsAFN,
        totalCustomerBalanceUSD,
        totalCustomerBalanceAFN,
        totalCleaningServicesAFN,
        totalElectricityExpensesAFN,
      }
    } catch (error) {
      console.error('Error getting dashboard stats:', error)
      return {
        shareholdersCount: 0,
        employeesCount: 0,
        customerBalancesCount: 0,
        totalRevenue: 0,
        totalExpenses: 0,
        receiptsCount: 0,
        totalReceiptsAmount: 0,
        totalReceiptsAmountUSD: 0,
        totalReceiptsAmountAFN: 0,
        totalExpensesUSD: 0,
        totalExpensesAFN: 0,
        totalMiscRevenueUSD: 0,
        totalMiscRevenueAFN: 0,
        totalShopRentalsUSD: 0,
        totalShopRentalsAFN: 0,
        totalCustomerBalanceUSD: 0,
        totalCustomerBalanceAFN: 0,
        totalCleaningServicesAFN: 0,
        totalElectricityExpensesAFN: 0,
      }
    }
  }



  async getExportData(): Promise<any> {
    try {
      const tables = this.db.prepare(`
        SELECT name FROM sqlite_master 
        WHERE type='table' 
        AND name NOT LIKE 'sqlite_%'
      `).all();

      const result: any = {};

      for (const table of tables) {
        const tableName = table.name;
        const data = this.db.prepare(`SELECT * FROM ${tableName}`).all();
        result[tableName] = data;
      }

      return result;
    } catch (error) {
      console.error('Error getting export data:', error);
      return {};
    }
  }

  // Revenue Distribution History methods
  async getRevenueDistributionHistory(): Promise<any[]> {
    try {
      const result = await this.db.select().from(sqliteSchema.revenueDistributionHistory)
        .orderBy(sqliteSchema.revenueDistributionHistory.createdAt)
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
        .values({ ...data, id, createdAt: now })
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
}