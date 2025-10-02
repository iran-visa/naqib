import {
  type Shareholder,
  type InsertShareholder,
  type CustomerBalance,
  type InsertCustomerBalance,
  type Employee,
  type InsertEmployee,
  type CleaningService,
  type InsertCleaningService,
  type ElectricityExpense,
  type InsertElectricityExpense,
  type ShopRentalRevenue,
  type InsertShopRentalRevenue,
  type MiscellaneousRevenue,
  type InsertMiscellaneousRevenue,
  type ArchivedReceipts,
  type ArchivedExpenses,
  type ArchivedMiscellaneousRevenue,
  type ArchivedElectricityExpenses,
  type ArchivedCleaningServices,
  shareholders,
  customerBalances,
  employees,
  cleaningServices,
  electricityExpenses,
  shopRentalRevenue,
  miscellaneousRevenue,
  revenueDistribution,
  notes,
  receipts,
  expenses,
  archivedReceipts,
  archivedExpenses,
  archivedMiscellaneousRevenue,
  archivedElectricityExpenses,
  archivedCleaningServices
} from "@shared/schema";
import { db } from "./db";
import { eq, count, sum, desc, gte } from "drizzle-orm";

export interface IStorage {
  // Shareholders
  getShareholders(): Promise<Shareholder[]>;
  getShareholder(id: string): Promise<Shareholder | undefined>;
  createShareholder(shareholder: InsertShareholder): Promise<Shareholder>;
  updateShareholder(id: string, updates: Partial<InsertShareholder>): Promise<Shareholder | undefined>;
  deleteShareholder(id: string): Promise<boolean>;

  // Customer Balances
  getCustomerBalances(): Promise<CustomerBalance[]>;
  getCustomerBalance(id: string): Promise<CustomerBalance | undefined>;
  createCustomerBalance(balance: InsertCustomerBalance): Promise<CustomerBalance>;
  updateCustomerBalance(id: string, updates: Partial<InsertCustomerBalance>): Promise<CustomerBalance | undefined>;
  deleteCustomerBalance(id: string): Promise<boolean>;

  // Employees
  getEmployees(): Promise<Employee[]>;
  getEmployee(id: string): Promise<Employee | undefined>;
  createEmployee(employee: InsertEmployee): Promise<Employee>;
  updateEmployee(id: string, updates: Partial<InsertEmployee>): Promise<Employee | undefined>;
  deleteEmployee(id: string): Promise<boolean>;

  // Cleaning Services
  getCleaningServices(): Promise<CleaningService[]>;
  getCleaningService(id: string): Promise<CleaningService | undefined>;
  createCleaningService(service: InsertCleaningService): Promise<CleaningService>;
  updateCleaningService(id: string, updates: Partial<InsertCleaningService>): Promise<CleaningService | undefined>;
  deleteCleaningService(id: string): Promise<boolean>;

  // Electricity Expenses
  getElectricityExpenses(): Promise<ElectricityExpense[]>;
  getElectricityExpense(id: string): Promise<ElectricityExpense | undefined>;
  createElectricityExpense(expense: InsertElectricityExpense): Promise<ElectricityExpense>;
  updateElectricityExpense(id: string, updates: Partial<InsertElectricityExpense>): Promise<ElectricityExpense | undefined>;
  deleteElectricityExpense(id: string): Promise<boolean>;

  // Shop Rental Revenues
  getShopRentalRevenues(): Promise<ShopRentalRevenue[]>;
  getShopRentalRevenue(id: string): Promise<ShopRentalRevenue | undefined>;
  createShopRentalRevenue(revenue: InsertShopRentalRevenue): Promise<ShopRentalRevenue>;
  updateShopRentalRevenue(id: string, updates: Partial<InsertShopRentalRevenue>): Promise<ShopRentalRevenue | undefined>;
  deleteShopRentalRevenue(id: string): Promise<boolean>;

  // Miscellaneous Revenues
  getMiscellaneousRevenues(): Promise<MiscellaneousRevenue[]>;
  getMiscellaneousRevenue(id: string): Promise<MiscellaneousRevenue | undefined>;
  createMiscellaneousRevenue(revenue: InsertMiscellaneousRevenue): Promise<MiscellaneousRevenue>;
  updateMiscellaneousRevenue(id: string, updates: Partial<InsertMiscellaneousRevenue>): Promise<MiscellaneousRevenue | undefined>;
  deleteMiscellaneousRevenue(id: string): Promise<boolean>;

  // Expenses
  getExpenses(): Promise<any[]>;
  getExpense(id: string): Promise<any | undefined>;
  createExpense(expense: any): Promise<any>;
  updateExpense(id: string, updates: any): Promise<any | undefined>;
  deleteExpense(id: string): Promise<boolean>;

