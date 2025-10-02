import { sql } from "drizzle-orm";
import { pgTable, text, varchar, numeric, integer, timestamp } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

// Shareholders table (سهم‌داران)
export const shareholders = pgTable("shareholders", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  name: text("name").notNull(), // اسم سهم‌دار
  sharePercentage: numeric("share_percentage", { precision: 5, scale: 2 }).notNull(), // فیصدی سهم
  recipient: text("recipient"), // شخص دریافت کننده
  dollarAmount: numeric("dollar_amount", { precision: 15, scale: 2 }), // مبلغ دالری
  afghaniAmount: numeric("afghani_amount", { precision: 15, scale: 2 }), // مبلغ افغانی
  date: text("date"), // تاریخ
  details: text("details"), // تفصیلات
  createdAt: timestamp("created_at").defaultNow(),
});

// Customer balances table (باقیات پولی مشتریان)
export const customerBalances = pgTable("customer_balances", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  tenantName: text("tenant_name").notNull(), // اسم مستاجر
  dollarBalance: numeric("dollar_balance", { precision: 15, scale: 2 }), // باقیات از درک دالری
  afghaniBalance: numeric("afghani_balance", { precision: 15, scale: 2 }), // باقیات از درک افغانی
  totalBalance: numeric("total_balance", { precision: 15, scale: 2 }), // مجموعه باقیات
  details: text("details"), // تفصیلات
  createdAt: timestamp("created_at").defaultNow(),
});

// Employees table (کارمندان)
export const employees = pgTable("employees", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  name: text("name").notNull(), // اسم کارمند
  position: text("position").notNull(), // وظیفه
  monthlySalary: numeric("monthly_salary", { precision: 15, scale: 2 }), // معاش ماهوار
  date: text("date"), // تاریخ
  details: text("details"), // تفصیلات
  receipt: text("receipt"), // درک
  usedBy: text("used_by"), // مصرف شده توسط
  usedAmount: numeric("used_amount", { precision: 15, scale: 2 }), // مبلغ مصرف شده
  generalRevenueDeduction: numeric("general_revenue_deduction", { precision: 15, scale: 2 }), // کسر عواید از عواید عمومی
  shareholderDeduction: numeric("shareholder_deduction", { precision: 15, scale: 2 }), // کسر عواید از سهم هر سهم دار
  notes: text("notes"), // یاد داشت
  remaining: numeric("remaining", { precision: 15, scale: 2 }), // الباقی
  createdAt: timestamp("created_at").defaultNow(),
});

// Cleaning services table (خدمات صفایی)
export const cleaningServices = pgTable("cleaning_services", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  tenantName: text("tenant_name").notNull(), // اسم مستاجرین
  shopNumber: text("shop_number").notNull(), // نمبر دکاکین
  serviceMonths: text("service_months"), // خدمات صفایی از ماه های
  totalAmount: numeric("total_amount", { precision: 15, scale: 2 }), // مبلغ مجموعی
  details: text("details"), // تفصیلات
  remaining: numeric("remaining", { precision: 15, scale: 2 }), // الباقی
  createdAt: timestamp("created_at").defaultNow(),
});

// Miscellaneous revenue table (عواید متفرقه)
export const miscellaneousRevenue = pgTable("miscellaneous_revenue", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  date: text("date"), // تاریخ
  tenantName: text("tenant_name").notNull(), // اسم مستاجرین
  shopNumber: text("shop_number").notNull(), // نمبر دکاکین
  monthlyRentDollar: numeric("monthly_rent_dollar", { precision: 15, scale: 2 }), // اصل کرایه دکاکین ماه وار دالری
  monthlyRentAfghani: numeric("monthly_rent_afghani", { precision: 15, scale: 2 }), // اصل کرایه دکاکین ماه وار افغانی
  payableDollar: numeric("payable_dollar", { precision: 15, scale: 2 }), // مبلغ قابل پرداخت دالری
  payableAfghani: numeric("payable_afghani", { precision: 15, scale: 2 }), // مبلغ قابل پرداخت افغانی
  contractDue: text("contract_due"), // معیاد قرار داد
  details: text("details"), // تفصیلات
  monthlyPaymentDueDollar: text("monthly_payment_due_dollar"), // معیاد پرداخت ماهوار دالری
  monthlyPaymentDueAfghani: text("monthly_payment_due_afghani"), // معیاد پرداخت ماهوار افغانی
  startDate: text("start_date"), // تاریخ شروع
  endDate: text("end_date"), // تاریخ ختم
  remaining: numeric("remaining", { precision: 15, scale: 2 }), // الباقی
  createdAt: timestamp("created_at").defaultNow(),
});

