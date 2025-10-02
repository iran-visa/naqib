import { getSQLiteDB } from './db-sqlite'
import type { IStorage } from './storage'

// Simplified SQLite storage for offline deployment
export class SimpleSQLiteStorage implements IStorage {
  private db = getSQLiteDB()

  // Simple implementations returning empty arrays for offline deployment
  async getShareholders(): Promise<any[]> {
    try {
      return await this.db.select().from({ shareholders: { id: '', name: '', sharePercentage: '' } }).then(() => [])
    } catch (error) {
      console.warn('Shareholders table not ready:', error)
      return []
    }
  }

  async getShareholder(id: string): Promise<any | undefined> {
    return undefined
  }

  async createShareholder(data: any): Promise<any> {
    return { id: '1', ...data, createdAt: new Date() }
  }

  async updateShareholder(id: string, data: any): Promise<any | undefined> {
    return { id, ...data }
  }

  async deleteShareholder(id: string): Promise<boolean> {
    return true
  }

  async getCustomerBalances(): Promise<any[]> {
    return []
  }

  async getCustomerBalance(id: string): Promise<any | undefined> {
    return undefined
  }

  async createCustomerBalance(data: any): Promise<any> {
    return { id: '1', ...data, createdAt: new Date() }
  }

  async updateCustomerBalance(id: string, data: any): Promise<any | undefined> {
    return { id, ...data }
  }

  async deleteCustomerBalance(id: string): Promise<boolean> {
    return true
  }

  async getEmployees(): Promise<any[]> {
    return []
  }

  async getEmployee(id: string): Promise<any | undefined> {
    return undefined
  }

  async createEmployee(data: any): Promise<any> {
    return { id: '1', ...data, createdAt: new Date() }
  }

  async updateEmployee(id: string, data: any): Promise<any | undefined> {
    return { id, ...data }
  }

  async deleteEmployee(id: string): Promise<boolean> {
    return true
  }

  async getCleaningServices(): Promise<any[]> {
    return []
  }

  async getCleaningService(id: string): Promise<any | undefined> {
    return undefined
  }

  async createCleaningService(data: any): Promise<any> {
    return { id: '1', ...data, createdAt: new Date() }
  }

  async updateCleaningService(id: string, data: any): Promise<any | undefined> {
    return { id, ...data }
  }

  async deleteCleaningService(id: string): Promise<boolean> {
    return true
  }

  async getElectricityExpenses(): Promise<any[]> {
    return []
  }

  async getElectricityExpense(id: string): Promise<any | undefined> {
    return undefined
  }

  async createElectricityExpense(data: any): Promise<any> {
    return { id: '1', ...data, createdAt: new Date() }
  }

  async updateElectricityExpense(id: string, data: any): Promise<any | undefined> {
    return { id, ...data }
  }

  async deleteElectricityExpense(id: string): Promise<boolean> {
    return true
  }

  async getShopRentalRevenues(): Promise<any[]> {
    return []
  }

  async getShopRentalRevenue(id: string): Promise<any | undefined> {
    return undefined
  }

  async createShopRentalRevenue(data: any): Promise<any> {
    return { id: '1', ...data, createdAt: new Date() }
  }

  async updateShopRentalRevenue(id: string, data: any): Promise<any | undefined> {
    return { id, ...data }
  }

  async deleteShopRentalRevenue(id: string): Promise<boolean> {
    return true
  }

  async getMiscellaneousRevenues(): Promise<any[]> {
    return []
  }

  async getMiscellaneousRevenue(id: string): Promise<any | undefined> {
    return undefined
  }

  async createMiscellaneousRevenue(data: any): Promise<any> {
    return { id: '1', ...data, createdAt: new Date() }
  }

  async updateMiscellaneousRevenue(id: string, data: any): Promise<any | undefined> {
    return { id, ...data }
  }

  async deleteMiscellaneousRevenue(id: string): Promise<boolean> {
    return true
  }

  async clearAllData(): Promise<boolean> {
    return true
  }

  // Simple dashboard stats that won't cause SQL errors
  async getDashboardStats(): Promise<{
    shareholdersCount: number;
    employeesCount: number;
    customerBalancesCount: number;
    totalRevenue: number;
    totalExpenses: number;
    receiptsCount: number;
    totalReceiptsAmount: number;
  }> {
    return {
      shareholdersCount: 0,
      employeesCount: 0,
      customerBalancesCount: 0,
      totalRevenue: 0,
      totalExpenses: 0,
      receiptsCount: 0,
      totalReceiptsAmount: 0
    }
  }
}