  // Receipts methods
  getReceipts(): Promise<any[]>;
  createReceipt(data: any): Promise<any>;
  updateReceipt(id: string, data: any): Promise<any>;
  deleteReceipt(id: string): Promise<void>;

  // Notes methods
  getNotes(): Promise<any[]>;
  createNote(data: any): Promise<any>;
  updateNote(id: string, data: any): Promise<any>;
  deleteNote(id: string): Promise<void>;
  getRecentNotes(): Promise<any[]>;
  getExpiringContracts(): Promise<any[]>;

  // Export method
  getExportData(): Promise<any>;

  // Clear all data
  clearAllData(): Promise<boolean>;

  // Dashboard Statistics
  getDashboardStats(): Promise<{
    shareholdersCount: number;
    employeesCount: number;
    customerBalancesCount: number;
    totalRevenueUSD: number;
    totalRevenueAFN: number;
    totalExpenses: number;
    receiptsCount: number;
    totalReceiptsAmountUSD: number;
    totalReceiptsAmountAFN: number;
  }>;

  // Revenue Distribution History methods
  getRevenueDistributionHistory?(): Promise<any[]>;
  saveDistributionAndClearData?(distributionData: any[], distributionTitle: string): Promise<boolean>;
  deleteRevenueDistributionHistory?(id: string): Promise<boolean>;

  // Archive data transfer methods
  archiveAllData(archivePeriod: string): Promise<{
    receiptCount: number;
    expenseCount: number;
    miscRevenueCount: number;
    electricityCount: number;
    cleaningCount: number;
  }>;
  archiveElectricityExpenses(periodName: string): Promise<{
    archivedCount: number;
    updatedCount: number;
  }>;
  archiveMiscellaneousRevenues(periodName: string): Promise<{
    archivedCount: number;
  }>;
  archiveExpenses(periodName: string): Promise<{
    archivedCount: number;
  }>;
  archiveCleaningServices(periodName: string): Promise<{
    archivedCount: number;
  }>;
  getArchivedData(archivePeriod?: string): Promise<{
    receipts: ArchivedReceipts[];
    expenses: ArchivedExpenses[];
    miscellaneousRevenue: ArchivedMiscellaneousRevenue[];
    electricityExpenses: ArchivedElectricityExpenses[];
    cleaningServices: ArchivedCleaningServices[];
  }>;
  getArchivedElectricityExpenses(): Promise<ArchivedElectricityExpenses[]>;
  getArchivedMiscellaneousRevenues(): Promise<ArchivedMiscellaneousRevenue[]>;
  getArchivedExpenses(): Promise<ArchivedExpenses[]>;
  getArchivedCleaningServices(): Promise<ArchivedCleaningServices[]>;
  clearMainTablesAfterArchive(): Promise<boolean>;
}

// Helper function to prepare PostgreSQL data by converting string contractMonths to number
function preparePostgreSQLData(data: any): any {
  const converted = { ...data }
  
  // Convert contractMonths from string to number if present
  if ('contractMonths' in converted && typeof converted.contractMonths === 'string') {
    const num = parseInt(converted.contractMonths, 10)
    converted.contractMonths = isNaN(num) ? null : num
  }
  
  return converted
}

export class DatabaseStorage implements IStorage {
  // Shareholders
  async getShareholders(): Promise<Shareholder[]> {
    return await db.select().from(shareholders);
  }

  async getShareholder(id: string): Promise<Shareholder | undefined> {
    const [shareholder] = await db.select().from(shareholders).where(eq(shareholders.id, id));
    return shareholder || undefined;
  }

  async createShareholder(insertShareholder: InsertShareholder): Promise<Shareholder> {
    const [shareholder] = await db
      .insert(shareholders)
      .values(insertShareholder)
      .returning();
    return shareholder;
  }

  async updateShareholder(id: string, updates: Partial<InsertShareholder>): Promise<Shareholder | undefined> {
    const [shareholder] = await db
      .update(shareholders)
      .set(updates)
      .where(eq(shareholders.id, id))
      .returning();
    return shareholder || undefined;
  }

  async deleteShareholder(id: string): Promise<boolean> {
    const result = await db.delete(shareholders).where(eq(shareholders.id, id));
    return result.rowCount !== null && result.rowCount > 0;
  }

  // Customer Balances
  async getCustomerBalances(): Promise<CustomerBalance[]> {
    return await db.select().from(customerBalances);
  }

  async getCustomerBalance(id: string): Promise<CustomerBalance | undefined> {
    const [balance] = await db.select().from(customerBalances).where(eq(customerBalances.id, id));
    return balance || undefined;
  }

