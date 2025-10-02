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
  phone: text("phone"), // شماره موبایل
  position: text("position").notNull(), // وظیفه
  monthlySalaryAfghani: numeric("monthly_salary_afghani", { precision: 15, scale: 2 }), // معاش ماهوار افغانی
  date: text("date"), // تاریخ
  summary: text("summary"), // خلاصه
  details: text("details"), // تفصیلات
  receipt: text("receipt"), // درک
  usedBy: text("used_by"), // مصرف شده توسط
  usedAmountAfghani: numeric("used_amount_afghani", { precision: 15, scale: 2 }), // مبلغ مصرف شده افغانی
  generalRevenueDeductionAfghani: numeric("general_revenue_deduction_afghani", { precision: 15, scale: 2 }), // کسر عواید از عواید عمومی افغانی
  shareholderDeductionAfghani: numeric("shareholder_deduction_afghani", { precision: 15, scale: 2 }), // کسر عواید از سهم هر سهم دار افغانی
  notes: text("notes"), // یاد داشت
  remainingAfghani: numeric("remaining_afghani", { precision: 15, scale: 2 }), // الباقی افغانی
  createdAt: timestamp("created_at").defaultNow(),
});

// Cleaning services table (خدمات صفایی)
export const cleaningServices = pgTable("cleaning_services", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  tenantName: text("tenant_name").notNull(), // اسم مستاجرین
  shopNumber: text("shop_number").notNull(), // نمبر دکاکین
  serviceMonths: text("service_months"), // خدمات صفایی از ماه های
  currency: text("currency").notNull().default("AFN"), // نوع ارز (USD = دالری، AFN = افغانی)
  totalAmountAfghani: numeric("total_amount_afghani", { precision: 15, scale: 2 }), // مبلغ مجموعی افغانی
  totalAmountDollar: numeric("total_amount_dollar", { precision: 15, scale: 2 }), // مبلغ مجموعی دالری
  details: text("details"), // تفصیلات
  remainingAfghani: numeric("remaining_afghani", { precision: 15, scale: 2 }), // الباقی افغانی
  remainingDollar: numeric("remaining_dollar", { precision: 15, scale: 2 }), // الباقی دالری
  createdAt: timestamp("created_at").defaultNow(),
});

// Miscellaneous revenue table (عواید متفرقه)
export const miscellaneousRevenue = pgTable("miscellaneous_revenue", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  date: text("date"), // تاریخ
  tenantName: text("tenant_name").notNull(), // اسم مستاجرین
  shopNumber: text("shop_number").notNull(), // نمبر دکاکین
  currency: text("currency").notNull().default("USD"), // نوع ارز (USD = دالری، AFN = افغانی)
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
  currency: text("currency").notNull().default("AFN"), // نوع ارز (USD = دالری، AFN = افغانی)
  pricePerKilowattAfghani: numeric("price_per_kilowatt_afghani", { precision: 10, scale: 2 }), // قیمت فی کیلووات افغانی
  pricePerKilowattDollar: numeric("price_per_kilowatt_dollar", { precision: 10, scale: 2 }), // قیمت فی کیلووات دالری
  totalAmountAfghani: numeric("total_amount_afghani", { precision: 15, scale: 2 }), // مبلغ مجموعی مصرف شده افغانی
  totalAmountDollar: numeric("total_amount_dollar", { precision: 15, scale: 2 }), // مبلغ مجموعی مصرف شده دالری
  details: text("details"), // تفصیلات
  remainingAfghani: numeric("remaining_afghani", { precision: 15, scale: 2 }), // الباقی افغانی
  remainingDollar: numeric("remaining_dollar", { precision: 15, scale: 2 }), // الباقی دالری
  createdAt: timestamp("created_at").defaultNow(),
});

