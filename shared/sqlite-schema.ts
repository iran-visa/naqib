import { sql } from "drizzle-orm";
import { sqliteTable, text, integer, real } from "drizzle-orm/sqlite-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

// Shareholders table (سهم‌داران)
export const shareholders = sqliteTable("shareholders", {
  id: text("id").primaryKey().$defaultFn(() => crypto.randomUUID()),
  name: text("name").notNull(), // اسم سهم‌دار
  sharePercentage: real("share_percentage").notNull(), // فیصدی سهم
  recipient: text("recipient"), // شخص دریافت کننده
  dollarAmount: real("dollar_amount"), // مبلغ دالری
  afghaniAmount: real("afghani_amount"), // مبلغ افغانی
  date: text("date"), // تاریخ
  details: text("details"), // تفصیلات
  createdAt: text("created_at").default(sql`CURRENT_TIMESTAMP`),
});

// Customer balances table (باقیات پولی مشتریان)
export const customerBalances = sqliteTable("customer_balances", {
  id: text("id").primaryKey().$defaultFn(() => crypto.randomUUID()),
  tenantName: text("tenant_name").notNull(), // اسم مستاجر
  dollarBalance: real("dollar_balance"), // باقیات از درک دالری
  afghaniBalance: real("afghani_balance"), // باقیات از درک افغانی
  totalBalance: real("total_balance"), // مجموعه باقیات
  details: text("details"), // تفصیلات
  createdAt: text("created_at").default(sql`CURRENT_TIMESTAMP`),
});

// Employees table (کارمندان)
export const employees = sqliteTable("employees", {
  id: text("id").primaryKey().$defaultFn(() => crypto.randomUUID()),
  name: text("name").notNull(), // اسم کارمند
  phone: text("phone"), // شماره موبایل
  position: text("position").notNull(), // وظیفه
  monthlySalaryAfghani: real("monthly_salary_afghani"), // معاش ماهوار افغانی
  date: text("date"), // تاریخ
  summary: text("summary"), // خلاصه
  details: text("details"), // تفصیلات
  receipt: text("receipt"), // درک
  usedBy: text("used_by"), // مصرف شده توسط
  usedAmountAfghani: real("used_amount_afghani"), // مبلغ مصرف شده افغانی
  generalRevenueDeductionAfghani: real("general_revenue_deduction_afghani"), // کسر عواید از عواید عمومی افغانی
  shareholderDeductionAfghani: real("shareholder_deduction_afghani"), // کسر عواید از سهم هر سهم دار افغانی
  notes: text("notes"), // یاد داشت
  remainingAfghani: real("remaining_afghani"), // الباقی افغانی
  createdAt: text("created_at").default(sql`CURRENT_TIMESTAMP`),
});

// Cleaning services table (خدمات صفایی)
export const cleaningServices = sqliteTable("cleaning_services", {
  id: text("id").primaryKey().$defaultFn(() => crypto.randomUUID()),
  tenantName: text("tenant_name").notNull(), // اسم مستاجرین
  shopNumber: text("shop_number").notNull(), // نمبر دکاکین
  serviceMonths: text("service_months"), // خدمات صفایی از ماه های
  totalAmountAfghani: real("total_amount_afghani"), // مبلغ مجموعی افغانی
  details: text("details"), // تفصیلات
  remainingAfghani: real("remaining_afghani"), // الباقی افغانی
  createdAt: text("created_at").default(sql`CURRENT_TIMESTAMP`),
});