  async createCustomerBalance(insertBalance: InsertCustomerBalance): Promise<CustomerBalance> {
    const [balance] = await db
      .insert(customerBalances)
      .values(insertBalance)
      .returning();
    return balance;
  }

  async updateCustomerBalance(id: string, updates: Partial<InsertCustomerBalance>): Promise<CustomerBalance | undefined> {
    const [balance] = await db
      .update(customerBalances)
      .set(updates)
      .where(eq(customerBalances.id, id))
      .returning();
    return balance || undefined;
  }

  async deleteCustomerBalance(id: string): Promise<boolean> {
    const result = await db.delete(customerBalances).where(eq(customerBalances.id, id));
    return result.rowCount !== null && result.rowCount > 0;
  }

  // Employees
  async getEmployees(): Promise<Employee[]> {
    return await db.select().from(employees);
  }

  async getEmployee(id: string): Promise<Employee | undefined> {
    const [employee] = await db.select().from(employees).where(eq(employees.id, id));
    return employee || undefined;
  }

  async createEmployee(insertEmployee: InsertEmployee): Promise<Employee> {
    const [employee] = await db
      .insert(employees)
      .values(insertEmployee)
      .returning();
    return employee;
  }

  async updateEmployee(id: string, updates: Partial<InsertEmployee>): Promise<Employee | undefined> {
    const [employee] = await db
      .update(employees)
      .set(updates)
      .where(eq(employees.id, id))
      .returning();
    return employee || undefined;
  }

  async deleteEmployee(id: string): Promise<boolean> {
    const result = await db.delete(employees).where(eq(employees.id, id));
    return result.rowCount !== null && result.rowCount > 0;
  }

  // Cleaning Services
  async getCleaningServices(): Promise<CleaningService[]> {
    return await db.select().from(cleaningServices);
  }

  async getCleaningService(id: string): Promise<CleaningService | undefined> {
    const [service] = await db.select().from(cleaningServices).where(eq(cleaningServices.id, id));
    return service || undefined;
  }

  async createCleaningService(insertService: InsertCleaningService): Promise<CleaningService> {
    const [service] = await db
      .insert(cleaningServices)
      .values(insertService)
      .returning();
    return service;
  }

  async updateCleaningService(id: string, updates: Partial<InsertCleaningService>): Promise<CleaningService | undefined> {
    const [service] = await db
      .update(cleaningServices)
      .set(updates)
      .where(eq(cleaningServices.id, id))
      .returning();
    return service || undefined;
  }

  async deleteCleaningService(id: string): Promise<boolean> {
    const result = await db.delete(cleaningServices).where(eq(cleaningServices.id, id));
    return result.rowCount !== null && result.rowCount > 0;
  }

  // Electricity Expenses
  async getElectricityExpenses(): Promise<ElectricityExpense[]> {
    return await db.select().from(electricityExpenses);
  }

  async getElectricityExpense(id: string): Promise<ElectricityExpense | undefined> {
    const [expense] = await db.select().from(electricityExpenses).where(eq(electricityExpenses.id, id));
    return expense || undefined;
  }

  async createElectricityExpense(insertExpense: InsertElectricityExpense): Promise<ElectricityExpense> {
    const [expense] = await db
      .insert(electricityExpenses)
      .values(insertExpense)
      .returning();
    return expense;
  }

  async updateElectricityExpense(id: string, updates: Partial<InsertElectricityExpense>): Promise<ElectricityExpense | undefined> {
    const [expense] = await db
      .update(electricityExpenses)
      .set(updates)
      .where(eq(electricityExpenses.id, id))
      .returning();
    return expense || undefined;
  }

  async deleteElectricityExpense(id: string): Promise<boolean> {
    const result = await db.delete(electricityExpenses).where(eq(electricityExpenses.id, id));
    return result.rowCount !== null && result.rowCount > 0;
  }

  // Shop Rental Revenues
  async getShopRentalRevenues(): Promise<ShopRentalRevenue[]> {
    return await db.select().from(shopRentalRevenue);
  }

  async getShopRentalRevenue(id: string): Promise<ShopRentalRevenue | undefined> {
    const [revenue] = await db.select().from(shopRentalRevenue).where(eq(shopRentalRevenue.id, id));
    return revenue || undefined;
  }

  async createShopRentalRevenue(insertRevenue: InsertShopRentalRevenue): Promise<ShopRentalRevenue> {
    const preparedData = preparePostgreSQLData(insertRevenue)
    const [revenue] = await db
      .insert(shopRentalRevenue)
      .values(preparedData)
      .returning();
    return revenue;
  }

