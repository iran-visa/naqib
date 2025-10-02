import { sqliteTable, text, integer, real } from 'drizzle-orm/sqlite-core'
import { createInsertSchema } from 'drizzle-zod'
import { z } from 'zod'

// المساهمون (Shareholders)
export const shareholders = sqliteTable('shareholders', {
  id: integer('id').primaryKey({ autoIncrement: true }),
  name: text('name').notNull(),
  phone: text('phone'),
  email: text('email'),
  nationalId: text('national_id'),
  sharePercentage: real('share_percentage').notNull(),
  notes: text('notes')
})

// الموظفون (Employees)  
export const employees = sqliteTable('employees', {
  id: integer('id').primaryKey({ autoIncrement: true }),
  name: text('name').notNull(),
  phone: text('phone'),
  email: text('email'),
  nationalId: text('national_id'),
  position: text('position').notNull(),
  salary: real('salary').notNull(),
  hireDate: text('hire_date').notNull(),
  notes: text('notes')
})

// أرصدة العملاء (Customer Balances)
export const customerBalances = sqliteTable('customer_balances', {
  id: integer('id').primaryKey({ autoIncrement: true }),
  customerName: text('customer_name').notNull(),
  phone: text('phone'),
  email: text('email'),
  currentBalance: real('current_balance').notNull().default(0),
  notes: text('notes')
})

// خدمات التنظيف (Cleaning Services)
export const cleaningServices = sqliteTable('cleaning_services', {
  id: integer('id').primaryKey({ autoIncrement: true }),
  serviceDate: text('service_date').notNull(),
  serviceType: text('service_type').notNull(),
  cost: real('cost').notNull(),
  contractorName: text('contractor_name'),
  notes: text('notes')
})

// مصاريف الكهرباء (Electricity Expenses)
export const electricityExpenses = sqliteTable('electricity_expenses', {
  id: integer('id').primaryKey({ autoIncrement: true }),
  billDate: text('bill_date').notNull(),
  amount: real('amount').notNull(),
  meterReading: real('meter_reading'),
  billNumber: text('bill_number'),
  notes: text('notes')
})

// إيرادات إيجار المحلات (Shop Rental Revenue)
export const shopRentalRevenue = sqliteTable('shop_rental_revenue', {
  id: integer('id').primaryKey({ autoIncrement: true }),
  shopNumber: text('shop_number').notNull(),
  tenantName: text('tenant_name').notNull(),
  monthlyRent: real('monthly_rent').notNull(),
  paymentDate: text('payment_date').notNull(),
  notes: text('notes')
})

// المعاملات المالية (Financial Transactions)
export const financialTransactions = sqliteTable('financial_transactions', {
  id: integer('id').primaryKey({ autoIncrement: true }),
  transactionType: text('transaction_type').notNull(), // 'income' or 'expense'
  amount: real('amount').notNull(),
  description: text('description').notNull(),
  category: text('category').notNull(),
  transactionDate: text('transaction_date').notNull(),
  notes: text('notes')
})

// تقارير مالية شهرية (Monthly Financial Reports)
export const monthlyReports = sqliteTable('monthly_reports', {
  id: integer('id').primaryKey({ autoIncrement: true }),
  month: text('month').notNull(), // 'YYYY-MM' format
  totalIncome: real('total_income').notNull().default(0),
  totalExpenses: real('total_expenses').notNull().default(0),
  netProfit: real('net_profit').notNull().default(0),
  notes: text('notes')
})

// Create Zod schemas for validation
export const insertShareholderSchema = createInsertSchema(shareholders).omit({ id: true })
export const insertEmployeeSchema = createInsertSchema(employees).omit({ id: true })
export const insertCustomerBalanceSchema = createInsertSchema(customerBalances).omit({ id: true })
export const insertCleaningServiceSchema = createInsertSchema(cleaningServices).omit({ id: true })
export const insertElectricityExpenseSchema = createInsertSchema(electricityExpenses).omit({ id: true })
export const insertShopRentalRevenueSchema = createInsertSchema(shopRentalRevenue).omit({ id: true })
export const insertFinancialTransactionSchema = createInsertSchema(financialTransactions).omit({ id: true })
export const insertMonthlyReportSchema = createInsertSchema(monthlyReports).omit({ id: true })

// Create TypeScript types
export type InsertShareholder = z.infer<typeof insertShareholderSchema>
export type InsertEmployee = z.infer<typeof insertEmployeeSchema>
export type InsertCustomerBalance = z.infer<typeof insertCustomerBalanceSchema>
export type InsertCleaningService = z.infer<typeof insertCleaningServiceSchema>
export type InsertElectricityExpense = z.infer<typeof insertElectricityExpenseSchema>
export type InsertShopRentalRevenue = z.infer<typeof insertShopRentalRevenueSchema>
export type InsertFinancialTransaction = z.infer<typeof insertFinancialTransactionSchema>
export type InsertMonthlyReport = z.infer<typeof insertMonthlyReportSchema>

export type SelectShareholder = typeof shareholders.$inferSelect
export type SelectEmployee = typeof employees.$inferSelect
export type SelectCustomerBalance = typeof customerBalances.$inferSelect
export type SelectCleaningService = typeof cleaningServices.$inferSelect
export type SelectElectricityExpense = typeof electricityExpenses.$inferSelect
export type SelectShopRentalRevenue = typeof shopRentalRevenue.$inferSelect
export type SelectFinancialTransaction = typeof financialTransactions.$inferSelect
export type SelectMonthlyReport = typeof monthlyReports.$inferSelect