// Miscellaneous revenue table (عواید متفرقه)
export const miscellaneousRevenue = sqliteTable("miscellaneous_revenue", {
  id: text("id").primaryKey().$defaultFn(() => crypto.randomUUID()),
  date: text("date"), // تاریخ
  tenantName: text("tenant_name").notNull(), // اسم مستاجرین
  shopNumber: text("shop_number").notNull(), // نمبر دکاکین
  monthlyRentDollar: real("monthly_rent_dollar"), // اصل کرایه دکاکین ماه وار دالری
  monthlyRentAfghani: real("monthly_rent_afghani"), // اصل کرایه دکاکین ماه وار افغانی
  payableDollar: real("payable_dollar"), // مبلغ قابل پرداخت دالری
  payableAfghani: real("payable_afghani"), // مبلغ قابل پرداخت افغانی
  contractDue: text("contract_due"), // معیاد قرار داد
  details: text("details"), // تفصیلات
  currency: text("currency").default("USD"), // نوع ارز
  monthlyPaymentDueDollar: text("monthly_payment_due_dollar"), // معیاد پرداخت ماهوار دالری
  monthlyPaymentDueAfghani: text("monthly_payment_due_afghani"), // معیاد پرداخت ماهوار افغانی
  startDate: text("start_date"), // تاریخ شروع
  endDate: text("end_date"), // تاریخ ختم
  remaining: real("remaining"), // الباقی
  createdAt: text("created_at").default(sql`CURRENT_TIMESTAMP`),
});

// Electricity expenses table (صرفیه برق)
export const electricityExpenses = sqliteTable("electricity_expenses", {
  id: text("id").primaryKey().$defaultFn(() => crypto.randomUUID()),
  tenantName: text("tenant_name").notNull(), // اسم مستاجرین
  shopNumber: text("shop_number").notNull(), // نمبر دکاکین
  previousReading: real("previous_reading"), // صرفیه برق گذشته
  currentReading: real("current_reading"), // صرفیه برق حالیه
  consumedKilowatts: real("consumed_kilowatts"), // کیلووات مصرف شده
  pricePerKilowattAfghani: real("price_per_kilowatt_afghani"), // قیمت فی کیلووات افغانی
  totalAmountAfghani: real("total_amount_afghani"), // مبلغ مجموعی مصرف شده افغانی
  details: text("details"), // تفصیلات
  remainingAfghani: real("remaining_afghani"), // الباقی افغانی
  createdAt: text("created_at").default(sql`CURRENT_TIMESTAMP`),
});

// Shop rental revenue table (عواید کرایه دکاکین)
export const shopRentalRevenue = sqliteTable("shop_rental_revenue", {
  id: text("id").primaryKey().$defaultFn(() => crypto.randomUUID()),
  date: text("date"), // تاریخ
  tenantName: text("tenant_name").notNull(), // اسم مستاجرین
  fatherName: text("father_name"), // ولد / اسم پدر
  shopNumber: text("shop_number").notNull(), // نمبر دکاکین
  phone: text("phone"), // شماره موبایل
  nationalId: text("national_id"), // نمبر تذکره
  monthlyRentDollar: real("monthly_rent_dollar"), // اصل کرایه دکاکین ماه وار دالری
  monthlyRentAfghani: real("monthly_rent_afghani"), // اصل کرایه دکاکین ماه وار افغانی
  totalContractAmount: real("total_contract_amount"), // مجموع مبلغ قرار داد
  advancePayment: real("advance_payment"), // مبلغ پیش پرداخت
  advancePaymentCurrency: text("advance_payment_currency").default("USD"), // ارز پیش پرداخت
  contractMonths: integer("contract_months"), // مدت قرار داد (ماه)
  payableDollar: real("payable_dollar"), // مبلغ قابل پرداخت دالری
  payableAfghani: real("payable_afghani"), // مبلغ قابل پرداخت افغانی
  contractDue: text("contract_due"), // معیاد قرار داد
  details: text("details"), // تفصیلات
  monthlyPaymentDueDollar: text("monthly_payment_due_dollar"), // معیاد پرداخت ماهوار دالری
  monthlyPaymentDueAfghani: text("monthly_payment_due_afghani"), // معیاد پرداخت ماهوار افغانی
  startDate: text("start_date"), // تاریخ شروع
  endDate: text("end_date"), // تاریخ ختم
  remaining: real("remaining"), // الباقی
  createdAt: text("created_at").default(sql`CURRENT_TIMESTAMP`),
});