  async updateShopRentalRevenue(id: string, updates: Partial<InsertShopRentalRevenue>): Promise<ShopRentalRevenue | undefined> {
    const preparedData = preparePostgreSQLData(updates)
    const [revenue] = await db
      .update(shopRentalRevenue)
      .set(preparedData)
      .where(eq(shopRentalRevenue.id, id))
      .returning();
    return revenue || undefined;
  }

  async deleteShopRentalRevenue(id: string): Promise<boolean> {
    const result = await db.delete(shopRentalRevenue).where(eq(shopRentalRevenue.id, id));
    return result.rowCount !== null && result.rowCount > 0;
  }

  // Miscellaneous Revenues
  async getMiscellaneousRevenues(): Promise<MiscellaneousRevenue[]> {
    return await db.select().from(miscellaneousRevenue);
  }

  async getMiscellaneousRevenue(id: string): Promise<MiscellaneousRevenue | undefined> {
    const [revenue] = await db.select().from(miscellaneousRevenue).where(eq(miscellaneousRevenue.id, id));
    return revenue || undefined;
  }

  async createMiscellaneousRevenue(insertRevenue: InsertMiscellaneousRevenue): Promise<MiscellaneousRevenue> {
    const [revenue] = await db
      .insert(miscellaneousRevenue)
      .values(insertRevenue)
      .returning();
    return revenue;
  }

  async updateMiscellaneousRevenue(id: string, updates: Partial<InsertMiscellaneousRevenue>): Promise<MiscellaneousRevenue | undefined> {
    const [revenue] = await db
      .update(miscellaneousRevenue)
      .set(updates)
      .where(eq(miscellaneousRevenue.id, id))
      .returning();
    return revenue || undefined;
  }

  async deleteMiscellaneousRevenue(id: string): Promise<boolean> {
    const result = await db.delete(miscellaneousRevenue).where(eq(miscellaneousRevenue.id, id));
    return result.rowCount !== null && result.rowCount > 0;
  }

  // Expenses methods
  async getExpenses(): Promise<any[]> {
    return await db.select().from(expenses);
  }

  async getExpense(id: string): Promise<any | undefined> {
    const [expense] = await db.select().from(expenses).where(eq(expenses.id, id));
    return expense || undefined;
  }

  async createExpense(data: any): Promise<any> {
    const [expense] = await db.insert(expenses).values(data).returning();
    return expense;
  }

  async updateExpense(id: string, updates: any): Promise<any | undefined> {
    const [expense] = await db.update(expenses).set(updates).where(eq(expenses.id, id)).returning();
    return expense || undefined;
  }

  async deleteExpense(id: string): Promise<boolean> {
    const result = await db.delete(expenses).where(eq(expenses.id, id));
    return result.rowCount !== null && result.rowCount > 0;
  }

  // Receipts methods
  async getReceipts(): Promise<any[]> {
    return await db.select().from(receipts);
  }

  async createReceipt(data: any): Promise<any> {
    const [receipt] = await db.insert(receipts).values(data).returning();
    return receipt;
  }

  async updateReceipt(id: string, data: any): Promise<any> {
    const [receipt] = await db.update(receipts).set(data).where(eq(receipts.id, id)).returning();
    return receipt;
  }

  async deleteReceipt(id: string): Promise<void> {
    await db.delete(receipts).where(eq(receipts.id, id));
  }

  // Notes methods (implementation to be added)
  async getNotes(): Promise<any[]> {
    // This is a placeholder, actual implementation needs to query the notes table
    return await db.select().from(notes); // Assuming 'notes' table exists
  }

  async createNote(data: any): Promise<any> {
    const [note] = await db.insert(notes).values(data).returning();
    return note;
  }

  async updateNote(id: string, data: any): Promise<any> {
    const [note] = await db.update(notes).set(data).where(eq(notes.id, id)).returning();
    return note;
  }

  async deleteNote(id: string): Promise<void> {
    await db.delete(notes).where(eq(notes.id, id));
  }

  async getRecentNotes(): Promise<any[]> {
    return await db.select().from(notes).orderBy(desc(notes.createdAt)).limit(5);
  }

  async getExpiringContracts(): Promise<any[]> {
    const today = new Date();
    const futureDate = new Date();
    futureDate.setDate(today.getDate() + 30); // Next 30 days

    try {
      return await db.select({
        id: shopRentalRevenue.id,
        tenantName: shopRentalRevenue.tenantName,
        shopNumber: shopRentalRevenue.shopNumber,
        endDate: shopRentalRevenue.endDate,
        remaining: shopRentalRevenue.remaining
      }).from(shopRentalRevenue)
        .where(gte(shopRentalRevenue.endDate, today.toISOString().split('T')[0]))
        .orderBy(shopRentalRevenue.endDate)
        .limit(10);
    } catch (error) {
      console.error('Error fetching expiring contracts:', error);
      return [];
    }
  }