// Shop rental revenue table (عواید کرایه دکاکین)
export const shopRentalRevenue = pgTable("shop_rental_revenue", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  date: text("date"), // تاریخ
  tenantName: text("tenant_name").notNull(), // اسم مستاجرین
  fatherName: text("father_name"), // نام پدر
  shopNumber: text("shop_number").notNull(), // نمبر دکاکین
  phone: text("phone"), // شماره موبایل
  nationalId: text("national_id"), // نمبر تذکره
  currency: text("currency").notNull().default("USD"), // نوع ارز (USD = دالری، AFN = افغانی)
  monthlyRentDollar: numeric("monthly_rent_dollar", { precision: 15, scale: 2 }), // اصل کرایه دکاکین ماه وار دالری
  monthlyRentAfghani: numeric("monthly_rent_afghani", { precision: 15, scale: 2 }), // اصل کرایه دکاکین ماه وار افغانی
  totalContractAmount: numeric("total_contract_amount", { precision: 15, scale: 2 }), // مجموع مبلغ قرار داد
  advancePayment: numeric("advance_payment", { precision: 15, scale: 2 }), // مبلغ پیش پرداخت
  advancePaymentCurrency: text("advance_payment_currency").default("USD"), // نوع ارز پیش پرداخت
  contractMonths: integer("contract_months"), // مدت قرار داد (ماه)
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
}).extend({
  tenantName: z.string().min(1, "نام مستاجر الزامی است"),
  shopNumber: z.string().min(1, "نمبر دکان الزامی است"),
  currency: z.enum(["USD", "AFN"], {
    required_error: "انتخاب نوع ارز الزامی است",
    invalid_type_error: "نوع ارز باید دالری (USD) یا افغانی (AFN) باشد"
  }).default("AFN"),
  serviceMonths: z.string().optional(),
  totalAmountAfghani: z.string().optional(),
  totalAmountDollar: z.string().optional(),
  details: z.string().optional(),
  remainingAfghani: z.string().optional(),
  remainingDollar: z.string().optional(),
});