// Receipts table (رسیدات)
export const receipts = sqliteTable("receipts", {
  id: text("id").primaryKey().$defaultFn(() => crypto.randomUUID()),
  receiptNumber: text("receipt_number").notNull(), // شماره رسید
  date: text("date").notNull(), // تاریخ
  tenantName: text("tenant_name").notNull(), // اسم مستاجر
  shopNumber: text("shop_number"), // نمبر دکان
  paymentType: text("payment_type").notNull(), // نوع پرداخت (کرایه، برق، صفایی)
  amountPaid: real("amount_paid").notNull(), // مبلغ پرداخت شده
  currency: text("currency").notNull().default("USD"), // نوع ارز
  description: text("description"), // توضیحات
  customerBalanceId: text("customer_balance_id"), // ارتباط با باقیات مشتری
  createdAt: text("created_at").default(sql`CURRENT_TIMESTAMP`),
});

// Notes table (یادداشت‌ها)
export const notes = sqliteTable("notes", {
  id: text("id").primaryKey().$defaultFn(() => crypto.randomUUID()),
  date: text("date").notNull(), // تاریخ
  subject: text("subject").notNull(), // موضوع مهم
  content: text("content"), // محتوا
  createdAt: text("created_at").default(sql`CURRENT_TIMESTAMP`),
});

// Expenses table (مصارفات)
export const expenses = sqliteTable("expenses", {
  id: text("id").primaryKey().$defaultFn(() => crypto.randomUUID()),
  date: text("date").notNull(), // تاریخ
  description: text("description").notNull(), // توضیحات مصارف
  amount: text("amount").notNull(), // مبلغ
  currency: text("currency").notNull().default("USD"), // نوع ارز
  expenseType: text("expense_type").notNull(), // نوع مصارف (general/individual)
  shareholderId: text("shareholder_id"), // شناسه سهم‌دار (برای مصارف انفرادی)
  createdAt: text("created_at").default(sql`CURRENT_TIMESTAMP`),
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
}).extend({
  tenantName: z.string().min(1, "نام مستاجر الزامی است"),
  fatherName: z.string().optional(),
  shopNumber: z.string().min(1, "نمبر دکان الزامی است"),
  date: z.string().optional(),
  phone: z.string().optional(),
  nationalId: z.string().optional(),
  monthlyRentDollar: z.string().optional(),
  monthlyRentAfghani: z.string().optional(),
  totalContractAmount: z.string().optional(),
  advancePayment: z.string().optional(),
  advancePaymentCurrency: z.string().default("USD"),
  contractMonths: z.coerce.number().min(1, "مدت قرارداد الزامی است"),
  payableDollar: z.string().optional(),
  payableAfghani: z.string().optional(),
  contractDue: z.string().optional(),
  details: z.string().optional(),
  monthlyPaymentDueDollar: z.string().optional(),
  monthlyPaymentDueAfghani: z.string().optional(),
  startDate: z.string().optional(),
  endDate: z.string().optional(),
  remaining: z.string().optional(),
});

export const insertReceiptsSchema = createInsertSchema(receipts).omit({
  id: true,
  createdAt: true,
}).extend({
  receiptNumber: z.string().min(1, "شماره رسید الزامی است"),
  date: z.string().min(1, "تاریخ الزامی است"),
  tenantName: z.string().min(1, "نام مستاجر الزامی است"),
  shopNumber: z.string().optional(),
  paymentType: z.string().min(1, "نوع پرداخت الزامی است"),
  amountPaid: z.string().min(1, "مبلغ پرداخت الزامی است"),
  currency: z.string().default("USD"),
  description: z.string().optional(),
  customerBalanceId: z.string().optional(),
});

export const insertNotesSchema = createInsertSchema(notes).omit({
  id: true,
  createdAt: true,
}).extend({
  date: z.string().min(1, "تاریخ الزامی است"),
  subject: z.string().min(1, "موضوع الزامی است"),
  content: z.string().optional(),
});