  async clearAllData(): Promise<boolean> {
    try {
      // Delete all data from all tables
      await db.delete(revenueDistribution);
      await db.delete(miscellaneousRevenue);
      await db.delete(shopRentalRevenue);
      await db.delete(electricityExpenses);
      await db.delete(cleaningServices);
      await db.delete(employees);
      await db.delete(customerBalances);
      await db.delete(shareholders);
      await db.delete(notes); // Assuming 'notes' table exists
      await db.delete(receipts); // Assuming 'receipts' table exists

      return true;
    } catch (error) {
      console.error('Error clearing all data:', error);
      return false;
    }
  }

  async getExportData(): Promise<any> {
    // Placeholder for export data logic
    return {};
  }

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
      // Count shareholders
      const [shareholdersResult] = await db.select({ count: count() }).from(shareholders);
      const shareholdersCount = shareholdersResult?.count || 0;

      // Count employees
      const [employeesResult] = await db.select({ count: count() }).from(employees);
      const employeesCount = employeesResult?.count || 0;

      // Count customer balances
      const [customerBalancesResult] = await db.select({ count: count() }).from(customerBalances);
      const customerBalancesCount = customerBalancesResult?.count || 0;

      // Calculate total revenue from shop rental revenue (separate USD and AFN amounts)
      const [revenueResult] = await db.select({
        totalDollar: sum(shopRentalRevenue.monthlyRentDollar),
        totalAfghani: sum(shopRentalRevenue.monthlyRentAfghani)
      }).from(shopRentalRevenue);

      // Keep USD and AFN revenue separate without conversion
      const totalRevenueUSD = Number(revenueResult?.totalDollar || 0);
      const totalRevenueAFN = Number(revenueResult?.totalAfghani || 0);

      // Calculate total expenses (simplified - using electricity expenses and employee salaries)
      const [expensesResult] = await db.select({
        totalElectricity: sum(electricityExpenses.totalAmountAfghani),
      }).from(electricityExpenses);

      const [salariesResult] = await db.select({
        totalSalaries: sum(employees.monthlySalaryAfghani),
      }).from(employees);

      const totalExpenses = Number(expensesResult?.totalElectricity || 0) + Number(salariesResult?.totalSalaries || 0);

      // Count receipts and calculate total receipts amount
      const [receiptsCountResult] = await db.select({ count: count() }).from(receipts);
      const receiptsCount = receiptsCountResult?.count || 0;

      // Calculate total receipts amount (separate USD and AFN without conversion)
      const allReceipts = await db.select({
        amountPaid: receipts.amountPaid,
        currency: receipts.currency
      }).from(receipts);

      let totalReceiptsAmountUSD = 0;
      let totalReceiptsAmountAFN = 0;

      allReceipts.forEach(receipt => {
        const amount = Number(receipt.amountPaid || 0);
        if (receipt.currency === 'AFN') {
          totalReceiptsAmountAFN += amount;
        } else {
          totalReceiptsAmountUSD += amount;
        }
      });