export const insertMiscellaneousRevenueSchema = createInsertSchema(miscellaneousRevenue).omit({
  id: true,
  createdAt: true,
}).extend({
  tenantName: z.string().min(1, "نام مستاجر الزامی است"),
  shopNumber: z.string().min(1, "نمبر دکان الزامی است"),
  currency: z.enum(["USD", "AFN"], {
    required_error: "انتخاب نوع ارز الزامی است",
    invalid_type_error: "نوع ارز باید دالری (USD) یا افغانی (AFN) باشد"
  }).default("USD"),
  date: z.string().optional(),
  monthlyRentDollar: z.string().optional(),
  monthlyRentAfghani: z.string().optional(),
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

export const insertElectricityExpenseSchema = createInsertSchema(electricityExpenses).omit({
  id: true,
  createdAt: true,
}).extend({
  tenantName: z.string().min(1, "نام مستاجر الزامی است"),
  shopNumber: z.string().min(1, "نمبر دکان الزامی است"),
  currency: z.enum(["USD", "AFN"], {
    required_error: "انتخاب نوع ارز الزامی است",
    invalid_type_error: "نوع ارز باید دالری (USD) یا افغانی (AFN) باشد"
  }).default("AFN"),
  previousReading: z.string().optional(),
  currentReading: z.string().optional(),
  consumedKilowatts: z.string().optional(),
  pricePerKilowattAfghani: z.string().optional(),
  pricePerKilowattDollar: z.string().optional(),
  totalAmountAfghani: z.string().optional(),
  totalAmountDollar: z.string().optional(),
  details: z.string().optional(),
  remainingAfghani: z.string().optional(),
  remainingDollar: z.string().optional(),
});

export const insertShopRentalRevenueSchema = createInsertSchema(shopRentalRevenue).omit({
  id: true,
  createdAt: true,
}).extend({
  tenantName: z.string().min(1, "نام مستاجر الزامی است"),
  fatherName: z.string().optional(),
  shopNumber: z.string().min(1, "نمبر دکان الزامی است"),
  currency: z.enum(["USD", "AFN"], {
    required_error: "انتخاب نوع ارز الزامی است",
    invalid_type_error: "نوع ارز باید دالری (USD) یا افغانی (AFN) باشد"
  }).default("USD"),
  date: z.string().optional(),
  phone: z.string().optional(),
  nationalId: z.string().optional(),
  monthlyRentDollar: z.string().optional(),
  monthlyRentAfghani: z.string().optional(),
  totalContractAmount: z.string().optional(),
  advancePayment: z.string().optional(),
  advancePaymentCurrency: z.enum(["USD", "AFN"]).default("USD"),
  contractMonths: z.string().min(1, "مدت قرارداد الزامی است"),
  payableDollar: z.string().optional(),
  payableAfghani: z.string().optional(),
  contractDue: z.string().optional(),
  details: z.string().optional(),
  monthlyPaymentDueDollar: z.string().optional(),
  monthlyPaymentDueAfghani: z.string().optional(),
  startDate: z.string().optional(),
  endDate: z.string().optional(),
  remaining: z.string().optional(),
}).refine((data) => {
  if (data.currency === "USD") {
    return data.monthlyRentDollar && parseFloat(data.monthlyRentDollar) > 0;
  } else if (data.currency === "AFN") {
    return data.monthlyRentAfghani && parseFloat(data.monthlyRentAfghani) > 0;
  }
  return false;
}, {
  message: "کرایه ماهوار مطابق با نوع ارز انتخابی الزامی است",
  path: ["monthlyRentDollar", "monthlyRentAfghani"]
});

export const insertRevenueDistributionSchema = createInsertSchema(revenueDistribution).omit({
  id: true,
  createdAt: true,
});

// Receipts table (رسیدات)
export const receipts = pgTable("receipts", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  receiptNumber: text("receipt_number").notNull(), // شماره رسید
  date: text("date").notNull(), // تاریخ
  tenantName: text("tenant_name").notNull(), // اسم مستاجر
  shopNumber: text("shop_number"), // نمبر دکان
  paymentType: text("payment_type").notNull(), // نوع پرداخت (کرایه، برق، صفایی)
  amountPaid: numeric("amount_paid", { precision: 15, scale: 2 }).notNull(), // مبلغ پرداخت شده
  currency: text("currency").notNull().default("USD"), // نوع ارز
  description: text("description"), // توضیحات
  customerBalanceId: text("customer_balance_id"), // ارتباط با باقیات مشتری
  createdAt: timestamp("created_at").defaultNow(),
});

// Notes table (یادداشت‌ها)
export const notes = pgTable("notes", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  date: text("date").notNull(), // تاریخ
  subject: text("subject").notNull(), // موضوع مهم
  content: text("content"), // محتوا
  createdAt: timestamp("created_at").defaultNow(),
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

// Expenses table (مصارفات)
export const expenses = pgTable("expenses", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  date: text("date").notNull(), // تاریخ
  description: text("description").notNull(), // توضیحات مصارف
  amount: numeric("amount", { precision: 15, scale: 2 }).notNull(), // مبلغ
  currency: text("currency").notNull().default("USD"), // نوع ارز
  expenseType: text("expense_type").notNull(), // نوع مصارف (general/individual)
  shareholderId: text("shareholder_id"), // شناسه سهم‌دار (برای مصارف انفرادی)
  createdAt: timestamp("created_at").defaultNow(),
});

export const insertExpensesSchema = createInsertSchema(expenses).omit({
  id: true,
  createdAt: true,
}).extend({
  date: z.string().min(1, "تاریخ الزامی است"),
  description: z.string().min(1, "توضیحات الزامی است"),
  amount: z.string().min(1, "مبلغ الزامی است"),
  currency: z.enum(["USD", "AFN"]).default("USD"),
  expenseType: z.enum(["general", "individual"], {
    errorMap: () => ({ message: "نوع مصارف باید عمومی یا انفرادی باشد" })
  }),
  shareholderId: z.string().optional(),
});

// Revenue Distribution History table (تاریخچه تقسیم‌بندی عواید)
export const revenueDistributionHistory = pgTable("revenue_distribution_history", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  distributionDate: text("distribution_date").notNull(), // تاریخ تقسیم
  distributionTitle: text("distribution_title").notNull(), // عنوان دوره
  shareholderName: text("shareholder_name").notNull(), // نام سهم‌دار
  sharePercentage: text("share_percentage").notNull(), // درصد سهم
  totalRevenueUSD: text("total_revenue_usd"), // کل عواید دلاری
  totalRevenueAFN: text("total_revenue_afn"), // کل عواید افغانی
  receiptRevenueUSD: text("receipt_revenue_usd"), // عواید رسیدات دلاری
  receiptRevenueAFN: text("receipt_revenue_afn"), // عواید رسیدات افغانی
  miscellaneousRevenueUSD: text("miscellaneous_revenue_usd"), // عواید متفرقه دلاری
  miscellaneousRevenueAFN: text("miscellaneous_revenue_afn"), // عواید متفرقه افغانی
  generalExpensesUSD: text("general_expenses_usd"), // مصارف عمومی دلاری
  generalExpensesAFN: text("general_expenses_afn"), // مصارف عمومی افغانی
  individualExpensesUSD: text("individual_expenses_usd"), // مصارف فردی دلاری
  individualExpensesAFN: text("individual_expenses_afn"), // مصارف فردی افغانی
  totalExpenseUSD: text("total_expense_usd"), // کل مصارف دلاری
  totalExpenseAFN: text("total_expense_afn"), // کل مصارف افغانی
  finalAmountUSD: text("final_amount_usd"), // مبلغ نهایی دلاری
  finalAmountAFN: text("final_amount_afn"), // مبلغ نهایی افغانی
  createdAt: timestamp("created_at").defaultNow(),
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

export type InsertRevenueDistribution = z.infer<typeof insertRevenueDistributionSchema>;
export type RevenueDistribution = typeof revenueDistribution.$inferSelect;

export type InsertReceipts = z.infer<typeof insertReceiptsSchema>;
export type Receipts = typeof receipts.$inferSelect;

export type InsertNotes = z.infer<typeof insertNotesSchema>;
export type Notes = typeof notes.$inferSelect;

// Archive tables for data transfer functionality
export const archivedReceipts = pgTable("archived_receipts", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  originalId: varchar("original_id").notNull(), // ID of original record
  archivePeriod: text("archive_period").notNull(), // e.g., "2024-Q1", "2024-January"
  receiptNumber: text("receipt_number").notNull(),
  date: text("date").notNull(),
  tenantName: text("tenant_name").notNull(),
  shopNumber: text("shop_number"),
  paymentType: text("payment_type").notNull(),
  amountPaid: numeric("amount_paid", { precision: 15, scale: 2 }).notNull(),
  currency: text("currency").notNull().default("USD"),
  description: text("description"),
  customerBalanceId: text("customer_balance_id"),
  archivedAt: timestamp("archived_at").defaultNow(),
  originalCreatedAt: timestamp("original_created_at"),
});

export const archivedExpenses = pgTable("archived_expenses", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  originalId: varchar("original_id").notNull(),
  archivePeriod: text("archive_period").notNull(),
  date: text("date").notNull(),
  description: text("description").notNull(),
  amount: numeric("amount", { precision: 15, scale: 2 }).notNull(),
  currency: text("currency").notNull().default("USD"),
  expenseType: text("expense_type").notNull(),
  shareholderId: text("shareholder_id"),
  archivedAt: timestamp("archived_at").defaultNow(),
  originalCreatedAt: timestamp("original_created_at"),
});