// Revenue distribution history table (تاریخچه تقسیم عواید)
export const revenueDistributionHistory = sqliteTable("revenue_distribution_history", {
  id: text("id").primaryKey().$defaultFn(() => crypto.randomUUID()),
  distributionDate: text("distribution_date").notNull(), // تاریخ تقسیم
  distributionTitle: text("distribution_title").notNull(), // عنوان تقسیم
  shareholderName: text("shareholder_name").notNull(), // نام سهم‌دار
  sharePercentage: real("share_percentage").notNull(), // درصد سهم
  totalRevenueUSD: real("total_revenue_usd"), // کل عواید دلاری
  totalRevenueAFN: real("total_revenue_afn"), // کل عواید افغانی
  receiptRevenueUSD: real("receipt_revenue_usd"), // عواید رسیدات دلاری
  receiptRevenueAFN: real("receipt_revenue_afn"), // عواید رسیدات افغانی
  miscellaneousRevenueUSD: real("miscellaneous_revenue_usd"), // عواید متفرقه دلاری
  miscellaneousRevenueAFN: real("miscellaneous_revenue_afn"), // عواید متفرقه افغانی
  generalExpensesUSD: real("general_expenses_usd"), // مصارف عمومی دلاری
  generalExpensesAFN: real("general_expenses_afn"), // مصارف عمومی افغانی
  individualExpensesUSD: real("individual_expenses_usd"), // مصارف انفرادی دلاری
  individualExpensesAFN: real("individual_expenses_afn"), // مصارف انفرادی افغانی
  finalAmountUSD: real("final_amount_usd"), // مبلغ نهایی دلاری
  finalAmountAFN: real("final_amount_afn"), // مبلغ نهایی افغانی
  createdAt: text("created_at").default(sql`CURRENT_TIMESTAMP`),
});

// Archived tables for historical data
export const archivedReceipts = sqliteTable("archived_receipts", {
  id: text("id").primaryKey().$defaultFn(() => crypto.randomUUID()),
  originalId: text("original_id").notNull(),
  archivePeriod: text("archive_period").notNull(),
  receiptNumber: text("receipt_number").notNull(),
  date: text("date").notNull(),
  tenantName: text("tenant_name").notNull(),
  shopNumber: text("shop_number"),
  paymentType: text("payment_type").notNull(),
  amountPaid: real("amount_paid").notNull(),
  currency: text("currency").default("USD"),
  description: text("description"),
  customerBalanceId: text("customer_balance_id"),
  originalCreatedAt: text("original_created_at"),
  archivedAt: text("archived_at").default(sql`CURRENT_TIMESTAMP`),
});

export const archivedExpenses = sqliteTable("archived_expenses", {
  id: text("id").primaryKey().$defaultFn(() => crypto.randomUUID()),
  originalId: text("original_id").notNull(),
  archivePeriod: text("archive_period").notNull(),
  date: text("date").notNull(),
  description: text("description").notNull(),
  amount: real("amount").notNull(),
  currency: text("currency").default("USD"),
  expenseType: text("expense_type").notNull(),
  shareholderId: text("shareholder_id"),
  originalCreatedAt: text("original_created_at"),
  archivedAt: text("archived_at").default(sql`CURRENT_TIMESTAMP`),
});

export const archivedMiscellaneousRevenue = sqliteTable("archived_miscellaneous_revenue", {
  id: text("id").primaryKey().$defaultFn(() => crypto.randomUUID()),
  originalId: text("original_id").notNull(),
  archivePeriod: text("archive_period").notNull(),
  date: text("date"),
  tenantName: text("tenant_name").notNull(),
  shopNumber: text("shop_number").notNull(),
  currency: text("currency").default("USD"),
  monthlyRentDollar: real("monthly_rent_dollar"),
  monthlyRentAfghani: real("monthly_rent_afghani"),
  payableDollar: real("payable_dollar"),
  payableAfghani: real("payable_afghani"),
  contractDue: text("contract_due"),
  details: text("details"),
  monthlyPaymentDueDollar: text("monthly_payment_due_dollar"),
  monthlyPaymentDueAfghani: text("monthly_payment_due_afghani"),
  startDate: text("start_date"),
  endDate: text("end_date"),
  remaining: real("remaining"),
  originalCreatedAt: text("original_created_at"),
  archivedAt: text("archived_at").default(sql`CURRENT_TIMESTAMP`),
});