// Electricity expenses table (صرفیه برق)
export const electricityExpenses = pgTable("electricity_expenses", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  tenantName: text("tenant_name").notNull(), // اسم مستاجرین
  shopNumber: text("shop_number").notNull(), // نمبر دکاکین
  previousReading: numeric("previous_reading", { precision: 10, scale: 2 }), // صرفیه برق گذشته
  currentReading: numeric("current_reading", { precision: 10, scale: 2 }), // صرفیه برق حالیه
  consumedKilowatts: numeric("consumed_kilowatts", { precision: 10, scale: 2 }), // کیلووات مصرف شده
  pricePerKilowatt: numeric("price_per_kilowatt", { precision: 10, scale: 2 }), // قیمت فی کیلووات
  totalAmount: numeric("total_amount", { precision: 15, scale: 2 }), // مبلغ مجموعی مصرف شده
  details: text("details"), // تفصیلات
  remaining: numeric("remaining", { precision: 15, scale: 2 }), // الباقی
  createdAt: timestamp("created_at").defaultNow(),
});

// Shop rental revenue table (عواید کرایه دکاکین)
export const shopRentalRevenue = pgTable("shop_rental_revenue", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  date: text("date"), // تاریخ
  tenantName: text("tenant_name").notNull(), // اسم مستاجرین
  shopNumber: text("shop_number").notNull(), // نمبر دکاکین
  monthlyRentDollar: numeric("monthly_rent_dollar", { precision: 15, scale: 2 }), // اصل کرایه دکاکین ماه وار دالری
  monthlyRentAfghani: numeric("monthly_rent_afghani", { precision: 15, scale: 2 }), // اصل کرایه دکاکین ماه وار افغانی
  payableDollar: numeric("payable_dollar", { precision: 15, scale: 2 }), // مبلغ قابل پرداخت دالری
  payableAfghani: numeric("payable_afghani", { precision: 15, scale: 2 }), // مبلغ قابل پرداخت افغانی
  contractDue: text("contract_due"), // معیاد قرار داد
  details: text("details"), // تفصیلات
  monthlyPaymentDueDollar: text("monthly_payment_due_dollar"), // معیاد پرداخت ماهوار دالری
  monthlyPaymentDueAfghani: text("monthly_payment_due_afghani"), // معیاد پرداخت ماهوار افغانی
  startDate: text("start_date"), // تاریخ شروع
  endDate: text("end_date"), // تاریخ ختم
  remaining: numeric("remaining", { precision: 15, scale: 2 }), // الباقی
  createdAt: timestamp("created_at").defaultNow(),
});

// Revenue and expense distribution table (تقسیم‌بندی عواید و مصارفات)
export const revenueDistribution = pgTable("revenue_distribution", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  shareholderName: text("shareholder_name").notNull(), // اسم سهم‌دار
  sharePercentage: numeric("share_percentage", { precision: 5, scale: 2 }).notNull(), // فیصدی سهم
  revenueDollar: numeric("revenue_dollar", { precision: 15, scale: 2 }), // مبلغ عواید دالری
  revenueAfghani: numeric("revenue_afghani", { precision: 15, scale: 2 }), // مبلغ عواید افغانی
  expenseDollar: numeric("expense_dollar", { precision: 15, scale: 2 }), // مبلغ مصارف دالری
  expenseAfghani: numeric("expense_afghani", { precision: 15, scale: 2 }), // مبلغ مصارف افغانی
  finalDollar: numeric("final_dollar", { precision: 15, scale: 2 }), // مبلغ نهایی دالری
  finalAfghani: numeric("final_afghani", { precision: 15, scale: 2 }), // مبلغ نهایی افغانی
  remaining: numeric("remaining", { precision: 15, scale: 2 }), // الباقی
  createdAt: timestamp("created_at").defaultNow(),
});