export const archivedMiscellaneousRevenue = pgTable("archived_miscellaneous_revenue", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  originalId: varchar("original_id").notNull(),
  archivePeriod: text("archive_period").notNull(),
  date: text("date"),
  tenantName: text("tenant_name").notNull(),
  shopNumber: text("shop_number").notNull(),
  currency: text("currency").notNull().default("USD"),
  monthlyRentDollar: numeric("monthly_rent_dollar", { precision: 15, scale: 2 }),
  monthlyRentAfghani: numeric("monthly_rent_afghani", { precision: 15, scale: 2 }),
  payableDollar: numeric("payable_dollar", { precision: 15, scale: 2 }),
  payableAfghani: numeric("payable_afghani", { precision: 15, scale: 2 }),
  contractDue: text("contract_due"),
  details: text("details"),
  monthlyPaymentDueDollar: text("monthly_payment_due_dollar"),
  monthlyPaymentDueAfghani: text("monthly_payment_due_afghani"),
  startDate: text("start_date"),
  endDate: text("end_date"),
  remaining: numeric("remaining", { precision: 15, scale: 2 }),
  archivedAt: timestamp("archived_at").defaultNow(),
  originalCreatedAt: timestamp("original_created_at"),
});

export const archivedElectricityExpenses = pgTable("archived_electricity_expenses", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  originalId: varchar("original_id").notNull(),
  archivePeriod: text("archive_period").notNull(),
  tenantName: text("tenant_name").notNull(),
  shopNumber: text("shop_number").notNull(),
  previousReading: numeric("previous_reading", { precision: 10, scale: 2 }),
  currentReading: numeric("current_reading", { precision: 10, scale: 2 }),
  consumedKilowatts: numeric("consumed_kilowatts", { precision: 10, scale: 2 }),
  currency: text("currency").notNull().default("AFN"),
  pricePerKilowattAfghani: numeric("price_per_kilowatt_afghani", { precision: 10, scale: 2 }),
  pricePerKilowattDollar: numeric("price_per_kilowatt_dollar", { precision: 10, scale: 2 }),
  totalAmountAfghani: numeric("total_amount_afghani", { precision: 15, scale: 2 }),
  totalAmountDollar: numeric("total_amount_dollar", { precision: 15, scale: 2 }),
  details: text("details"),
  remainingAfghani: numeric("remaining_afghani", { precision: 15, scale: 2 }),
  remainingDollar: numeric("remaining_dollar", { precision: 15, scale: 2 }),
  archivedAt: timestamp("archived_at").defaultNow(),
  originalCreatedAt: timestamp("original_created_at"),
});