export const archivedElectricityExpenses = sqliteTable("archived_electricity_expenses", {
  id: text("id").primaryKey().$defaultFn(() => crypto.randomUUID()),
  originalId: text("original_id").notNull(),
  archivePeriod: text("archive_period").notNull(),
  tenantName: text("tenant_name").notNull(),
  shopNumber: text("shop_number").notNull(),
  previousReading: text("previous_reading"),
  currentReading: text("current_reading"),
  consumedKilowatts: text("consumed_kilowatts"),
  currency: text("currency").default("AFN"),
  pricePerKilowattAfghani: text("price_per_kilowatt_afghani"),
  pricePerKilowattDollar: text("price_per_kilowatt_dollar"),
  totalAmountAfghani: text("total_amount_afghani"),
  totalAmountDollar: text("total_amount_dollar"),
  details: text("details"),
  remainingAfghani: text("remaining_afghani"),
  remainingDollar: text("remaining_dollar"),
  originalCreatedAt: text("original_created_at"),
  archivedAt: text("archived_at").default(sql`CURRENT_TIMESTAMP`),
});

export const archivedCleaningServices = sqliteTable("archived_cleaning_services", {
  id: text("id").primaryKey().$defaultFn(() => crypto.randomUUID()),
  originalId: text("original_id").notNull(),
  archivePeriod: text("archive_period").notNull(),
  tenantName: text("tenant_name").notNull(),
  shopNumber: text("shop_number").notNull(),
  serviceMonths: text("service_months"),
  currency: text("currency").default("AFN"),
  totalAmountAfghani: real("total_amount_afghani"),
  totalAmountDollar: real("total_amount_dollar"),
  details: text("details"),
  remainingAfghani: real("remaining_afghani"),
  remainingDollar: real("remaining_dollar"),
  originalCreatedAt: text("original_created_at"),
  archivedAt: text("archived_at").default(sql`CURRENT_TIMESTAMP`),
});

export const insertExpensesSchema = createInsertSchema(expenses).omit({
  id: true,
  createdAt: true,
}).extend({
  date: z.string().min(1, "تاریخ الزامی است"),
  expenseNumber: z.string().optional(),
  description: z.string().min(1, "توضیحات الزامی است"),
  amount: z.string().min(1, "مبلغ الزامی است"),
  currency: z.string().default("USD"),
  performedBy: z.string().optional(),
  expenseType: z.enum(["general", "individual"], {
    errorMap: () => ({ message: "نوع مصارف باید عمومی یا انفرادی باشد" })
  }),
  shareholderId: z.string().optional(),
});

export const insertRevenueDistributionHistorySchema = createInsertSchema(revenueDistributionHistory).omit({
  id: true,
  createdAt: true,
}).extend({
  distributionDate: z.string().min(1, "تاریخ تقسیم الزامی است"),
  distributionTitle: z.string().min(1, "عنوان تقسیم الزامی است"),
  shareholderName: z.string().min(1, "نام سهم‌دار الزامی است"),
  sharePercentage: z.string().min(1, "درصد سهم الزامی است"),
  totalRevenueUSD: z.string().optional(),
  totalRevenueAFN: z.string().optional(),
  receiptRevenueUSD: z.string().optional(),
  receiptRevenueAFN: z.string().optional(),
  miscellaneousRevenueUSD: z.string().optional(),
  miscellaneousRevenueAFN: z.string().optional(),
  generalExpensesUSD: z.string().optional(),
  generalExpensesAFN: z.string().optional(),
  individualExpensesUSD: z.string().optional(),
  individualExpensesAFN: z.string().optional(),
  finalAmountUSD: z.string().optional(),
  finalAmountAFN: z.string().optional(),
});

// Export types
export type InsertExpenses = z.infer<typeof insertExpensesSchema>;
export type Expenses = typeof expenses.$inferSelect;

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

export type InsertReceipts = z.infer<typeof insertReceiptsSchema>;
export type Receipts = typeof receipts.$inferSelect;

export type InsertNotes = z.infer<typeof insertNotesSchema>;
export type Notes = typeof notes.$inferSelect;

export type InsertRevenueDistributionHistory = z.infer<typeof insertRevenueDistributionHistorySchema>;
export type RevenueDistributionHistory = typeof revenueDistributionHistory.$inferSelect;