      return {
        shareholdersCount,
        employeesCount,
        customerBalancesCount,
        totalRevenueUSD,
        totalRevenueAFN,
        totalExpenses,
        receiptsCount,
        totalReceiptsAmountUSD,
        totalReceiptsAmountAFN,
      };
    } catch (error) {
      console.error('Error getting dashboard stats:', error);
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
      };
    }
  }

  // Revenue Distribution History methods
  async getRevenueDistributionHistory(): Promise<any[]> {
    return await db.select().from(revenueDistribution);
  }

  async saveDistributionAndClearData(distributionData: any[], distributionTitle: string): Promise<boolean> {
    try {
      // First, clear all existing data (as per the requirement implied by the method name)
      const cleared = await this.clearAllData();
      if (!cleared) {
        console.error('Failed to clear data before saving new distribution.');
        return false;
      }

      // Save the new distribution data
      for (const distribution of distributionData) {
        await db.insert(revenueDistribution).values({ ...distribution, title: distributionTitle }).returning();
      }

      return true;
    } catch (error) {
      console.error('Error saving revenue distribution and clearing data:', error);
      return false;
    }
  }

  async deleteRevenueDistributionHistory(id: string): Promise<boolean> {
    const result = await db.delete(revenueDistribution).where(eq(revenueDistribution.id, id));
    return result.rowCount !== null && result.rowCount > 0;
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
      const currentReceipts = await db.select().from(receipts);
      const receiptsArchived = currentReceipts.length;
      for (const receipt of currentReceipts) {
        await db.insert(archivedReceipts).values({
          originalId: receipt.id,
          archivePeriod,
          receiptNumber: receipt.receiptNumber,
          date: receipt.date,
          tenantName: receipt.tenantName,
          shopNumber: receipt.shopNumber,
          paymentType: receipt.paymentType,
          amountPaid: receipt.amountPaid,
          currency: receipt.currency,
          description: receipt.description,
          customerBalanceId: receipt.customerBalanceId,
          originalCreatedAt: receipt.createdAt,
        });
      }

      // Archive expenses
      const currentExpenses = await db.select().from(expenses);
      const expensesArchived = currentExpenses.length;
      for (const expense of currentExpenses) {
        await db.insert(archivedExpenses).values({
          originalId: expense.id,
          archivePeriod,
          date: expense.date,
          description: expense.description,
          amount: expense.amount,
          currency: expense.currency,
          expenseType: expense.expenseType,
          shareholderId: expense.shareholderId,
          originalCreatedAt: expense.createdAt,
        });
      }

      // Archive miscellaneous revenue
      const currentMiscRevenue = await db.select().from(miscellaneousRevenue);
      const miscRevenueArchived = currentMiscRevenue.length;
      for (const revenue of currentMiscRevenue) {
        await db.insert(archivedMiscellaneousRevenue).values({
          originalId: revenue.id,
          archivePeriod,
          date: revenue.date,
          tenantName: revenue.tenantName,
          shopNumber: revenue.shopNumber,
          currency: revenue.currency,
          monthlyRentDollar: revenue.monthlyRentDollar,
          monthlyRentAfghani: revenue.monthlyRentAfghani,
          payableDollar: revenue.payableDollar,
          payableAfghani: revenue.payableAfghani,
          contractDue: revenue.contractDue,
          details: revenue.details,
          monthlyPaymentDueDollar: revenue.monthlyPaymentDueDollar,
          monthlyPaymentDueAfghani: revenue.monthlyPaymentDueAfghani,
          startDate: revenue.startDate,
          endDate: revenue.endDate,
          remaining: revenue.remaining,
          originalCreatedAt: revenue.createdAt,
        });
      }

      // Archive electricity expenses
      const electricityArchiveResult = await this.archiveElectricityExpenses(archivePeriod);
      const electricityArchived = electricityArchiveResult.archivedCount;

      // Archive cleaning services
      const currentCleaningServices = await db.select().from(cleaningServices);
      const cleaningArchived = currentCleaningServices.length;
      for (const cleaningService of currentCleaningServices) {
        await db.insert(archivedCleaningServices).values({
          originalId: cleaningService.id,
          archivePeriod,
          tenantName: cleaningService.tenantName,
          shopNumber: cleaningService.shopNumber,
          serviceMonths: cleaningService.serviceMonths,
          currency: cleaningService.currency,
          totalAmountAfghani: cleaningService.totalAmountAfghani,
          totalAmountDollar: cleaningService.totalAmountDollar,
          details: cleaningService.details,
          remainingAfghani: cleaningService.remainingAfghani,
          remainingDollar: cleaningService.remainingDollar,
          originalCreatedAt: cleaningService.createdAt,
        });
      }

      return {
        receiptCount: receiptsArchived,
        expenseCount: expensesArchived,
        miscRevenueCount: miscRevenueArchived,
        electricityCount: electricityArchived,
        cleaningCount: cleaningArchived,
      };
    } catch (error) {
      console.error('Error archiving data:', error);
      throw error;
    }
  }

  async archiveElectricityExpenses(periodName: string): Promise<{
    archivedCount: number;
    updatedCount: number;
  }> {
    try {
      const currentExpenses = await this.getElectricityExpenses();

      if (currentExpenses.length === 0) {
        return { archivedCount: 0, updatedCount: 0 };
      }

      let archivedCount = 0;
      let updatedCount = 0;

      // Archive current data
      for (const expense of currentExpenses) {
        try {
          await db.insert(archivedElectricityExpenses).values({
            originalId: expense.id,
            archivePeriod: periodName,
            tenantName: expense.tenantName || '',
            shopNumber: expense.shopNumber || '',
            previousReading: expense.previousReading || '0',
            currentReading: expense.currentReading || '0',
            consumedKilowatts: expense.consumedKilowatts || '0',
            currency: expense.currency || 'AFN',
            pricePerKilowattAfghani: expense.pricePerKilowattAfghani || '0',
            pricePerKilowattDollar: expense.pricePerKilowattDollar || '0',
            totalAmountAfghani: expense.totalAmountAfghani || '0',
            totalAmountDollar: expense.totalAmountDollar || '0',
            details: expense.details || '',
            remainingAfghani: expense.remainingAfghani || '0',
            remainingDollar: expense.remainingDollar || '0',
            originalCreatedAt: expense.createdAt ? (typeof expense.createdAt === 'string' ? new Date(expense.createdAt) : expense.createdAt) : new Date(),
          });
          archivedCount++;

          // Update current reading to previous reading and reset other fields
          await db.update(electricityExpenses).set({
            previousReading: expense.currentReading || '0', // Move current to previous
            currentReading: "0", // Reset current reading
            consumedKilowatts: "0", // Reset consumed
            totalAmountAfghani: "0", // Reset total amount
            totalAmountDollar: "0", // Reset total amount
            details: "", // Reset details
            remainingAfghani: "0", // Reset remaining
            remainingDollar: "0", // Reset remaining
            // Keep tenantName, shopNumber, currency, and price per kilowatt
          }).where(eq(electricityExpenses.id, expense.id));
          updatedCount++;
        } catch (itemError) {
          console.error(`Error archiving expense ${expense.id}:`, itemError);
          // Continue with next item
        }
      }

      return { archivedCount, updatedCount };
    } catch (error) {
      console.error('Error in archiveElectricityExpenses:', error);
      throw error;
    }
  }

  async getArchivedData(archivePeriod?: string): Promise<{
    receipts: ArchivedReceipts[];
    expenses: ArchivedExpenses[];
    miscellaneousRevenue: ArchivedMiscellaneousRevenue[];
    electricityExpenses: ArchivedElectricityExpenses[];
    cleaningServices: ArchivedCleaningServices[];
  }> {
    try {
      const whereClause = archivePeriod
        ? eq(archivedReceipts.archivePeriod, archivePeriod)
        : undefined;

      const [receipts, expenses, miscellaneousRevenue, electricityExpenses, cleaningServices] = await Promise.all([
        db.select().from(archivedReceipts).where(whereClause),
        db.select().from(archivedExpenses).where(archivePeriod ? eq(archivedExpenses.archivePeriod, archivePeriod) : undefined),
        db.select().from(archivedMiscellaneousRevenue).where(archivePeriod ? eq(archivedMiscellaneousRevenue.archivePeriod, archivePeriod) : undefined),
        db.select().from(archivedElectricityExpenses).where(archivePeriod ? eq(archivedElectricityExpenses.archivePeriod, archivePeriod) : undefined),
        db.select().from(archivedCleaningServices).where(archivePeriod ? eq(archivedCleaningServices.archivePeriod, archivePeriod) : undefined),
      ]);

      return {
        receipts,
        expenses,
        miscellaneousRevenue,
        electricityExpenses,
        cleaningServices,
      };
    } catch (error) {
      console.error('Error getting archived data:', error);
      throw error;
    }
  }

  async getArchivedElectricityExpenses(): Promise<ArchivedElectricityExpenses[]> {
    const result = await db.select().from(archivedElectricityExpenses).orderBy(desc(archivedElectricityExpenses.archivedAt))
    return result
  }

  async getArchivedCleaningServices(): Promise<ArchivedCleaningServices[]> {
    const result = await db.select().from(archivedCleaningServices).orderBy(desc(archivedCleaningServices.archivedAt))
    return result
  }

  async archiveCleaningServices(periodName: string): Promise<{
    archivedCount: number;
    updatedCount: number;
  }> {
    try {
      const currentServices = await this.getCleaningServices();

      if (currentServices.length === 0) {
        return { archivedCount: 0, updatedCount: 0 };
      }

      let archivedCount = 0;
      let updatedCount = 0;

      // Archive current data
      for (const service of currentServices) {
        try {
          await db.insert(archivedCleaningServices).values({
            originalId: service.id,
            archivePeriod: periodName,
            tenantName: service.tenantName || '',
            shopNumber: service.shopNumber || '',
            serviceMonths: service.serviceMonths || '',
            currency: service.currency || 'AFN',
            totalAmountAfghani: service.totalAmountAfghani || '0',
            totalAmountDollar: service.totalAmountDollar || '0',
            details: service.details || '',
            remainingAfghani: service.remainingAfghani || '0',
            remainingDollar: service.remainingDollar || '0',
            originalCreatedAt: service.createdAt || new Date().toISOString(),
          });
          archivedCount++;

          // Delete the archived record from main table
          await db.delete(cleaningServices).where(eq(cleaningServices.id, service.id));
          updatedCount++;
        } catch (itemError) {
          console.error(`Error archiving cleaning service ${service.id}:`, itemError);
          // Continue with next item
        }
      }

      return { archivedCount, updatedCount };
    } catch (error) {
      console.error('Error in archiveCleaningServices:', error);
      throw error;
    }
  }

  async archiveMiscellaneousRevenues(periodName: string): Promise<{
    archivedCount: number;
  }> {
    try {
      const currentRevenues = await this.getMiscellaneousRevenues();

      if (currentRevenues.length === 0) {
        return { archivedCount: 0 };
      }

      let archivedCount = 0;

      // Archive current miscellaneous revenues
      for (const revenue of currentRevenues) {
        try {
          await db.insert(archivedMiscellaneousRevenue).values({
            originalId: revenue.id,
            archivePeriod: periodName,
            date: revenue.date || '',
            tenantName: revenue.tenantName || '',
            shopNumber: revenue.shopNumber || '',
            currency: revenue.currency || 'AFN',
            monthlyRentDollar: revenue.monthlyRentDollar || '0',
            monthlyRentAfghani: revenue.monthlyRentAfghani || '0',
            payableDollar: revenue.payableDollar || '0',
            payableAfghani: revenue.payableAfghani || '0',
            contractDue: revenue.contractDue || '',
            details: revenue.details || '',
            monthlyPaymentDueDollar: revenue.monthlyPaymentDueDollar || '0',
            monthlyPaymentDueAfghani: revenue.monthlyPaymentDueAfghani || '0',
            startDate: revenue.startDate || '',
            endDate: revenue.endDate || '',
            remaining: revenue.remaining || '0',
            originalCreatedAt: revenue.createdAt || new Date(),
          });
          archivedCount++;
        } catch (itemError) {
          console.error(`Error archiving miscellaneous revenue ${revenue.id}:`, itemError);
        }
      }

      // Clear all miscellaneous revenues after archiving
      await db.delete(miscellaneousRevenue);

      return { archivedCount };
    } catch (error) {
      console.error('Error in archiveMiscellaneousRevenues:', error);
      throw error;
    }
  }

  async archiveExpenses(periodName: string): Promise<{
    archivedCount: number;
  }> {
    try {
      const currentExpenses = await this.getExpenses();

      if (currentExpenses.length === 0) {
        return { archivedCount: 0 };
      }

      let archivedCount = 0;

      // Archive current expenses
      for (const expense of currentExpenses) {
        try {
          await db.insert(archivedExpenses).values({
            originalId: expense.id,
            archivePeriod: periodName,
            date: expense.date || '',
            description: expense.description || '',
            amount: expense.amount || '0',
            currency: expense.currency || 'AFN',
            expenseType: expense.expenseType || '',
            shareholderId: expense.shareholderId || '',
            originalCreatedAt: expense.createdAt || new Date(),
          });
          archivedCount++;
        } catch (itemError) {
          console.error(`Error archiving expense ${expense.id}:`, itemError);
        }
      }

      // Clear all expenses after archiving
      await db.delete(expenses);

      return { archivedCount };
    } catch (error) {
      console.error('Error in archiveExpenses:', error);
      throw error;
    }
  }

  async getArchivedMiscellaneousRevenues(): Promise<ArchivedMiscellaneousRevenue[]> {
    try {
      return await db.select().from(archivedMiscellaneousRevenue)
        .orderBy(desc(archivedMiscellaneousRevenue.archivedAt));
    } catch (error) {
      console.error('Error getting archived miscellaneous revenues:', error);
      return [];
    }
  }

  async getArchivedExpenses(): Promise<ArchivedExpenses[]> {
    try {
      return await db.select().from(archivedExpenses)
        .orderBy(desc(archivedExpenses.archivedAt));
    } catch (error) {
      console.error('Error getting archived expenses:', error);
      return [];
    }
  }

  async clearMainTablesAfterArchive(): Promise<boolean> {
    try {
      // For electricity expenses, preserve current readings as previous readings for next period
      const currentElectricityExpenses = await db.select().from(electricityExpenses);

      // Clear all main tables first
      await db.delete(receipts);
      await db.delete(expenses);
      await db.delete(miscellaneousRevenue);
      await db.delete(cleaningServices);
      await db.delete(electricityExpenses);

      // Restore electricity expenses with current readings as previous readings
      for (const expense of currentElectricityExpenses) {
        await db.insert(electricityExpenses).values({
          tenantName: expense.tenantName,
          shopNumber: expense.shopNumber,
          previousReading: expense.currentReading, // Current becomes previous
          currentReading: "0", // Reset to 0
          consumedKilowatts: "0",
          currency: expense.currency,
          pricePerKilowattAfghani: "0",
          pricePerKilowattDollar: "0",
          totalAmountAfghani: "0",
          totalAmountDollar: "0",
          details: "",
          remainingAfghani: "0",
          remainingDollar: "0",
        });
      }

      return true;
    } catch (error) {
      console.error('Error clearing main tables after archive:', error);
      return false;
    }
  }
}

export const storage = new DatabaseStorage();