export const archivedCleaningServices = pgTable("archived_cleaning_services", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  originalId: varchar("original_id").notNull(),
  archivePeriod: text("archive_period").notNull(),
  tenantName: text("tenant_name").notNull(),
  shopNumber: text("shop_number").notNull(),
  serviceMonths: text("service_months"),
  currency: text("currency").notNull().default("AFN"),
  totalAmountAfghani: numeric("total_amount_afghani", { precision: 15, scale: 2 }),
  totalAmountDollar: numeric("total_amount_dollar", { precision: 15, scale: 2 }),
  details: text("details"),
  remainingAfghani: numeric("remaining_afghani", { precision: 15, scale: 2 }),
  remainingDollar: numeric("remaining_dollar", { precision: 15, scale: 2 }),
  archivedAt: timestamp("archived_at").defaultNow(),
  originalCreatedAt: timestamp("original_created_at"),
});

// Archive types
export type ArchivedReceipts = typeof archivedReceipts.$inferSelect;
export type ArchivedExpenses = typeof archivedExpenses.$inferSelect;
export type ArchivedMiscellaneousRevenue = typeof archivedMiscellaneousRevenue.$inferSelect;
export type ArchivedElectricityExpenses = typeof archivedElectricityExpenses.$inferSelect;
export type ArchivedCleaningServices = typeof archivedCleaningServices.$inferSelect;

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