// Create insert schemas with proper string defaults
export const insertShareholderSchema = createInsertSchema(shareholders).omit({
  id: true,
  createdAt: true,
}).extend({
  name: z.string().min(1, "نام سهم‌دار الزامی است"),
  sharePercentage: z.string().min(1, "درصد سهم الزامی است"),
  recipient: z.string().optional(),
  dollarAmount: z.string().optional(),
  afghaniAmount: z.string().optional(),
  date: z.string().optional(),
  details: z.string().optional(),
});

export const insertCustomerBalanceSchema = createInsertSchema(customerBalances).omit({
  id: true,
  createdAt: true,
}).extend({
  tenantName: z.string().min(1, "نام مستاجر الزامی است"),
  dollarBalance: z.string().optional(),
  afghaniBalance: z.string().optional(),
  totalBalance: z.string().optional(),
  details: z.string().optional(),
});

export const insertEmployeeSchema = createInsertSchema(employees).omit({
  id: true,
  createdAt: true,
});

export const insertCleaningServiceSchema = createInsertSchema(cleaningServices).omit({
  id: true,
  createdAt: true,
});

export const insertMiscellaneousRevenueSchema = createInsertSchema(miscellaneousRevenue).omit({
  id: true,
  createdAt: true,
});

export const insertElectricityExpenseSchema = createInsertSchema(electricityExpenses).omit({
  id: true,
  createdAt: true,
});

export const insertShopRentalRevenueSchema = createInsertSchema(shopRentalRevenue).omit({
  id: true,
  createdAt: true,
});

export const insertRevenueDistributionSchema = createInsertSchema(revenueDistribution).omit({
  id: true,
  createdAt: true,
});

// Export types
export type InsertShareholder = z.infer<typeof insertShareholderSchema>;
export type Shareholder = typeof shareholders.$inferSelect;

export type InsertCustomerBalance = z.infer<typeof insertCustomerBalanceSchema>;
export type CustomerBalance = typeof customerBalances.$inferSelect;

export type InsertEmployee = z.infer<typeof insertEmployeeSchema>;
export type Employee = typeof employees.$inferSelect;

export type InsertCleaningService = z.infer<typeof insertCleaningServiceSchema>;
export type CleaningService = typeof cleaningServices.$inferSelect;

export type InsertMiscellaneousRevenue = z.infer<typeof insertMiscellaneousRevenueSchema>;
export type MiscellaneousRevenue = typeof miscellaneousRevenue.$inferSelect;

export type InsertElectricityExpense = z.infer<typeof insertElectricityExpenseSchema>;
export type ElectricityExpense = typeof electricityExpenses.$inferSelect;

export type InsertShopRentalRevenue = z.infer<typeof insertShopRentalRevenueSchema>;
export type ShopRentalRevenue = typeof shopRentalRevenue.$inferSelect;

export type InsertRevenueDistribution = z.infer<typeof insertRevenueDistributionSchema>;
export type RevenueDistribution = typeof revenueDistribution.$inferSelect;

// Remove old user schemas as they're not needed for this business app
export const users = pgTable("users", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  username: text("username").notNull().unique(),
  password: text("password").notNull(),
});

export const insertUserSchema = createInsertSchema(users).pick({
  username: true,
  password: true,
});

export type InsertUser = z.infer<typeof insertUserSchema>;
export type User = typeof users.$inferSelect;