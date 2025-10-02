var __defProp = Object.defineProperty;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __esm = (fn, res) => function __init() {
  return fn && (res = (0, fn[__getOwnPropNames(fn)[0]])(fn = 0)), res;
};
var __export = (target, all) => {
  for (var name in all)
    __defProp(target, name, { get: all[name], enumerable: true });
};

// shared/schema.ts
var schema_exports = {};
__export(schema_exports, {
  archivedCleaningServices: () => archivedCleaningServices,
  archivedElectricityExpenses: () => archivedElectricityExpenses,
  archivedExpenses: () => archivedExpenses,
  archivedMiscellaneousRevenue: () => archivedMiscellaneousRevenue,
  archivedReceipts: () => archivedReceipts,
  cleaningServices: () => cleaningServices,
  customerBalances: () => customerBalances,
  electricityExpenses: () => electricityExpenses,
  employees: () => employees,
  expenses: () => expenses,
  insertCleaningServiceSchema: () => insertCleaningServiceSchema,
  insertCustomerBalanceSchema: () => insertCustomerBalanceSchema,
  insertElectricityExpenseSchema: () => insertElectricityExpenseSchema,
  insertEmployeeSchema: () => insertEmployeeSchema,
  insertExpensesSchema: () => insertExpensesSchema,
  insertMiscellaneousRevenueSchema: () => insertMiscellaneousRevenueSchema,
  insertNotesSchema: () => insertNotesSchema,
  insertReceiptsSchema: () => insertReceiptsSchema,
  insertRevenueDistributionSchema: () => insertRevenueDistributionSchema,
  insertShareholderSchema: () => insertShareholderSchema,
  insertShopRentalRevenueSchema: () => insertShopRentalRevenueSchema,
  insertUserSchema: () => insertUserSchema,
  miscellaneousRevenue: () => miscellaneousRevenue,
  notes: () => notes,
  receipts: () => receipts,
  revenueDistribution: () => revenueDistribution,
  revenueDistributionHistory: () => revenueDistributionHistory,
  shareholders: () => shareholders,
  shopRentalRevenue: () => shopRentalRevenue,
  users: () => users
});
import { sql } from "drizzle-orm";
import { pgTable, text, varchar, numeric, integer, timestamp } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";
var shareholders, customerBalances, employees, cleaningServices, miscellaneousRevenue, electricityExpenses, shopRentalRevenue, revenueDistribution, insertShareholderSchema, insertCustomerBalanceSchema, insertEmployeeSchema, insertCleaningServiceSchema, insertMiscellaneousRevenueSchema, insertElectricityExpenseSchema, insertShopRentalRevenueSchema, insertRevenueDistributionSchema, receipts, notes, insertReceiptsSchema, insertNotesSchema, expenses, insertExpensesSchema, revenueDistributionHistory, archivedReceipts, archivedExpenses, archivedMiscellaneousRevenue, archivedElectricityExpenses, archivedCleaningServices, users, insertUserSchema;
var init_schema = __esm({
  "shared/schema.ts"() {
    "use strict";
    shareholders = pgTable("shareholders", {
      id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
      name: text("name").notNull(),
      // اسم سهم‌دار
      sharePercentage: numeric("share_percentage", { precision: 5, scale: 2 }).notNull(),
      // فیصدی سهم
      recipient: text("recipient"),
      // شخص دریافت کننده
      dollarAmount: numeric("dollar_amount", { precision: 15, scale: 2 }),
      // مبلغ دالری
      afghaniAmount: numeric("afghani_amount", { precision: 15, scale: 2 }),
      // مبلغ افغانی
      date: text("date"),
      // تاریخ
      details: text("details"),
      // تفصیلات
      createdAt: timestamp("created_at").defaultNow()
    });
    customerBalances = pgTable("customer_balances", {
      id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
      tenantName: text("tenant_name").notNull(),
      // اسم مستاجر
      dollarBalance: numeric("dollar_balance", { precision: 15, scale: 2 }),
      // باقیات از درک دالری
      afghaniBalance: numeric("afghani_balance", { precision: 15, scale: 2 }),
      // باقیات از درک افغانی
      totalBalance: numeric("total_balance", { precision: 15, scale: 2 }),
      // مجموعه باقیات
      details: text("details"),
      // تفصیلات
      createdAt: timestamp("created_at").defaultNow()
    });
    employees = pgTable("employees", {
      id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
      name: text("name").notNull(),
      // اسم کارمند
      phone: text("phone"),
      // شماره موبایل
      position: text("position").notNull(),
      // وظیفه
      monthlySalaryAfghani: numeric("monthly_salary_afghani", { precision: 15, scale: 2 }),
      // معاش ماهوار افغانی
      date: text("date"),
      // تاریخ
      summary: text("summary"),
      // خلاصه
      details: text("details"),
      // تفصیلات
      receipt: text("receipt"),
      // درک
      usedBy: text("used_by"),
      // مصرف شده توسط
      usedAmountAfghani: numeric("used_amount_afghani", { precision: 15, scale: 2 }),
      // مبلغ مصرف شده افغانی
      generalRevenueDeductionAfghani: numeric("general_revenue_deduction_afghani", { precision: 15, scale: 2 }),
      // کسر عواید از عواید عمومی افغانی
      shareholderDeductionAfghani: numeric("shareholder_deduction_afghani", { precision: 15, scale: 2 }),
      // کسر عواید از سهم هر سهم دار افغانی
      notes: text("notes"),
      // یاد داشت
      remainingAfghani: numeric("remaining_afghani", { precision: 15, scale: 2 }),
      // الباقی افغانی
      createdAt: timestamp("created_at").defaultNow()
    });
    cleaningServices = pgTable("cleaning_services", {
      id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
      tenantName: text("tenant_name").notNull(),
      // اسم مستاجرین
      shopNumber: text("shop_number").notNull(),
      // نمبر دکاکین
      serviceMonths: text("service_months"),
      // خدمات صفایی از ماه های
      currency: text("currency").notNull().default("AFN"),
      // نوع ارز (USD = دالری، AFN = افغانی)
      totalAmountAfghani: numeric("total_amount_afghani", { precision: 15, scale: 2 }),
      // مبلغ مجموعی افغانی
      totalAmountDollar: numeric("total_amount_dollar", { precision: 15, scale: 2 }),
      // مبلغ مجموعی دالری
      details: text("details"),
      // تفصیلات
      remainingAfghani: numeric("remaining_afghani", { precision: 15, scale: 2 }),
      // الباقی افغانی
      remainingDollar: numeric("remaining_dollar", { precision: 15, scale: 2 }),
      // الباقی دالری
      createdAt: timestamp("created_at").defaultNow()
    });
    miscellaneousRevenue = pgTable("miscellaneous_revenue", {
      id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
      date: text("date"),
      // تاریخ
      tenantName: text("tenant_name").notNull(),
      // اسم مستاجرین
      shopNumber: text("shop_number").notNull(),
      // نمبر دکاکین
      currency: text("currency").notNull().default("USD"),
      // نوع ارز (USD = دالری، AFN = افغانی)
      monthlyRentDollar: numeric("monthly_rent_dollar", { precision: 15, scale: 2 }),
      // اصل کرایه دکاکین ماه وار دالری
      monthlyRentAfghani: numeric("monthly_rent_afghani", { precision: 15, scale: 2 }),
      // اصل کرایه دکاکین ماه وار افغانی
      payableDollar: numeric("payable_dollar", { precision: 15, scale: 2 }),
      // مبلغ قابل پرداخت دالری
      payableAfghani: numeric("payable_afghani", { precision: 15, scale: 2 }),
      // مبلغ قابل پرداخت افغانی
      contractDue: text("contract_due"),
      // معیاد قرار داد
      details: text("details"),
      // تفصیلات
      monthlyPaymentDueDollar: text("monthly_payment_due_dollar"),
      // معیاد پرداخت ماهوار دالری
      monthlyPaymentDueAfghani: text("monthly_payment_due_afghani"),
      // معیاد پرداخت ماهوار افغانی
      startDate: text("start_date"),
      // تاریخ شروع
      endDate: text("end_date"),
      // تاریخ ختم
      remaining: numeric("remaining", { precision: 15, scale: 2 }),
      // الباقی
      createdAt: timestamp("created_at").defaultNow()
    });
    electricityExpenses = pgTable("electricity_expenses", {
      id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
      tenantName: text("tenant_name").notNull(),
      // اسم مستاجرین
      shopNumber: text("shop_number").notNull(),
      // نمبر دکاکین
      previousReading: numeric("previous_reading", { precision: 10, scale: 2 }),
      // صرفیه برق گذشته
      currentReading: numeric("current_reading", { precision: 10, scale: 2 }),
      // صرفیه برق حالیه
      consumedKilowatts: numeric("consumed_kilowatts", { precision: 10, scale: 2 }),
      // کیلووات مصرف شده
      currency: text("currency").notNull().default("AFN"),
      // نوع ارز (USD = دالری، AFN = افغانی)
      pricePerKilowattAfghani: numeric("price_per_kilowatt_afghani", { precision: 10, scale: 2 }),
      // قیمت فی کیلووات افغانی
      pricePerKilowattDollar: numeric("price_per_kilowatt_dollar", { precision: 10, scale: 2 }),
      // قیمت فی کیلووات دالری
      totalAmountAfghani: numeric("total_amount_afghani", { precision: 15, scale: 2 }),
      // مبلغ مجموعی مصرف شده افغانی
      totalAmountDollar: numeric("total_amount_dollar", { precision: 15, scale: 2 }),
      // مبلغ مجموعی مصرف شده دالری
      details: text("details"),
      // تفصیلات
      remainingAfghani: numeric("remaining_afghani", { precision: 15, scale: 2 }),
      // الباقی افغانی
      remainingDollar: numeric("remaining_dollar", { precision: 15, scale: 2 }),
      // الباقی دالری
      createdAt: timestamp("created_at").defaultNow()
    });
    shopRentalRevenue = pgTable("shop_rental_revenue", {
      id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
      date: text("date"),
      // تاریخ
      tenantName: text("tenant_name").notNull(),
      // اسم مستاجرین
      fatherName: text("father_name"),
      // نام پدر
      shopNumber: text("shop_number").notNull(),
      // نمبر دکاکین
      phone: text("phone"),
      // شماره موبایل
      nationalId: text("national_id"),
      // نمبر تذکره
      currency: text("currency").notNull().default("USD"),
      // نوع ارز (USD = دالری، AFN = افغانی)
      monthlyRentDollar: numeric("monthly_rent_dollar", { precision: 15, scale: 2 }),
      // اصل کرایه دکاکین ماه وار دالری
      monthlyRentAfghani: numeric("monthly_rent_afghani", { precision: 15, scale: 2 }),
      // اصل کرایه دکاکین ماه وار افغانی
      totalContractAmount: numeric("total_contract_amount", { precision: 15, scale: 2 }),
      // مجموع مبلغ قرار داد
      advancePayment: numeric("advance_payment", { precision: 15, scale: 2 }),
      // مبلغ پیش پرداخت
      advancePaymentCurrency: text("advance_payment_currency").default("USD"),
      // نوع ارز پیش پرداخت
      contractMonths: integer("contract_months"),
      // مدت قرار داد (ماه)
      payableDollar: numeric("payable_dollar", { precision: 15, scale: 2 }),
      // مبلغ قابل پرداخت دالری
      payableAfghani: numeric("payable_afghani", { precision: 15, scale: 2 }),
      // مبلغ قابل پرداخت افغانی
      contractDue: text("contract_due"),
      // معیاد قرار داد
      details: text("details"),
      // تفصیلات
      monthlyPaymentDueDollar: text("monthly_payment_due_dollar"),
      // معیاد پرداخت ماهوار دالری
      monthlyPaymentDueAfghani: text("monthly_payment_due_afghani"),
      // معیاد پرداخت ماهوار افغانی
      startDate: text("start_date"),
      // تاریخ شروع
      endDate: text("end_date"),
      // تاریخ ختم
      remaining: numeric("remaining", { precision: 15, scale: 2 }),
      // الباقی
      createdAt: timestamp("created_at").defaultNow()
    });
    revenueDistribution = pgTable("revenue_distribution", {
      id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
      shareholderName: text("shareholder_name").notNull(),
      // اسم سهم‌دار
      sharePercentage: numeric("share_percentage", { precision: 5, scale: 2 }).notNull(),
      // فیصدی سهم
      revenueDollar: numeric("revenue_dollar", { precision: 15, scale: 2 }),
      // مبلغ عواید دالری
      revenueAfghani: numeric("revenue_afghani", { precision: 15, scale: 2 }),
      // مبلغ عواید افغانی
      expenseDollar: numeric("expense_dollar", { precision: 15, scale: 2 }),
      // مبلغ مصارف دالری
      expenseAfghani: numeric("expense_afghani", { precision: 15, scale: 2 }),
      // مبلغ مصارف افغانی
      finalDollar: numeric("final_dollar", { precision: 15, scale: 2 }),
      // مبلغ نهایی دالری
      finalAfghani: numeric("final_afghani", { precision: 15, scale: 2 }),
      // مبلغ نهایی افغانی
      remaining: numeric("remaining", { precision: 15, scale: 2 }),
      // الباقی
      createdAt: timestamp("created_at").defaultNow()
    });
    insertShareholderSchema = createInsertSchema(shareholders).omit({
      id: true,
      createdAt: true
    }).extend({
      name: z.string().min(1, "\u0646\u0627\u0645 \u0633\u0647\u0645\u200C\u062F\u0627\u0631 \u0627\u0644\u0632\u0627\u0645\u06CC \u0627\u0633\u062A"),
      sharePercentage: z.string().min(1, "\u062F\u0631\u0635\u062F \u0633\u0647\u0645 \u0627\u0644\u0632\u0627\u0645\u06CC \u0627\u0633\u062A"),
      recipient: z.string().optional(),
      dollarAmount: z.string().optional(),
      afghaniAmount: z.string().optional(),
      date: z.string().optional(),
      details: z.string().optional()
    });
    insertCustomerBalanceSchema = createInsertSchema(customerBalances).omit({
      id: true,
      createdAt: true
    }).extend({
      tenantName: z.string().min(1, "\u0646\u0627\u0645 \u0645\u0633\u062A\u0627\u062C\u0631 \u0627\u0644\u0632\u0627\u0645\u06CC \u0627\u0633\u062A"),
      dollarBalance: z.string().optional(),
      afghaniBalance: z.string().optional(),
      totalBalance: z.string().optional(),
      details: z.string().optional()
    });
    insertEmployeeSchema = createInsertSchema(employees).omit({
      id: true,
      createdAt: true
    });
    insertCleaningServiceSchema = createInsertSchema(cleaningServices).omit({
      id: true,
      createdAt: true
    }).extend({
      tenantName: z.string().min(1, "\u0646\u0627\u0645 \u0645\u0633\u062A\u0627\u062C\u0631 \u0627\u0644\u0632\u0627\u0645\u06CC \u0627\u0633\u062A"),
      shopNumber: z.string().min(1, "\u0646\u0645\u0628\u0631 \u062F\u06A9\u0627\u0646 \u0627\u0644\u0632\u0627\u0645\u06CC \u0627\u0633\u062A"),
      currency: z.enum(["USD", "AFN"], {
        required_error: "\u0627\u0646\u062A\u062E\u0627\u0628 \u0646\u0648\u0639 \u0627\u0631\u0632 \u0627\u0644\u0632\u0627\u0645\u06CC \u0627\u0633\u062A",
        invalid_type_error: "\u0646\u0648\u0639 \u0627\u0631\u0632 \u0628\u0627\u06CC\u062F \u062F\u0627\u0644\u0631\u06CC (USD) \u06CC\u0627 \u0627\u0641\u063A\u0627\u0646\u06CC (AFN) \u0628\u0627\u0634\u062F"
      }).default("AFN"),
      serviceMonths: z.string().optional(),
      totalAmountAfghani: z.string().optional(),
      totalAmountDollar: z.string().optional(),
      details: z.string().optional(),
      remainingAfghani: z.string().optional(),
      remainingDollar: z.string().optional()
    });
    insertMiscellaneousRevenueSchema = createInsertSchema(miscellaneousRevenue).omit({
      id: true,
      createdAt: true
    }).extend({
      tenantName: z.string().min(1, "\u0646\u0627\u0645 \u0645\u0633\u062A\u0627\u062C\u0631 \u0627\u0644\u0632\u0627\u0645\u06CC \u0627\u0633\u062A"),
      shopNumber: z.string().min(1, "\u0646\u0645\u0628\u0631 \u062F\u06A9\u0627\u0646 \u0627\u0644\u0632\u0627\u0645\u06CC \u0627\u0633\u062A"),
      currency: z.enum(["USD", "AFN"], {
        required_error: "\u0627\u0646\u062A\u062E\u0627\u0628 \u0646\u0648\u0639 \u0627\u0631\u0632 \u0627\u0644\u0632\u0627\u0645\u06CC \u0627\u0633\u062A",
        invalid_type_error: "\u0646\u0648\u0639 \u0627\u0631\u0632 \u0628\u0627\u06CC\u062F \u062F\u0627\u0644\u0631\u06CC (USD) \u06CC\u0627 \u0627\u0641\u063A\u0627\u0646\u06CC (AFN) \u0628\u0627\u0634\u062F"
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
      remaining: z.string().optional()
    });
    insertElectricityExpenseSchema = createInsertSchema(electricityExpenses).omit({
      id: true,
      createdAt: true
    }).extend({
      tenantName: z.string().min(1, "\u0646\u0627\u0645 \u0645\u0633\u062A\u0627\u062C\u0631 \u0627\u0644\u0632\u0627\u0645\u06CC \u0627\u0633\u062A"),
      shopNumber: z.string().min(1, "\u0646\u0645\u0628\u0631 \u062F\u06A9\u0627\u0646 \u0627\u0644\u0632\u0627\u0645\u06CC \u0627\u0633\u062A"),
      currency: z.enum(["USD", "AFN"], {
        required_error: "\u0627\u0646\u062A\u062E\u0627\u0628 \u0646\u0648\u0639 \u0627\u0631\u0632 \u0627\u0644\u0632\u0627\u0645\u06CC \u0627\u0633\u062A",
        invalid_type_error: "\u0646\u0648\u0639 \u0627\u0631\u0632 \u0628\u0627\u06CC\u062F \u062F\u0627\u0644\u0631\u06CC (USD) \u06CC\u0627 \u0627\u0641\u063A\u0627\u0646\u06CC (AFN) \u0628\u0627\u0634\u062F"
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
      remainingDollar: z.string().optional()
    });
    insertShopRentalRevenueSchema = createInsertSchema(shopRentalRevenue).omit({
      id: true,
      createdAt: true
    }).extend({
      tenantName: z.string().min(1, "\u0646\u0627\u0645 \u0645\u0633\u062A\u0627\u062C\u0631 \u0627\u0644\u0632\u0627\u0645\u06CC \u0627\u0633\u062A"),
      fatherName: z.string().optional(),
      shopNumber: z.string().min(1, "\u0646\u0645\u0628\u0631 \u062F\u06A9\u0627\u0646 \u0627\u0644\u0632\u0627\u0645\u06CC \u0627\u0633\u062A"),
      currency: z.enum(["USD", "AFN"], {
        required_error: "\u0627\u0646\u062A\u062E\u0627\u0628 \u0646\u0648\u0639 \u0627\u0631\u0632 \u0627\u0644\u0632\u0627\u0645\u06CC \u0627\u0633\u062A",
        invalid_type_error: "\u0646\u0648\u0639 \u0627\u0631\u0632 \u0628\u0627\u06CC\u062F \u062F\u0627\u0644\u0631\u06CC (USD) \u06CC\u0627 \u0627\u0641\u063A\u0627\u0646\u06CC (AFN) \u0628\u0627\u0634\u062F"
      }).default("USD"),
      date: z.string().optional(),
      phone: z.string().optional(),
      nationalId: z.string().optional(),
      monthlyRentDollar: z.string().optional(),
      monthlyRentAfghani: z.string().optional(),
      totalContractAmount: z.string().optional(),
      advancePayment: z.string().optional(),
      advancePaymentCurrency: z.enum(["USD", "AFN"]).default("USD"),
      contractMonths: z.string().min(1, "\u0645\u062F\u062A \u0642\u0631\u0627\u0631\u062F\u0627\u062F \u0627\u0644\u0632\u0627\u0645\u06CC \u0627\u0633\u062A"),
      payableDollar: z.string().optional(),
      payableAfghani: z.string().optional(),
      contractDue: z.string().optional(),
      details: z.string().optional(),
      monthlyPaymentDueDollar: z.string().optional(),
      monthlyPaymentDueAfghani: z.string().optional(),
      startDate: z.string().optional(),
      endDate: z.string().optional(),
      remaining: z.string().optional()
    }).refine((data) => {
      if (data.currency === "USD") {
        return data.monthlyRentDollar && parseFloat(data.monthlyRentDollar) > 0;
      } else if (data.currency === "AFN") {
        return data.monthlyRentAfghani && parseFloat(data.monthlyRentAfghani) > 0;
      }
      return false;
    }, {
      message: "\u06A9\u0631\u0627\u06CC\u0647 \u0645\u0627\u0647\u0648\u0627\u0631 \u0645\u0637\u0627\u0628\u0642 \u0628\u0627 \u0646\u0648\u0639 \u0627\u0631\u0632 \u0627\u0646\u062A\u062E\u0627\u0628\u06CC \u0627\u0644\u0632\u0627\u0645\u06CC \u0627\u0633\u062A",
      path: ["monthlyRentDollar", "monthlyRentAfghani"]
    });
    insertRevenueDistributionSchema = createInsertSchema(revenueDistribution).omit({
      id: true,
      createdAt: true
    });
    receipts = pgTable("receipts", {
      id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
      receiptNumber: text("receipt_number").notNull(),
      // شماره رسید
      date: text("date").notNull(),
      // تاریخ
      tenantName: text("tenant_name").notNull(),
      // اسم مستاجر
      shopNumber: text("shop_number"),
      // نمبر دکان
      paymentType: text("payment_type").notNull(),
      // نوع پرداخت (کرایه، برق، صفایی)
      amountPaid: numeric("amount_paid", { precision: 15, scale: 2 }).notNull(),
      // مبلغ پرداخت شده
      currency: text("currency").notNull().default("USD"),
      // نوع ارز
      description: text("description"),
      // توضیحات
      customerBalanceId: text("customer_balance_id"),
      // ارتباط با باقیات مشتری
      createdAt: timestamp("created_at").defaultNow()
    });
    notes = pgTable("notes", {
      id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
      date: text("date").notNull(),
      // تاریخ
      subject: text("subject").notNull(),
      // موضوع مهم
      content: text("content"),
      // محتوا
      createdAt: timestamp("created_at").defaultNow()
    });
    insertReceiptsSchema = createInsertSchema(receipts).omit({
      id: true,
      createdAt: true
    }).extend({
      receiptNumber: z.string().min(1, "\u0634\u0645\u0627\u0631\u0647 \u0631\u0633\u06CC\u062F \u0627\u0644\u0632\u0627\u0645\u06CC \u0627\u0633\u062A"),
      date: z.string().min(1, "\u062A\u0627\u0631\u06CC\u062E \u0627\u0644\u0632\u0627\u0645\u06CC \u0627\u0633\u062A"),
      tenantName: z.string().min(1, "\u0646\u0627\u0645 \u0645\u0633\u062A\u0627\u062C\u0631 \u0627\u0644\u0632\u0627\u0645\u06CC \u0627\u0633\u062A"),
      shopNumber: z.string().optional(),
      paymentType: z.string().min(1, "\u0646\u0648\u0639 \u067E\u0631\u062F\u0627\u062E\u062A \u0627\u0644\u0632\u0627\u0645\u06CC \u0627\u0633\u062A"),
      amountPaid: z.string().min(1, "\u0645\u0628\u0644\u063A \u067E\u0631\u062F\u0627\u062E\u062A \u0627\u0644\u0632\u0627\u0645\u06CC \u0627\u0633\u062A"),
      currency: z.string().default("USD"),
      description: z.string().optional(),
      customerBalanceId: z.string().optional()
    });
    insertNotesSchema = createInsertSchema(notes).omit({
      id: true,
      createdAt: true
    }).extend({
      date: z.string().min(1, "\u062A\u0627\u0631\u06CC\u062E \u0627\u0644\u0632\u0627\u0645\u06CC \u0627\u0633\u062A"),
      subject: z.string().min(1, "\u0645\u0648\u0636\u0648\u0639 \u0627\u0644\u0632\u0627\u0645\u06CC \u0627\u0633\u062A"),
      content: z.string().optional()
    });
    expenses = pgTable("expenses", {
      id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
      date: text("date").notNull(),
      // تاریخ
      description: text("description").notNull(),
      // توضیحات مصارف
      amount: numeric("amount", { precision: 15, scale: 2 }).notNull(),
      // مبلغ
      currency: text("currency").notNull().default("USD"),
      // نوع ارز
      expenseType: text("expense_type").notNull(),
      // نوع مصارف (general/individual)
      shareholderId: text("shareholder_id"),
      // شناسه سهم‌دار (برای مصارف انفرادی)
      createdAt: timestamp("created_at").defaultNow()
    });
    insertExpensesSchema = createInsertSchema(expenses).omit({
      id: true,
      createdAt: true
    }).extend({
      date: z.string().min(1, "\u062A\u0627\u0631\u06CC\u062E \u0627\u0644\u0632\u0627\u0645\u06CC \u0627\u0633\u062A"),
      description: z.string().min(1, "\u062A\u0648\u0636\u06CC\u062D\u0627\u062A \u0627\u0644\u0632\u0627\u0645\u06CC \u0627\u0633\u062A"),
      amount: z.string().min(1, "\u0645\u0628\u0644\u063A \u0627\u0644\u0632\u0627\u0645\u06CC \u0627\u0633\u062A"),
      currency: z.enum(["USD", "AFN"]).default("USD"),
      expenseType: z.enum(["general", "individual"], {
        errorMap: () => ({ message: "\u0646\u0648\u0639 \u0645\u0635\u0627\u0631\u0641 \u0628\u0627\u06CC\u062F \u0639\u0645\u0648\u0645\u06CC \u06CC\u0627 \u0627\u0646\u0641\u0631\u0627\u062F\u06CC \u0628\u0627\u0634\u062F" })
      }),
      shareholderId: z.string().optional()
    });
    revenueDistributionHistory = pgTable("revenue_distribution_history", {
      id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
      distributionDate: text("distribution_date").notNull(),
      // تاریخ تقسیم
      distributionTitle: text("distribution_title").notNull(),
      // عنوان دوره
      shareholderName: text("shareholder_name").notNull(),
      // نام سهم‌دار
      sharePercentage: text("share_percentage").notNull(),
      // درصد سهم
      totalRevenueUSD: text("total_revenue_usd"),
      // کل عواید دلاری
      totalRevenueAFN: text("total_revenue_afn"),
      // کل عواید افغانی
      receiptRevenueUSD: text("receipt_revenue_usd"),
      // عواید رسیدات دلاری
      receiptRevenueAFN: text("receipt_revenue_afn"),
      // عواید رسیدات افغانی
      miscellaneousRevenueUSD: text("miscellaneous_revenue_usd"),
      // عواید متفرقه دلاری
      miscellaneousRevenueAFN: text("miscellaneous_revenue_afn"),
      // عواید متفرقه افغانی
      generalExpensesUSD: text("general_expenses_usd"),
      // مصارف عمومی دلاری
      generalExpensesAFN: text("general_expenses_afn"),
      // مصارف عمومی افغانی
      individualExpensesUSD: text("individual_expenses_usd"),
      // مصارف فردی دلاری
      individualExpensesAFN: text("individual_expenses_afn"),
      // مصارف فردی افغانی
      totalExpenseUSD: text("total_expense_usd"),
      // کل مصارف دلاری
      totalExpenseAFN: text("total_expense_afn"),
      // کل مصارف افغانی
      finalAmountUSD: text("final_amount_usd"),
      // مبلغ نهایی دلاری
      finalAmountAFN: text("final_amount_afn"),
      // مبلغ نهایی افغانی
      createdAt: timestamp("created_at").defaultNow()
    });
    archivedReceipts = pgTable("archived_receipts", {
      id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
      originalId: varchar("original_id").notNull(),
      // ID of original record
      archivePeriod: text("archive_period").notNull(),
      // e.g., "2024-Q1", "2024-January"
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
      originalCreatedAt: timestamp("original_created_at")
    });
    archivedExpenses = pgTable("archived_expenses", {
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
      originalCreatedAt: timestamp("original_created_at")
    });
    archivedMiscellaneousRevenue = pgTable("archived_miscellaneous_revenue", {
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
      originalCreatedAt: timestamp("original_created_at")
    });
    archivedElectricityExpenses = pgTable("archived_electricity_expenses", {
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
      originalCreatedAt: timestamp("original_created_at")
    });
    archivedCleaningServices = pgTable("archived_cleaning_services", {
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
      originalCreatedAt: timestamp("original_created_at")
    });
    users = pgTable("users", {
      id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
      username: text("username").notNull().unique(),
      password: text("password").notNull()
    });
    insertUserSchema = createInsertSchema(users).pick({
      username: true,
      password: true
    });
  }
});

// server/db.ts
import { Pool, neonConfig } from "@neondatabase/serverless";
import { drizzle as drizzle2 } from "drizzle-orm/neon-serverless";
import ws from "ws";
var pool, db2;
var init_db = __esm({
  "server/db.ts"() {
    "use strict";
    init_schema();
    neonConfig.webSocketConstructor = ws;
    if (!process.env.DATABASE_URL) {
      throw new Error(
        "DATABASE_URL must be set. Did you forget to provision a database?"
      );
    }
    pool = new Pool({ connectionString: process.env.DATABASE_URL });
    db2 = drizzle2({ client: pool, schema: schema_exports });
  }
});

// server/storage.ts
var storage_exports = {};
__export(storage_exports, {
  DatabaseStorage: () => DatabaseStorage,
  storage: () => storage
});
import { eq as eq2, count as count2, sum, desc as desc2, gte } from "drizzle-orm";
var DatabaseStorage, storage;
var init_storage = __esm({
  "server/storage.ts"() {
    "use strict";
    init_schema();
    init_db();
    DatabaseStorage = class {
      // Shareholders
      async getShareholders() {
        return await db2.select().from(shareholders);
      }
      async getShareholder(id) {
        const [shareholder] = await db2.select().from(shareholders).where(eq2(shareholders.id, id));
        return shareholder || void 0;
      }
      async createShareholder(insertShareholder) {
        const [shareholder] = await db2.insert(shareholders).values(insertShareholder).returning();
        return shareholder;
      }
      async updateShareholder(id, updates) {
        const [shareholder] = await db2.update(shareholders).set(updates).where(eq2(shareholders.id, id)).returning();
        return shareholder || void 0;
      }
      async deleteShareholder(id) {
        const result = await db2.delete(shareholders).where(eq2(shareholders.id, id));
        return result.rowCount !== null && result.rowCount > 0;
      }
      // Customer Balances
      async getCustomerBalances() {
        return await db2.select().from(customerBalances);
      }
      async getCustomerBalance(id) {
        const [balance] = await db2.select().from(customerBalances).where(eq2(customerBalances.id, id));
        return balance || void 0;
      }
      async createCustomerBalance(insertBalance) {
        const [balance] = await db2.insert(customerBalances).values(insertBalance).returning();
        return balance;
      }
      async updateCustomerBalance(id, updates) {
        const [balance] = await db2.update(customerBalances).set(updates).where(eq2(customerBalances.id, id)).returning();
        return balance || void 0;
      }
      async deleteCustomerBalance(id) {
        const result = await db2.delete(customerBalances).where(eq2(customerBalances.id, id));
        return result.rowCount !== null && result.rowCount > 0;
      }
      // Employees
      async getEmployees() {
        return await db2.select().from(employees);
      }
      async getEmployee(id) {
        const [employee] = await db2.select().from(employees).where(eq2(employees.id, id));
        return employee || void 0;
      }
      async createEmployee(insertEmployee) {
        const [employee] = await db2.insert(employees).values(insertEmployee).returning();
        return employee;
      }
      async updateEmployee(id, updates) {
        const [employee] = await db2.update(employees).set(updates).where(eq2(employees.id, id)).returning();
        return employee || void 0;
      }
      async deleteEmployee(id) {
        const result = await db2.delete(employees).where(eq2(employees.id, id));
        return result.rowCount !== null && result.rowCount > 0;
      }
      // Cleaning Services
      async getCleaningServices() {
        return await db2.select().from(cleaningServices);
      }
      async getCleaningService(id) {
        const [service] = await db2.select().from(cleaningServices).where(eq2(cleaningServices.id, id));
        return service || void 0;
      }
      async createCleaningService(insertService) {
        const [service] = await db2.insert(cleaningServices).values(insertService).returning();
        return service;
      }
      async updateCleaningService(id, updates) {
        const [service] = await db2.update(cleaningServices).set(updates).where(eq2(cleaningServices.id, id)).returning();
        return service || void 0;
      }
      async deleteCleaningService(id) {
        const result = await db2.delete(cleaningServices).where(eq2(cleaningServices.id, id));
        return result.rowCount !== null && result.rowCount > 0;
      }
      // Electricity Expenses
      async getElectricityExpenses() {
        return await db2.select().from(electricityExpenses);
      }
      async getElectricityExpense(id) {
        const [expense] = await db2.select().from(electricityExpenses).where(eq2(electricityExpenses.id, id));
        return expense || void 0;
      }
      async createElectricityExpense(insertExpense) {
        const [expense] = await db2.insert(electricityExpenses).values(insertExpense).returning();
        return expense;
      }
      async updateElectricityExpense(id, updates) {
        const [expense] = await db2.update(electricityExpenses).set(updates).where(eq2(electricityExpenses.id, id)).returning();
        return expense || void 0;
      }
      async deleteElectricityExpense(id) {
        const result = await db2.delete(electricityExpenses).where(eq2(electricityExpenses.id, id));
        return result.rowCount !== null && result.rowCount > 0;
      }
      // Shop Rental Revenues
      async getShopRentalRevenues() {
        return await db2.select().from(shopRentalRevenue);
      }
      async getShopRentalRevenue(id) {
        const [revenue] = await db2.select().from(shopRentalRevenue).where(eq2(shopRentalRevenue.id, id));
        return revenue || void 0;
      }
      async createShopRentalRevenue(insertRevenue) {
        const [revenue] = await db2.insert(shopRentalRevenue).values(insertRevenue).returning();
        return revenue;
      }
      async updateShopRentalRevenue(id, updates) {
        const [revenue] = await db2.update(shopRentalRevenue).set(updates).where(eq2(shopRentalRevenue.id, id)).returning();
        return revenue || void 0;
      }
      async deleteShopRentalRevenue(id) {
        const result = await db2.delete(shopRentalRevenue).where(eq2(shopRentalRevenue.id, id));
        return result.rowCount !== null && result.rowCount > 0;
      }
      // Miscellaneous Revenues
      async getMiscellaneousRevenues() {
        return await db2.select().from(miscellaneousRevenue);
      }
      async getMiscellaneousRevenue(id) {
        const [revenue] = await db2.select().from(miscellaneousRevenue).where(eq2(miscellaneousRevenue.id, id));
        return revenue || void 0;
      }
      async createMiscellaneousRevenue(insertRevenue) {
        const [revenue] = await db2.insert(miscellaneousRevenue).values(insertRevenue).returning();
        return revenue;
      }
      async updateMiscellaneousRevenue(id, updates) {
        const [revenue] = await db2.update(miscellaneousRevenue).set(updates).where(eq2(miscellaneousRevenue.id, id)).returning();
        return revenue || void 0;
      }
      async deleteMiscellaneousRevenue(id) {
        const result = await db2.delete(miscellaneousRevenue).where(eq2(miscellaneousRevenue.id, id));
        return result.rowCount !== null && result.rowCount > 0;
      }
      // Expenses methods
      async getExpenses() {
        return await db2.select().from(expenses);
      }
      async getExpense(id) {
        const [expense] = await db2.select().from(expenses).where(eq2(expenses.id, id));
        return expense || void 0;
      }
      async createExpense(data) {
        const [expense] = await db2.insert(expenses).values(data).returning();
        return expense;
      }
      async updateExpense(id, updates) {
        const [expense] = await db2.update(expenses).set(updates).where(eq2(expenses.id, id)).returning();
        return expense || void 0;
      }
      async deleteExpense(id) {
        const result = await db2.delete(expenses).where(eq2(expenses.id, id));
        return result.rowCount !== null && result.rowCount > 0;
      }
      // Receipts methods
      async getReceipts() {
        return await db2.select().from(receipts);
      }
      async createReceipt(data) {
        const [receipt] = await db2.insert(receipts).values(data).returning();
        return receipt;
      }
      async updateReceipt(id, data) {
        const [receipt] = await db2.update(receipts).set(data).where(eq2(receipts.id, id)).returning();
        return receipt;
      }
      async deleteReceipt(id) {
        await db2.delete(receipts).where(eq2(receipts.id, id));
      }
      // Notes methods (implementation to be added)
      async getNotes() {
        return await db2.select().from(notes);
      }
      async createNote(data) {
        const [note] = await db2.insert(notes).values(data).returning();
        return note;
      }
      async updateNote(id, data) {
        const [note] = await db2.update(notes).set(data).where(eq2(notes.id, id)).returning();
        return note;
      }
      async deleteNote(id) {
        await db2.delete(notes).where(eq2(notes.id, id));
      }
      async getRecentNotes() {
        return await db2.select().from(notes).orderBy(desc2(notes.createdAt)).limit(5);
      }
      async getExpiringContracts() {
        const today = /* @__PURE__ */ new Date();
        const futureDate = /* @__PURE__ */ new Date();
        futureDate.setDate(today.getDate() + 30);
        try {
          return await db2.select({
            id: shopRentalRevenue.id,
            tenantName: shopRentalRevenue.tenantName,
            shopNumber: shopRentalRevenue.shopNumber,
            endDate: shopRentalRevenue.endDate,
            remaining: shopRentalRevenue.remaining
          }).from(shopRentalRevenue).where(gte(shopRentalRevenue.endDate, today.toISOString().split("T")[0])).orderBy(shopRentalRevenue.endDate).limit(10);
        } catch (error) {
          console.error("Error fetching expiring contracts:", error);
          return [];
        }
      }
      async clearAllData() {
        try {
          await db2.delete(revenueDistribution);
          await db2.delete(miscellaneousRevenue);
          await db2.delete(shopRentalRevenue);
          await db2.delete(electricityExpenses);
          await db2.delete(cleaningServices);
          await db2.delete(employees);
          await db2.delete(customerBalances);
          await db2.delete(shareholders);
          await db2.delete(notes);
          await db2.delete(receipts);
          return true;
        } catch (error) {
          console.error("Error clearing all data:", error);
          return false;
        }
      }
      async getExportData() {
        return {};
      }
      async getDashboardStats() {
        try {
          const [shareholdersResult] = await db2.select({ count: count2() }).from(shareholders);
          const shareholdersCount = shareholdersResult?.count || 0;
          const [employeesResult] = await db2.select({ count: count2() }).from(employees);
          const employeesCount = employeesResult?.count || 0;
          const [customerBalancesResult] = await db2.select({ count: count2() }).from(customerBalances);
          const customerBalancesCount = customerBalancesResult?.count || 0;
          const [revenueResult] = await db2.select({
            totalDollar: sum(shopRentalRevenue.monthlyRentDollar),
            totalAfghani: sum(shopRentalRevenue.monthlyRentAfghani)
          }).from(shopRentalRevenue);
          const totalRevenueUSD = Number(revenueResult?.totalDollar || 0);
          const totalRevenueAFN = Number(revenueResult?.totalAfghani || 0);
          const [expensesResult] = await db2.select({
            totalElectricity: sum(electricityExpenses.totalAmountAfghani)
          }).from(electricityExpenses);
          const [salariesResult] = await db2.select({
            totalSalaries: sum(employees.monthlySalaryAfghani)
          }).from(employees);
          const totalExpenses = Number(expensesResult?.totalElectricity || 0) + Number(salariesResult?.totalSalaries || 0);
          const [receiptsCountResult] = await db2.select({ count: count2() }).from(receipts);
          const receiptsCount = receiptsCountResult?.count || 0;
          const allReceipts = await db2.select({
            amountPaid: receipts.amountPaid,
            currency: receipts.currency
          }).from(receipts);
          let totalReceiptsAmountUSD = 0;
          let totalReceiptsAmountAFN = 0;
          allReceipts.forEach((receipt) => {
            const amount = Number(receipt.amountPaid || 0);
            if (receipt.currency === "AFN") {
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
            totalReceiptsAmountAFN
          };
        } catch (error) {
          console.error("Error getting dashboard stats:", error);
          return {
            shareholdersCount: 0,
            employeesCount: 0,
            customerBalancesCount: 0,
            totalRevenueUSD: 0,
            totalRevenueAFN: 0,
            totalExpenses: 0,
            receiptsCount: 0,
            totalReceiptsAmountUSD: 0,
            totalReceiptsAmountAFN: 0
          };
        }
      }
      // Revenue Distribution History methods
      async getRevenueDistributionHistory() {
        return await db2.select().from(revenueDistribution);
      }
      async saveDistributionAndClearData(distributionData, distributionTitle) {
        try {
          const cleared = await this.clearAllData();
          if (!cleared) {
            console.error("Failed to clear data before saving new distribution.");
            return false;
          }
          for (const distribution of distributionData) {
            await db2.insert(revenueDistribution).values({ ...distribution, title: distributionTitle }).returning();
          }
          return true;
        } catch (error) {
          console.error("Error saving revenue distribution and clearing data:", error);
          return false;
        }
      }
      async deleteRevenueDistributionHistory(id) {
        const result = await db2.delete(revenueDistribution).where(eq2(revenueDistribution.id, id));
        return result.rowCount !== null && result.rowCount > 0;
      }
      // Archive data transfer methods
      async archiveAllData(archivePeriod) {
        try {
          const currentReceipts = await db2.select().from(receipts);
          const receiptsArchived = currentReceipts.length;
          for (const receipt of currentReceipts) {
            await db2.insert(archivedReceipts).values({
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
              originalCreatedAt: receipt.createdAt
            });
          }
          const currentExpenses = await db2.select().from(expenses);
          const expensesArchived = currentExpenses.length;
          for (const expense of currentExpenses) {
            await db2.insert(archivedExpenses).values({
              originalId: expense.id,
              archivePeriod,
              date: expense.date,
              description: expense.description,
              amount: expense.amount,
              currency: expense.currency,
              expenseType: expense.expenseType,
              shareholderId: expense.shareholderId,
              originalCreatedAt: expense.createdAt
            });
          }
          const currentMiscRevenue = await db2.select().from(miscellaneousRevenue);
          const miscRevenueArchived = currentMiscRevenue.length;
          for (const revenue of currentMiscRevenue) {
            await db2.insert(archivedMiscellaneousRevenue).values({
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
              originalCreatedAt: revenue.createdAt
            });
          }
          const electricityArchiveResult = await this.archiveElectricityExpenses(archivePeriod);
          const electricityArchived = electricityArchiveResult.archivedCount;
          const currentCleaningServices = await db2.select().from(cleaningServices);
          const cleaningArchived = currentCleaningServices.length;
          for (const cleaningService of currentCleaningServices) {
            await db2.insert(archivedCleaningServices).values({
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
              originalCreatedAt: cleaningService.createdAt
            });
          }
          return {
            receiptCount: receiptsArchived,
            expenseCount: expensesArchived,
            miscRevenueCount: miscRevenueArchived,
            electricityCount: electricityArchived,
            cleaningCount: cleaningArchived
          };
        } catch (error) {
          console.error("Error archiving data:", error);
          throw error;
        }
      }
      async archiveElectricityExpenses(periodName) {
        try {
          const currentExpenses = await this.getElectricityExpenses();
          if (currentExpenses.length === 0) {
            return { archivedCount: 0, updatedCount: 0 };
          }
          let archivedCount = 0;
          let updatedCount = 0;
          for (const expense of currentExpenses) {
            try {
              await db2.insert(archivedElectricityExpenses).values({
                originalId: expense.id,
                archivePeriod: periodName,
                tenantName: expense.tenantName || "",
                shopNumber: expense.shopNumber || "",
                previousReading: expense.previousReading || "0",
                currentReading: expense.currentReading || "0",
                consumedKilowatts: expense.consumedKilowatts || "0",
                currency: expense.currency || "AFN",
                pricePerKilowattAfghani: expense.pricePerKilowattAfghani || "0",
                pricePerKilowattDollar: expense.pricePerKilowattDollar || "0",
                totalAmountAfghani: expense.totalAmountAfghani || "0",
                totalAmountDollar: expense.totalAmountDollar || "0",
                details: expense.details || "",
                remainingAfghani: expense.remainingAfghani || "0",
                remainingDollar: expense.remainingDollar || "0",
                originalCreatedAt: expense.createdAt || (/* @__PURE__ */ new Date()).toISOString()
              });
              archivedCount++;
              await db2.update(electricityExpenses).set({
                previousReading: expense.currentReading || "0",
                // Move current to previous
                currentReading: "0",
                // Reset current reading
                consumedKilowatts: "0",
                // Reset consumed
                totalAmountAfghani: "0",
                // Reset total amount
                totalAmountDollar: "0",
                // Reset total amount
                details: "",
                // Reset details
                remainingAfghani: "0",
                // Reset remaining
                remainingDollar: "0"
                // Reset remaining
                // Keep tenantName, shopNumber, currency, and price per kilowatt
              }).where(eq2(electricityExpenses.id, expense.id));
              updatedCount++;
            } catch (itemError) {
              console.error(`Error archiving expense ${expense.id}:`, itemError);
            }
          }
          return { archivedCount, updatedCount };
        } catch (error) {
          console.error("Error in archiveElectricityExpenses:", error);
          throw error;
        }
      }
      async getArchivedData(archivePeriod) {
        try {
          const whereClause = archivePeriod ? eq2(archivedReceipts.archivePeriod, archivePeriod) : void 0;
          const [receipts3, expenses3, miscellaneousRevenue3, electricityExpenses3, cleaningServices3] = await Promise.all([
            db2.select().from(archivedReceipts).where(whereClause),
            db2.select().from(archivedExpenses).where(archivePeriod ? eq2(archivedExpenses.archivePeriod, archivePeriod) : void 0),
            db2.select().from(archivedMiscellaneousRevenue).where(archivePeriod ? eq2(archivedMiscellaneousRevenue.archivePeriod, archivePeriod) : void 0),
            db2.select().from(archivedElectricityExpenses).where(archivePeriod ? eq2(archivedElectricityExpenses.archivePeriod, archivePeriod) : void 0),
            db2.select().from(archivedCleaningServices).where(archivePeriod ? eq2(archivedCleaningServices.archivePeriod, archivePeriod) : void 0)
          ]);
          return {
            receipts: receipts3,
            expenses: expenses3,
            miscellaneousRevenue: miscellaneousRevenue3,
            electricityExpenses: electricityExpenses3,
            cleaningServices: cleaningServices3
          };
        } catch (error) {
          console.error("Error getting archived data:", error);
          throw error;
        }
      }
      async getArchivedElectricityExpenses() {
        const result = await db2.select().from(archivedElectricityExpenses).orderBy(desc2(archivedElectricityExpenses.archivedAt));
        return result;
      }
      async getArchivedCleaningServices() {
        const result = await db2.select().from(archivedCleaningServices).orderBy(desc2(archivedCleaningServices.archivedAt));
        return result;
      }
      async archiveCleaningServices(periodName) {
        try {
          const currentServices = await this.getCleaningServices();
          if (currentServices.length === 0) {
            return { archivedCount: 0, updatedCount: 0 };
          }
          let archivedCount = 0;
          let updatedCount = 0;
          for (const service of currentServices) {
            try {
              await db2.insert(archivedCleaningServices).values({
                originalId: service.id,
                archivePeriod: periodName,
                tenantName: service.tenantName || "",
                shopNumber: service.shopNumber || "",
                serviceMonths: service.serviceMonths || "",
                currency: service.currency || "AFN",
                totalAmountAfghani: service.totalAmountAfghani || "0",
                totalAmountDollar: service.totalAmountDollar || "0",
                details: service.details || "",
                remainingAfghani: service.remainingAfghani || "0",
                remainingDollar: service.remainingDollar || "0",
                originalCreatedAt: service.createdAt || (/* @__PURE__ */ new Date()).toISOString()
              });
              archivedCount++;
              await db2.delete(cleaningServices).where(eq2(cleaningServices.id, service.id));
              updatedCount++;
            } catch (itemError) {
              console.error(`Error archiving cleaning service ${service.id}:`, itemError);
            }
          }
          return { archivedCount, updatedCount };
        } catch (error) {
          console.error("Error in archiveCleaningServices:", error);
          throw error;
        }
      }
      async clearMainTablesAfterArchive() {
        try {
          const currentElectricityExpenses = await db2.select().from(electricityExpenses);
          await db2.delete(receipts);
          await db2.delete(expenses);
          await db2.delete(miscellaneousRevenue);
          await db2.delete(cleaningServices);
          await db2.delete(electricityExpenses);
          for (const expense of currentElectricityExpenses) {
            await db2.insert(electricityExpenses).values({
              tenantName: expense.tenantName,
              shopNumber: expense.shopNumber,
              previousReading: expense.currentReading,
              // Current becomes previous
              currentReading: "0",
              // Reset to 0
              consumedKilowatts: "0",
              currency: expense.currency,
              pricePerKilowattAfghani: "0",
              pricePerKilowattDollar: "0",
              totalAmountAfghani: "0",
              totalAmountDollar: "0",
              details: "",
              remainingAfghani: "0",
              remainingDollar: "0"
            });
          }
          return true;
        } catch (error) {
          console.error("Error clearing main tables after archive:", error);
          return false;
        }
      }
    };
    storage = new DatabaseStorage();
  }
});

// server/index.ts
import express2 from "express";

// server/routes.ts
init_schema();
import { createServer } from "http";
async function registerRoutes(app2, storage2) {
  app2.delete("/api/clear-all-data", async (req, res) => {
    try {
      const success = await storage2.clearAllData();
      if (success) {
        res.json({ success: true, message: "All data cleared successfully" });
      } else {
        res.status(500).json({ success: false, message: "Failed to clear data" });
      }
    } catch (error) {
      console.error("Error in clear-all-data endpoint:", error);
      res.status(500).json({ success: false, message: "Internal server error" });
    }
  });
  app2.get("/api/dashboard-stats", async (req, res) => {
    try {
      const stats = await storage2.getDashboardStats();
      res.json(stats);
    } catch (error) {
      console.error("Error in dashboard-stats endpoint:", error);
      res.status(500).json({ error: "Failed to fetch dashboard statistics" });
    }
  });
  app2.get("/api/shareholders", async (req, res) => {
    try {
      const shareholders3 = await storage2.getShareholders();
      res.json(shareholders3);
    } catch (error) {
      console.error("Error fetching shareholders:", error);
      res.status(500).json({ error: "Failed to fetch shareholders" });
    }
  });
  app2.post("/api/shareholders", async (req, res) => {
    try {
      const validationResult = insertShareholderSchema.safeParse(req.body);
      if (!validationResult.success) {
        return res.status(400).json({
          error: "Invalid input data",
          details: validationResult.error.errors
        });
      }
      const shareholder = await storage2.createShareholder(validationResult.data);
      res.status(201).json(shareholder);
    } catch (error) {
      console.error("Error creating shareholder:", error);
      res.status(500).json({ error: "Failed to create shareholder" });
    }
  });
  app2.put("/api/shareholders/:id", async (req, res) => {
    try {
      const shareholder = await storage2.updateShareholder(req.params.id, req.body);
      if (!shareholder) {
        return res.status(404).json({ error: "Shareholder not found" });
      }
      res.json(shareholder);
    } catch (error) {
      console.error("Error updating shareholder:", error);
      res.status(500).json({ error: "Failed to update shareholder" });
    }
  });
  app2.delete("/api/shareholders/:id", async (req, res) => {
    try {
      const success = await storage2.deleteShareholder(req.params.id);
      if (!success) {
        return res.status(404).json({ error: "Shareholder not found" });
      }
      res.json({ success: true });
    } catch (error) {
      console.error("Error deleting shareholder:", error);
      res.status(500).json({ error: "Failed to delete shareholder" });
    }
  });
  app2.get("/api/employees", async (req, res) => {
    try {
      const employees3 = await storage2.getEmployees();
      res.json(employees3);
    } catch (error) {
      console.error("Error fetching employees:", error);
      res.status(500).json({ error: "Failed to fetch employees" });
    }
  });
  app2.post("/api/employees", async (req, res) => {
    try {
      const validationResult = insertEmployeeSchema.safeParse(req.body);
      if (!validationResult.success) {
        return res.status(400).json({
          error: "Invalid input data",
          details: validationResult.error.errors
        });
      }
      const employee = await storage2.createEmployee(validationResult.data);
      res.status(201).json(employee);
    } catch (error) {
      console.error("Error creating employee:", error);
      res.status(500).json({ error: "Failed to create employee" });
    }
  });
  app2.put("/api/employees/:id", async (req, res) => {
    try {
      const employee = await storage2.updateEmployee(req.params.id, req.body);
      if (!employee) {
        return res.status(404).json({ error: "Employee not found" });
      }
      res.json(employee);
    } catch (error) {
      console.error("Error updating employee:", error);
      res.status(500).json({ error: "Failed to update employee" });
    }
  });
  app2.delete("/api/employees/:id", async (req, res) => {
    try {
      const success = await storage2.deleteEmployee(req.params.id);
      if (!success) {
        return res.status(404).json({ error: "Employee not found" });
      }
      res.json({ success: true });
    } catch (error) {
      console.error("Error deleting employee:", error);
      res.status(500).json({ error: "Failed to delete employee" });
    }
  });
  app2.get("/api/customer-balances", async (req, res) => {
    try {
      const balances = await storage2.getCustomerBalances();
      res.json(balances);
    } catch (error) {
      console.error("Error fetching customer balances:", error);
      res.status(500).json({ error: "Failed to fetch customer balances" });
    }
  });
  app2.post("/api/customer-balances", async (req, res) => {
    try {
      const validationResult = insertCustomerBalanceSchema.safeParse(req.body);
      if (!validationResult.success) {
        return res.status(400).json({
          error: "Invalid input data",
          details: validationResult.error.errors
        });
      }
      const balance = await storage2.createCustomerBalance(validationResult.data);
      res.status(201).json(balance);
    } catch (error) {
      console.error("Error creating customer balance:", error);
      res.status(500).json({ error: "Failed to create customer balance" });
    }
  });
  app2.put("/api/customer-balances/:id", async (req, res) => {
    try {
      const balance = await storage2.updateCustomerBalance(req.params.id, req.body);
      if (!balance) {
        return res.status(404).json({ error: "Customer balance not found" });
      }
      res.json(balance);
    } catch (error) {
      console.error("Error updating customer balance:", error);
      res.status(500).json({ error: "Failed to update customer balance" });
    }
  });
  app2.delete("/api/customer-balances/:id", async (req, res) => {
    try {
      const success = await storage2.deleteCustomerBalance(req.params.id);
      if (!success) {
        return res.status(404).json({ error: "Customer balance not found" });
      }
      res.json({ success: true });
    } catch (error) {
      console.error("Error deleting customer balance:", error);
      res.status(500).json({ error: "Failed to delete customer balance" });
    }
  });
  app2.get("/api/cleaning-services", async (req, res) => {
    try {
      const services = await storage2.getCleaningServices();
      res.json(services);
    } catch (error) {
      console.error("Error fetching cleaning services:", error);
      res.status(500).json({ error: "Failed to fetch cleaning services" });
    }
  });
  app2.post("/api/cleaning-services", async (req, res) => {
    try {
      const validationResult = insertCleaningServiceSchema.safeParse(req.body);
      if (!validationResult.success) {
        return res.status(400).json({
          error: "Invalid input data",
          details: validationResult.error.errors
        });
      }
      const service = await storage2.createCleaningService(validationResult.data);
      res.status(201).json(service);
    } catch (error) {
      console.error("Error creating cleaning service:", error);
      res.status(500).json({ error: "Failed to create cleaning service" });
    }
  });
  app2.put("/api/cleaning-services/:id", async (req, res) => {
    try {
      const service = await storage2.updateCleaningService(req.params.id, req.body);
      if (!service) {
        return res.status(404).json({ error: "Cleaning service not found" });
      }
      res.json(service);
    } catch (error) {
      console.error("Error updating cleaning service:", error);
      res.status(500).json({ error: "Failed to update cleaning service" });
    }
  });
  app2.delete("/api/cleaning-services/:id", async (req, res) => {
    try {
      const success = await storage2.deleteCleaningService(req.params.id);
      if (!success) {
        return res.status(404).json({ error: "Cleaning service not found" });
      }
      res.json({ success: true });
    } catch (error) {
      console.error("Error deleting cleaning service:", error);
      res.status(500).json({ error: "Failed to delete cleaning service" });
    }
  });
  app2.get("/api/electricity-expenses", async (req, res) => {
    try {
      const expenses3 = await storage2.getElectricityExpenses();
      res.json(expenses3);
    } catch (error) {
      console.error("Error fetching electricity expenses:", error);
      res.status(500).json({ error: "Failed to fetch electricity expenses" });
    }
  });
  app2.post("/api/electricity-expenses", async (req, res) => {
    try {
      const validationResult = insertElectricityExpenseSchema.safeParse(req.body);
      if (!validationResult.success) {
        return res.status(400).json({
          error: "Invalid input data",
          details: validationResult.error.errors
        });
      }
      const expense = await storage2.createElectricityExpense(validationResult.data);
      res.status(201).json(expense);
    } catch (error) {
      console.error("Error creating electricity expense:", error);
      res.status(500).json({ error: "Failed to create electricity expense" });
    }
  });
  app2.put("/api/electricity-expenses/:id", async (req, res) => {
    try {
      const expense = await storage2.updateElectricityExpense(req.params.id, req.body);
      if (!expense) {
        return res.status(404).json({ error: "Electricity expense not found" });
      }
      res.json(expense);
    } catch (error) {
      console.error("Error updating electricity expense:", error);
      res.status(500).json({ error: "Failed to update electricity expense" });
    }
  });
  app2.delete("/api/electricity-expenses/:id", async (req, res) => {
    try {
      const success = await storage2.deleteElectricityExpense(req.params.id);
      if (!success) {
        return res.status(404).json({ error: "Electricity expense not found" });
      }
      res.json({ success: true });
    } catch (error) {
      console.error("Error deleting electricity expense:", error);
      res.status(500).json({ error: "Failed to delete electricity expense" });
    }
  });
  app2.get("/api/shop-rental-revenues", async (req, res) => {
    try {
      const revenues = await storage2.getShopRentalRevenues();
      res.json(revenues);
    } catch (error) {
      console.error("Error fetching shop rental revenues:", error);
      res.status(500).json({ error: "Failed to fetch shop rental revenues" });
    }
  });
  app2.post("/api/shop-rental-revenues", async (req, res) => {
    try {
      const validationResult = insertShopRentalRevenueSchema.safeParse(req.body);
      if (!validationResult.success) {
        return res.status(400).json({
          error: "Invalid input data",
          details: validationResult.error.errors
        });
      }
      const revenue = await storage2.createShopRentalRevenue(validationResult.data);
      res.status(201).json(revenue);
    } catch (error) {
      console.error("Error creating shop rental revenue:", error);
      res.status(500).json({ error: "Failed to create shop rental revenue" });
    }
  });
  app2.put("/api/shop-rental-revenues/:id", async (req, res) => {
    try {
      const revenue = await storage2.updateShopRentalRevenue(req.params.id, req.body);
      if (!revenue) {
        return res.status(404).json({ error: "Shop rental revenue not found" });
      }
      res.json(revenue);
    } catch (error) {
      console.error("Error updating shop rental revenue:", error);
      res.status(500).json({ error: "Failed to update shop rental revenue" });
    }
  });
  app2.delete("/api/shop-rental-revenues/:id", async (req, res) => {
    try {
      const success = await storage2.deleteShopRentalRevenue(req.params.id);
      if (!success) {
        return res.status(404).json({ error: "Shop rental revenue not found" });
      }
      res.json({ success: true });
    } catch (error) {
      console.error("Error deleting shop rental revenue:", error);
      res.status(500).json({ error: "Failed to delete shop rental revenue" });
    }
  });
  app2.get("/api/miscellaneous-revenues", async (req, res) => {
    try {
      const revenues = await storage2.getMiscellaneousRevenues();
      res.json(revenues);
    } catch (error) {
      console.error("Error fetching miscellaneous revenues:", error);
      res.status(500).json({ error: "Failed to fetch miscellaneous revenues" });
    }
  });
  app2.post("/api/miscellaneous-revenues", async (req, res) => {
    try {
      const validationResult = insertMiscellaneousRevenueSchema.safeParse(req.body);
      if (!validationResult.success) {
        return res.status(400).json({
          error: "Invalid input data",
          details: validationResult.error.errors
        });
      }
      const revenue = await storage2.createMiscellaneousRevenue(validationResult.data);
      res.status(201).json(revenue);
    } catch (error) {
      console.error("Error creating miscellaneous revenue:", error);
      res.status(500).json({ error: "Failed to create miscellaneous revenue" });
    }
  });
  app2.put("/api/miscellaneous-revenues/:id", async (req, res) => {
    try {
      const revenue = await storage2.updateMiscellaneousRevenue(req.params.id, req.body);
      if (!revenue) {
        return res.status(404).json({ error: "Miscellaneous revenue not found" });
      }
      res.json(revenue);
    } catch (error) {
      console.error("Error updating miscellaneous revenue:", error);
      res.status(500).json({ error: "Failed to update miscellaneous revenue" });
    }
  });
  app2.delete("/api/miscellaneous-revenues/:id", async (req, res) => {
    try {
      const success = await storage2.deleteMiscellaneousRevenue(req.params.id);
      if (!success) {
        return res.status(404).json({ error: "Miscellaneous revenue not found" });
      }
      res.json({ success: true });
    } catch (error) {
      console.error("Error deleting miscellaneous revenue:", error);
      res.status(500).json({ error: "Failed to delete miscellaneous revenue" });
    }
  });
  app2.get("/api/notes", async (req, res) => {
    try {
      const notes3 = await storage2.getNotes();
      res.json(notes3);
    } catch (error) {
      console.error("Error fetching notes:", error);
      res.status(500).json({ error: "Failed to fetch notes" });
    }
  });
  app2.post("/api/notes", async (req, res) => {
    try {
      const result = await storage2.createNote(req.body);
      res.json(result);
    } catch (error) {
      console.error("Error creating note:", error);
      res.status(500).json({ error: "Failed to create note" });
    }
  });
  app2.put("/api/notes/:id", async (req, res) => {
    try {
      const result = await storage2.updateNote(req.params.id, req.body);
      res.json(result);
    } catch (error) {
      console.error("Error updating note:", error);
      res.status(500).json({ error: "Failed to update note" });
    }
  });
  app2.delete("/api/notes/:id", async (req, res) => {
    try {
      await storage2.deleteNote(req.params.id);
      res.json({ success: true });
    } catch (error) {
      console.error("Error deleting note:", error);
      res.status(500).json({ error: "Failed to delete note" });
    }
  });
  app2.get("/api/recent-notes", async (req, res) => {
    try {
      const notes3 = await storage2.getRecentNotes();
      res.json(notes3);
    } catch (error) {
      console.error("Error fetching recent notes:", error);
      res.status(500).json({ error: "Failed to fetch recent notes" });
    }
  });
  app2.get("/api/expiring-contracts", async (req, res) => {
    try {
      const contracts = await storage2.getExpiringContracts();
      res.json(contracts);
    } catch (error) {
      console.error("Error fetching expiring contracts:", error);
      res.status(500).json({ error: "Failed to fetch expiring contracts" });
    }
  });
  app2.get("/api/receipts", async (req, res) => {
    try {
      const receipts3 = await storage2.getReceipts();
      res.json(receipts3);
    } catch (error) {
      console.error("Error fetching receipts:", error);
      res.status(500).json({ error: "Failed to fetch receipts" });
    }
  });
  app2.post("/api/receipts", async (req, res) => {
    try {
      const validationResult = insertReceiptsSchema.safeParse(req.body);
      if (!validationResult.success) {
        return res.status(400).json({
          error: "Invalid input data",
          details: validationResult.error.errors
        });
      }
      const result = await storage2.createReceipt(validationResult.data);
      res.json(result);
    } catch (error) {
      console.error("Error creating receipt:", error);
      res.status(500).json({ error: "Failed to create receipt" });
    }
  });
  app2.put("/api/receipts/:id", async (req, res) => {
    try {
      const result = await storage2.updateReceipt(req.params.id, req.body);
      res.json(result);
    } catch (error) {
      console.error("Error updating receipt:", error);
      res.status(500).json({ error: "Failed to update receipt" });
    }
  });
  app2.delete("/api/receipts/:id", async (req, res) => {
    try {
      await storage2.deleteReceipt(req.params.id);
      res.json({ success: true });
    } catch (error) {
      console.error("Error deleting receipt:", error);
      res.status(500).json({ error: "Failed to delete receipt" });
    }
  });
  app2.get("/api/expenses", async (req, res) => {
    try {
      const expenses3 = await storage2.getExpenses();
      res.json(expenses3);
    } catch (error) {
      console.error("Error fetching expenses:", error);
      res.status(500).json({ error: "Failed to fetch expenses" });
    }
  });
  app2.post("/api/expenses", async (req, res) => {
    try {
      const validationResult = insertExpensesSchema.safeParse(req.body);
      if (!validationResult.success) {
        return res.status(400).json({
          error: "Invalid input data",
          details: validationResult.error.errors
        });
      }
      const result = await storage2.createExpense(validationResult.data);
      res.json(result);
    } catch (error) {
      console.error("Error creating expense:", error);
      res.status(500).json({ error: "Failed to create expense" });
    }
  });
  app2.put("/api/expenses/:id", async (req, res) => {
    try {
      const result = await storage2.updateExpense(req.params.id, req.body);
      res.json(result);
    } catch (error) {
      console.error("Error updating expense:", error);
      res.status(500).json({ error: "Failed to update expense" });
    }
  });
  app2.delete("/api/expenses/:id", async (req, res) => {
    try {
      await storage2.deleteExpense(req.params.id);
      res.json({ success: true });
    } catch (error) {
      console.error("Error deleting expense:", error);
      res.status(500).json({ error: "Failed to delete expense" });
    }
  });
  app2.get("/api/export", async (req, res) => {
    try {
      const data = await storage2.getExportData();
      res.json(data);
    } catch (error) {
      console.error("Error fetching export data:", error);
      res.status(500).json({ error: "Failed to fetch export data" });
    }
  });
  app2.get("/api/customer-balances/:customerName", async (req, res) => {
    try {
      const customer = await storage2.getCustomerBalance(req.params.customerName);
      if (!customer) {
        return res.status(404).json({ message: "Customer not found" });
      }
      res.json(customer);
    } catch (error) {
      console.error("Error fetching customer:", error);
      res.status(500).json({ message: "Internal server error" });
    }
  });
  app2.get("/api/shop-rentals/customer/:customerName", async (req, res) => {
    try {
      const rentals = await storage2.getShopRentalsByCustomer?.(req.params.customerName) || [];
      res.json(rentals);
    } catch (error) {
      console.error("Error fetching customer rentals:", error);
      res.status(500).json({ message: "Internal server error" });
    }
  });
  app2.get("/api/receipts/customer/:customerName", async (req, res) => {
    try {
      const receipts3 = await storage2.getReceiptsByCustomer?.(req.params.customerName) || [];
      res.json(receipts3);
    } catch (error) {
      console.error("Error fetching customer receipts:", error);
      res.status(500).json({ message: "Internal server error" });
    }
  });
  app2.get("/api/revenue-distribution-history", async (req, res) => {
    try {
      const history = await storage2.getRevenueDistributionHistory?.() || [];
      res.json(history);
    } catch (error) {
      console.error("Error fetching revenue distribution history:", error);
      res.status(500).json({ error: "Failed to fetch revenue distribution history" });
    }
  });
  app2.post("/api/save-distribution", async (req, res) => {
    try {
      const { distributionData, distributionTitle } = req.body;
      if (!distributionData || !distributionTitle) {
        return res.status(400).json({ error: "Distribution data and title are required" });
      }
      const success = await storage2.saveDistributionAndClearData?.(distributionData, distributionTitle);
      if (success) {
        res.json({ success: true, message: "Distribution saved and data cleared successfully" });
      } else {
        res.status(500).json({ success: false, message: "Failed to save distribution and clear data" });
      }
    } catch (error) {
      console.error("Error saving distribution:", error);
      res.status(500).json({ error: "Failed to save distribution" });
    }
  });
  app2.delete("/api/revenue-distribution-history/:id", async (req, res) => {
    try {
      const success = await storage2.deleteRevenueDistributionHistory?.(req.params.id);
      if (!success) {
        return res.status(404).json({ error: "Distribution history not found" });
      }
      res.json({ success: true });
    } catch (error) {
      console.error("Error deleting distribution history:", error);
      res.status(500).json({ error: "Failed to delete distribution history" });
    }
  });
  app2.post("/api/archive", async (req, res) => {
    try {
      const { archivePeriod } = req.body;
      if (!archivePeriod || typeof archivePeriod !== "string") {
        return res.status(400).json({ error: "Archive period is required and must be a string" });
      }
      const results = await storage2.archiveAllData(archivePeriod);
      res.json({
        success: true,
        message: "Data archived successfully",
        results
      });
    } catch (error) {
      console.error("Error archiving data:", error);
      res.status(500).json({ error: "Failed to archive data" });
    }
  });
  app2.get("/api/archive", async (req, res) => {
    try {
      const archivePeriod = req.query.period;
      const archivedData = await storage2.getArchivedData(archivePeriod);
      res.json(archivedData);
    } catch (error) {
      console.error("Error fetching archived data:", error);
      res.status(500).json({ error: "Failed to fetch archived data" });
    }
  });
  app2.post("/api/archive/clear", async (req, res) => {
    try {
      const success = await storage2.clearMainTablesAfterArchive();
      if (success) {
        res.json({
          success: true,
          message: "Main tables cleared successfully. Electricity meter readings preserved as previous readings."
        });
      } else {
        res.status(500).json({ success: false, message: "Failed to clear main tables" });
      }
    } catch (error) {
      console.error("Error clearing main tables after archive:", error);
      res.status(500).json({ error: "Failed to clear main tables" });
    }
  });
  app2.post("/api/archive-transfer", async (req, res) => {
    try {
      const { period } = req.body;
      if (!period) {
        res.status(400).json({ error: "Archive period is required" });
        return;
      }
      const result = await storage2.archiveAllData(period);
      res.json(result);
    } catch (error) {
      console.error("Error archiving data:", error);
      res.status(500).json({ error: "Internal server error" });
    }
  });
  app2.post("/api/archive-electricity-expenses", async (req, res) => {
    try {
      const { periodName } = req.body;
      if (!periodName) {
        res.status(400).json({ error: "Period name is required" });
        return;
      }
      const result = await storage2.archiveElectricityExpenses(periodName);
      res.json(result);
    } catch (error) {
      console.error("Error archiving electricity expenses:", error);
      res.status(500).json({ error: "Internal server error" });
    }
  });
  app2.get("/api/archived-electricity-expenses", async (req, res) => {
    try {
      const expenses3 = await storage2.getArchivedElectricityExpenses();
      res.json(expenses3);
    } catch (error) {
      console.error("Error fetching archived electricity expenses:", error);
      res.status(500).json({ error: "Internal server error" });
    }
  });
  app2.post("/api/archive-cleaning-services", async (req, res) => {
    try {
      const { periodName } = req.body;
      if (!periodName) {
        res.status(400).json({ error: "Period name is required" });
        return;
      }
      const result = await storage2.archiveCleaningServices(periodName);
      res.json(result);
    } catch (error) {
      console.error("Error archiving cleaning services:", error);
      res.status(500).json({ error: "Internal server error" });
    }
  });
  app2.get("/api/archived-cleaning-services", async (req, res) => {
    try {
      const services = await storage2.getArchivedCleaningServices();
      res.json(services);
    } catch (error) {
      console.error("Error fetching archived cleaning services:", error);
      res.status(500).json({ error: "Internal server error" });
    }
  });
  const httpServer = createServer(app2);
  return httpServer;
}

// server/vite.ts
import express from "express";
import fs from "fs";
import path2 from "path";
import { createServer as createViteServer, createLogger } from "vite";

// vite.config.ts
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import path from "path";
import runtimeErrorOverlay from "@replit/vite-plugin-runtime-error-modal";
var vite_config_default = defineConfig({
  plugins: [
    react(),
    runtimeErrorOverlay(),
    ...process.env.NODE_ENV !== "production" && process.env.REPL_ID !== void 0 ? [
      await import("@replit/vite-plugin-cartographer").then(
        (m) => m.cartographer()
      )
    ] : []
  ],
  resolve: {
    alias: {
      "@": path.resolve(import.meta.dirname, "client", "src"),
      "@shared": path.resolve(import.meta.dirname, "shared"),
      "@assets": path.resolve(import.meta.dirname, "attached_assets")
    }
  },
  root: path.resolve(import.meta.dirname, "client"),
  build: {
    outDir: path.resolve(import.meta.dirname, "dist/public"),
    emptyOutDir: true
  },
  server: {
    fs: {
      strict: true,
      deny: ["**/.*"]
    }
  }
});

// server/vite.ts
import { nanoid } from "nanoid";
var viteLogger = createLogger();
function log(message, source = "express") {
  const formattedTime = (/* @__PURE__ */ new Date()).toLocaleTimeString("en-US", {
    hour: "numeric",
    minute: "2-digit",
    second: "2-digit",
    hour12: true
  });
  console.log(`${formattedTime} [${source}] ${message}`);
}
async function setupVite(app2, server) {
  const serverOptions = {
    middlewareMode: true,
    hmr: { server },
    allowedHosts: true
  };
  const vite = await createViteServer({
    ...vite_config_default,
    configFile: false,
    customLogger: {
      ...viteLogger,
      error: (msg, options) => {
        viteLogger.error(msg, options);
        process.exit(1);
      }
    },
    server: serverOptions,
    appType: "custom"
  });
  app2.use(vite.middlewares);
  app2.use("*", async (req, res, next) => {
    const url = req.originalUrl;
    try {
      const clientTemplate = path2.resolve(
        import.meta.dirname,
        "..",
        "client",
        "index.html"
      );
      let template = await fs.promises.readFile(clientTemplate, "utf-8");
      template = template.replace(
        `src="/src/main.tsx"`,
        `src="/src/main.tsx?v=${nanoid()}"`
      );
      const page = await vite.transformIndexHtml(url, template);
      res.status(200).set({ "Content-Type": "text/html" }).end(page);
    } catch (e) {
      vite.ssrFixStacktrace(e);
      next(e);
    }
  });
}
function serveStatic(app2) {
  const distPath = path2.resolve(import.meta.dirname, "public");
  if (!fs.existsSync(distPath)) {
    throw new Error(
      `Could not find the build directory: ${distPath}, make sure to build the client first`
    );
  }
  app2.use(express.static(distPath));
  app2.use("*", (_req, res) => {
    res.sendFile(path2.resolve(distPath, "index.html"));
  });
}

// server/working-sqlite-storage.ts
import { eq, count, desc } from "drizzle-orm";

// server/db-sqlite.ts
import Database from "better-sqlite3";
import { drizzle } from "drizzle-orm/better-sqlite3";
import path3 from "path";
import fs2 from "fs";
var db;
var sqlite;
function initSQLiteDB(dbPath) {
  try {
    const defaultPath = process.env.SQLITE_DB_PATH || path3.join("./data", "almadina.db");
    const databasePath = dbPath || defaultPath;
    const dbDir = path3.dirname(databasePath);
    if (!fs2.existsSync(dbDir)) {
      fs2.mkdirSync(dbDir, { recursive: true });
    }
    console.log(`Initializing SQLite database at: ${databasePath}`);
    sqlite = new Database(databasePath);
    sqlite.pragma("foreign_keys = ON");
    db = drizzle(sqlite);
    createTables();
    return db;
  } catch (error) {
    console.error("Failed to initialize SQLite database:", error);
    throw error;
  }
}
function createTables() {
  if (!sqlite) {
    console.error("SQLite database not initialized");
    return;
  }
  try {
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
  `);
    console.log("All tables created successfully");
    try {
      const hasColumn = (tableName, columnName) => {
        const columns = sqlite.prepare(`PRAGMA table_info(${tableName})`).all();
        return columns.some((col) => col.name === columnName);
      };
      if (!hasColumn("expenses", "currency")) {
        console.log("Adding missing currency column to expenses table");
        sqlite.exec(`ALTER TABLE expenses ADD COLUMN currency TEXT NOT NULL DEFAULT 'USD';`);
      }
      if (!hasColumn("electricity_expenses", "currency")) {
        console.log("Adding missing currency column to electricity_expenses table");
        sqlite.exec(`ALTER TABLE electricity_expenses ADD COLUMN currency TEXT DEFAULT 'AFN';`);
      }
      if (!hasColumn("electricity_expenses", "price_per_kilowatt_dollar")) {
        console.log("Adding missing price_per_kilowatt_dollar column to electricity_expenses table");
        sqlite.exec(`ALTER TABLE electricity_expenses ADD COLUMN price_per_kilowatt_dollar TEXT;`);
      }
      if (!hasColumn("electricity_expenses", "total_amount_dollar")) {
        console.log("Adding missing total_amount_dollar column to electricity_expenses table");
        sqlite.exec(`ALTER TABLE electricity_expenses ADD COLUMN total_amount_dollar TEXT;`);
      }
      if (!hasColumn("electricity_expenses", "remaining_dollar")) {
        console.log("Adding missing remaining_dollar column to electricity_expenses table");
        sqlite.exec(`ALTER TABLE electricity_expenses ADD COLUMN remaining_dollar TEXT;`);
      }
      if (!hasColumn("cleaning_services", "currency")) {
        console.log("Adding missing currency column to cleaning_services table");
        sqlite.exec(`ALTER TABLE cleaning_services ADD COLUMN currency TEXT DEFAULT 'AFN';`);
      }
      if (!hasColumn("cleaning_services", "total_amount_dollar")) {
        console.log("Adding missing total_amount_dollar column to cleaning_services table");
        sqlite.exec(`ALTER TABLE cleaning_services ADD COLUMN total_amount_dollar TEXT;`);
      }
      if (!hasColumn("cleaning_services", "remaining_dollar")) {
        console.log("Adding missing remaining_dollar column to cleaning_services table");
        sqlite.exec(`ALTER TABLE cleaning_services ADD COLUMN remaining_dollar TEXT;`);
      }
      if (!hasColumn("shop_rental_revenue", "currency")) {
        console.log("Adding missing currency column to shop_rental_revenue table");
        sqlite.exec(`ALTER TABLE shop_rental_revenue ADD COLUMN currency TEXT DEFAULT 'USD';`);
      }
      if (!hasColumn("miscellaneous_revenue", "currency")) {
        console.log("Adding missing currency column to miscellaneous_revenue table");
        sqlite.exec(`ALTER TABLE miscellaneous_revenue ADD COLUMN currency TEXT DEFAULT 'USD';`);
      }
    } catch (migrationError) {
      console.error("Error applying migrations:", migrationError);
    }
  } catch (error) {
    console.error("Error creating tables:", error);
    throw error;
  }
}
function getSQLiteDB() {
  if (!db) {
    throw new Error("SQLite database not initialized. Call initSQLiteDB() first.");
  }
  return db;
}
if (process.env.STORAGE === "sqlite") {
  initSQLiteDB();
}

// shared/sqlite-schema.ts
import { sql as sql2 } from "drizzle-orm";
import { sqliteTable, text as text2, integer as integer2, real } from "drizzle-orm/sqlite-core";
import { createInsertSchema as createInsertSchema2 } from "drizzle-zod";
import { z as z2 } from "zod";
var shareholders2 = sqliteTable("shareholders", {
  id: text2("id").primaryKey().$defaultFn(() => crypto.randomUUID()),
  name: text2("name").notNull(),
  // اسم سهم‌دار
  sharePercentage: real("share_percentage").notNull(),
  // فیصدی سهم
  recipient: text2("recipient"),
  // شخص دریافت کننده
  dollarAmount: real("dollar_amount"),
  // مبلغ دالری
  afghaniAmount: real("afghani_amount"),
  // مبلغ افغانی
  date: text2("date"),
  // تاریخ
  details: text2("details"),
  // تفصیلات
  createdAt: text2("created_at").default(sql2`CURRENT_TIMESTAMP`)
});
var customerBalances2 = sqliteTable("customer_balances", {
  id: text2("id").primaryKey().$defaultFn(() => crypto.randomUUID()),
  tenantName: text2("tenant_name").notNull(),
  // اسم مستاجر
  dollarBalance: real("dollar_balance"),
  // باقیات از درک دالری
  afghaniBalance: real("afghani_balance"),
  // باقیات از درک افغانی
  totalBalance: real("total_balance"),
  // مجموعه باقیات
  details: text2("details"),
  // تفصیلات
  createdAt: text2("created_at").default(sql2`CURRENT_TIMESTAMP`)
});
var employees2 = sqliteTable("employees", {
  id: text2("id").primaryKey().$defaultFn(() => crypto.randomUUID()),
  name: text2("name").notNull(),
  // اسم کارمند
  phone: text2("phone"),
  // شماره موبایل
  position: text2("position").notNull(),
  // وظیفه
  monthlySalaryAfghani: real("monthly_salary_afghani"),
  // معاش ماهوار افغانی
  date: text2("date"),
  // تاریخ
  summary: text2("summary"),
  // خلاصه
  details: text2("details"),
  // تفصیلات
  receipt: text2("receipt"),
  // درک
  usedBy: text2("used_by"),
  // مصرف شده توسط
  usedAmountAfghani: real("used_amount_afghani"),
  // مبلغ مصرف شده افغانی
  generalRevenueDeductionAfghani: real("general_revenue_deduction_afghani"),
  // کسر عواید از عواید عمومی افغانی
  shareholderDeductionAfghani: real("shareholder_deduction_afghani"),
  // کسر عواید از سهم هر سهم دار افغانی
  notes: text2("notes"),
  // یاد داشت
  remainingAfghani: real("remaining_afghani"),
  // الباقی افغانی
  createdAt: text2("created_at").default(sql2`CURRENT_TIMESTAMP`)
});
var cleaningServices2 = sqliteTable("cleaning_services", {
  id: text2("id").primaryKey().$defaultFn(() => crypto.randomUUID()),
  tenantName: text2("tenant_name").notNull(),
  // اسم مستاجرین
  shopNumber: text2("shop_number").notNull(),
  // نمبر دکاکین
  serviceMonths: text2("service_months"),
  // خدمات صفایی از ماه های
  totalAmountAfghani: real("total_amount_afghani"),
  // مبلغ مجموعی افغانی
  details: text2("details"),
  // تفصیلات
  remainingAfghani: real("remaining_afghani"),
  // الباقی افغانی
  createdAt: text2("created_at").default(sql2`CURRENT_TIMESTAMP`)
});
var miscellaneousRevenue2 = sqliteTable("miscellaneous_revenue", {
  id: text2("id").primaryKey().$defaultFn(() => crypto.randomUUID()),
  date: text2("date"),
  // تاریخ
  tenantName: text2("tenant_name").notNull(),
  // اسم مستاجرین
  shopNumber: text2("shop_number").notNull(),
  // نمبر دکاکین
  monthlyRentDollar: real("monthly_rent_dollar"),
  // اصل کرایه دکاکین ماه وار دالری
  monthlyRentAfghani: real("monthly_rent_afghani"),
  // اصل کرایه دکاکین ماه وار افغانی
  payableDollar: real("payable_dollar"),
  // مبلغ قابل پرداخت دالری
  payableAfghani: real("payable_afghani"),
  // مبلغ قابل پرداخت افغانی
  contractDue: text2("contract_due"),
  // معیاد قرار داد
  details: text2("details"),
  // تفصیلات
  currency: text2("currency").default("USD"),
  // نوع ارز
  monthlyPaymentDueDollar: text2("monthly_payment_due_dollar"),
  // معیاد پرداخت ماهوار دالری
  monthlyPaymentDueAfghani: text2("monthly_payment_due_afghani"),
  // معیاد پرداخت ماهوار افغانی
  startDate: text2("start_date"),
  // تاریخ شروع
  endDate: text2("end_date"),
  // تاریخ ختم
  remaining: real("remaining"),
  // الباقی
  createdAt: text2("created_at").default(sql2`CURRENT_TIMESTAMP`)
});
var electricityExpenses2 = sqliteTable("electricity_expenses", {
  id: text2("id").primaryKey().$defaultFn(() => crypto.randomUUID()),
  tenantName: text2("tenant_name").notNull(),
  // اسم مستاجرین
  shopNumber: text2("shop_number").notNull(),
  // نمبر دکاکین
  previousReading: real("previous_reading"),
  // صرفیه برق گذشته
  currentReading: real("current_reading"),
  // صرفیه برق حالیه
  consumedKilowatts: real("consumed_kilowatts"),
  // کیلووات مصرف شده
  pricePerKilowattAfghani: real("price_per_kilowatt_afghani"),
  // قیمت فی کیلووات افغانی
  totalAmountAfghani: real("total_amount_afghani"),
  // مبلغ مجموعی مصرف شده افغانی
  details: text2("details"),
  // تفصیلات
  remainingAfghani: real("remaining_afghani"),
  // الباقی افغانی
  createdAt: text2("created_at").default(sql2`CURRENT_TIMESTAMP`)
});
var shopRentalRevenue2 = sqliteTable("shop_rental_revenue", {
  id: text2("id").primaryKey().$defaultFn(() => crypto.randomUUID()),
  date: text2("date"),
  // تاریخ
  tenantName: text2("tenant_name").notNull(),
  // اسم مستاجرین
  fatherName: text2("father_name"),
  // ولد / اسم پدر
  shopNumber: text2("shop_number").notNull(),
  // نمبر دکاکین
  phone: text2("phone"),
  // شماره موبایل
  nationalId: text2("national_id"),
  // نمبر تذکره
  monthlyRentDollar: real("monthly_rent_dollar"),
  // اصل کرایه دکاکین ماه وار دالری
  monthlyRentAfghani: real("monthly_rent_afghani"),
  // اصل کرایه دکاکین ماه وار افغانی
  totalContractAmount: real("total_contract_amount"),
  // مجموع مبلغ قرار داد
  advancePayment: real("advance_payment"),
  // مبلغ پیش پرداخت
  advancePaymentCurrency: text2("advance_payment_currency").default("USD"),
  // ارز پیش پرداخت
  contractMonths: integer2("contract_months"),
  // مدت قرار داد (ماه)
  payableDollar: real("payable_dollar"),
  // مبلغ قابل پرداخت دالری
  payableAfghani: real("payable_afghani"),
  // مبلغ قابل پرداخت افغانی
  contractDue: text2("contract_due"),
  // معیاد قرار داد
  details: text2("details"),
  // تفصیلات
  monthlyPaymentDueDollar: text2("monthly_payment_due_dollar"),
  // معیاد پرداخت ماهوار دالری
  monthlyPaymentDueAfghani: text2("monthly_payment_due_afghani"),
  // معیاد پرداخت ماهوار افغانی
  startDate: text2("start_date"),
  // تاریخ شروع
  endDate: text2("end_date"),
  // تاریخ ختم
  remaining: real("remaining"),
  // الباقی
  createdAt: text2("created_at").default(sql2`CURRENT_TIMESTAMP`)
});
var receipts2 = sqliteTable("receipts", {
  id: text2("id").primaryKey().$defaultFn(() => crypto.randomUUID()),
  receiptNumber: text2("receipt_number").notNull(),
  // شماره رسید
  date: text2("date").notNull(),
  // تاریخ
  tenantName: text2("tenant_name").notNull(),
  // اسم مستاجر
  shopNumber: text2("shop_number"),
  // نمبر دکان
  paymentType: text2("payment_type").notNull(),
  // نوع پرداخت (کرایه، برق، صفایی)
  amountPaid: real("amount_paid").notNull(),
  // مبلغ پرداخت شده
  currency: text2("currency").notNull().default("USD"),
  // نوع ارز
  description: text2("description"),
  // توضیحات
  customerBalanceId: text2("customer_balance_id"),
  // ارتباط با باقیات مشتری
  createdAt: text2("created_at").default(sql2`CURRENT_TIMESTAMP`)
});
var notes2 = sqliteTable("notes", {
  id: text2("id").primaryKey().$defaultFn(() => crypto.randomUUID()),
  date: text2("date").notNull(),
  // تاریخ
  subject: text2("subject").notNull(),
  // موضوع مهم
  content: text2("content"),
  // محتوا
  createdAt: text2("created_at").default(sql2`CURRENT_TIMESTAMP`)
});
var expenses2 = sqliteTable("expenses", {
  id: text2("id").primaryKey().$defaultFn(() => crypto.randomUUID()),
  date: text2("date").notNull(),
  // تاریخ
  description: text2("description").notNull(),
  // توضیحات مصارف
  amount: text2("amount").notNull(),
  // مبلغ
  currency: text2("currency").notNull().default("USD"),
  // نوع ارز
  expenseType: text2("expense_type").notNull(),
  // نوع مصارف (general/individual)
  shareholderId: text2("shareholder_id"),
  // شناسه سهم‌دار (برای مصارف انفرادی)
  createdAt: text2("created_at").default(sql2`CURRENT_TIMESTAMP`)
});
var insertShareholderSchema2 = createInsertSchema2(shareholders2).omit({
  id: true,
  createdAt: true
}).extend({
  name: z2.string().min(1, "\u0646\u0627\u0645 \u0633\u0647\u0645\u200C\u062F\u0627\u0631 \u0627\u0644\u0632\u0627\u0645\u06CC \u0627\u0633\u062A"),
  sharePercentage: z2.string().min(1, "\u062F\u0631\u0635\u062F \u0633\u0647\u0645 \u0627\u0644\u0632\u0627\u0645\u06CC \u0627\u0633\u062A"),
  recipient: z2.string().optional(),
  dollarAmount: z2.string().optional(),
  afghaniAmount: z2.string().optional(),
  date: z2.string().optional(),
  details: z2.string().optional()
});
var insertCustomerBalanceSchema2 = createInsertSchema2(customerBalances2).omit({
  id: true,
  createdAt: true
}).extend({
  tenantName: z2.string().min(1, "\u0646\u0627\u0645 \u0645\u0633\u062A\u0627\u062C\u0631 \u0627\u0644\u0632\u0627\u0645\u06CC \u0627\u0633\u062A"),
  dollarBalance: z2.string().optional(),
  afghaniBalance: z2.string().optional(),
  totalBalance: z2.string().optional(),
  details: z2.string().optional()
});
var insertEmployeeSchema2 = createInsertSchema2(employees2).omit({
  id: true,
  createdAt: true
});
var insertCleaningServiceSchema2 = createInsertSchema2(cleaningServices2).omit({
  id: true,
  createdAt: true
});
var insertMiscellaneousRevenueSchema2 = createInsertSchema2(miscellaneousRevenue2).omit({
  id: true,
  createdAt: true
});
var insertElectricityExpenseSchema2 = createInsertSchema2(electricityExpenses2).omit({
  id: true,
  createdAt: true
});
var insertShopRentalRevenueSchema2 = createInsertSchema2(shopRentalRevenue2).omit({
  id: true,
  createdAt: true
}).extend({
  tenantName: z2.string().min(1, "\u0646\u0627\u0645 \u0645\u0633\u062A\u0627\u062C\u0631 \u0627\u0644\u0632\u0627\u0645\u06CC \u0627\u0633\u062A"),
  fatherName: z2.string().optional(),
  shopNumber: z2.string().min(1, "\u0646\u0645\u0628\u0631 \u062F\u06A9\u0627\u0646 \u0627\u0644\u0632\u0627\u0645\u06CC \u0627\u0633\u062A"),
  date: z2.string().optional(),
  phone: z2.string().optional(),
  nationalId: z2.string().optional(),
  monthlyRentDollar: z2.string().optional(),
  monthlyRentAfghani: z2.string().optional(),
  totalContractAmount: z2.string().optional(),
  advancePayment: z2.string().optional(),
  advancePaymentCurrency: z2.string().default("USD"),
  contractMonths: z2.coerce.number().min(1, "\u0645\u062F\u062A \u0642\u0631\u0627\u0631\u062F\u0627\u062F \u0627\u0644\u0632\u0627\u0645\u06CC \u0627\u0633\u062A"),
  payableDollar: z2.string().optional(),
  payableAfghani: z2.string().optional(),
  contractDue: z2.string().optional(),
  details: z2.string().optional(),
  monthlyPaymentDueDollar: z2.string().optional(),
  monthlyPaymentDueAfghani: z2.string().optional(),
  startDate: z2.string().optional(),
  endDate: z2.string().optional(),
  remaining: z2.string().optional()
});
var insertReceiptsSchema2 = createInsertSchema2(receipts2).omit({
  id: true,
  createdAt: true
}).extend({
  receiptNumber: z2.string().min(1, "\u0634\u0645\u0627\u0631\u0647 \u0631\u0633\u06CC\u062F \u0627\u0644\u0632\u0627\u0645\u06CC \u0627\u0633\u062A"),
  date: z2.string().min(1, "\u062A\u0627\u0631\u06CC\u062E \u0627\u0644\u0632\u0627\u0645\u06CC \u0627\u0633\u062A"),
  tenantName: z2.string().min(1, "\u0646\u0627\u0645 \u0645\u0633\u062A\u0627\u062C\u0631 \u0627\u0644\u0632\u0627\u0645\u06CC \u0627\u0633\u062A"),
  shopNumber: z2.string().optional(),
  paymentType: z2.string().min(1, "\u0646\u0648\u0639 \u067E\u0631\u062F\u0627\u062E\u062A \u0627\u0644\u0632\u0627\u0645\u06CC \u0627\u0633\u062A"),
  amountPaid: z2.string().min(1, "\u0645\u0628\u0644\u063A \u067E\u0631\u062F\u0627\u062E\u062A \u0627\u0644\u0632\u0627\u0645\u06CC \u0627\u0633\u062A"),
  currency: z2.string().default("USD"),
  description: z2.string().optional(),
  customerBalanceId: z2.string().optional()
});
var insertNotesSchema3 = createInsertSchema2(notes2).omit({
  id: true,
  createdAt: true
}).extend({
  date: z2.string().min(1, "\u062A\u0627\u0631\u06CC\u062E \u0627\u0644\u0632\u0627\u0645\u06CC \u0627\u0633\u062A"),
  subject: z2.string().min(1, "\u0645\u0648\u0636\u0648\u0639 \u0627\u0644\u0632\u0627\u0645\u06CC \u0627\u0633\u062A"),
  content: z2.string().optional()
});
var revenueDistributionHistory2 = sqliteTable("revenue_distribution_history", {
  id: text2("id").primaryKey().$defaultFn(() => crypto.randomUUID()),
  distributionDate: text2("distribution_date").notNull(),
  // تاریخ تقسیم
  distributionTitle: text2("distribution_title").notNull(),
  // عنوان تقسیم
  shareholderName: text2("shareholder_name").notNull(),
  // نام سهم‌دار
  sharePercentage: real("share_percentage").notNull(),
  // درصد سهم
  totalRevenueUSD: real("total_revenue_usd"),
  // کل عواید دلاری
  totalRevenueAFN: real("total_revenue_afn"),
  // کل عواید افغانی
  receiptRevenueUSD: real("receipt_revenue_usd"),
  // عواید رسیدات دلاری
  receiptRevenueAFN: real("receipt_revenue_afn"),
  // عواید رسیدات افغانی
  miscellaneousRevenueUSD: real("miscellaneous_revenue_usd"),
  // عواید متفرقه دلاری
  miscellaneousRevenueAFN: real("miscellaneous_revenue_afn"),
  // عواید متفرقه افغانی
  generalExpensesUSD: real("general_expenses_usd"),
  // مصارف عمومی دلاری
  generalExpensesAFN: real("general_expenses_afn"),
  // مصارف عمومی افغانی
  individualExpensesUSD: real("individual_expenses_usd"),
  // مصارف انفرادی دلاری
  individualExpensesAFN: real("individual_expenses_afn"),
  // مصارف انفرادی افغانی
  finalAmountUSD: real("final_amount_usd"),
  // مبلغ نهایی دلاری
  finalAmountAFN: real("final_amount_afn"),
  // مبلغ نهایی افغانی
  createdAt: text2("created_at").default(sql2`CURRENT_TIMESTAMP`)
});
var archivedReceipts2 = sqliteTable("archived_receipts", {
  id: text2("id").primaryKey().$defaultFn(() => crypto.randomUUID()),
  originalId: text2("original_id").notNull(),
  archivePeriod: text2("archive_period").notNull(),
  receiptNumber: text2("receipt_number").notNull(),
  date: text2("date").notNull(),
  tenantName: text2("tenant_name").notNull(),
  shopNumber: text2("shop_number"),
  paymentType: text2("payment_type").notNull(),
  amountPaid: real("amount_paid").notNull(),
  currency: text2("currency").default("USD"),
  description: text2("description"),
  customerBalanceId: text2("customer_balance_id"),
  originalCreatedAt: text2("original_created_at"),
  archivedAt: text2("archived_at").default(sql2`CURRENT_TIMESTAMP`)
});
var archivedExpenses2 = sqliteTable("archived_expenses", {
  id: text2("id").primaryKey().$defaultFn(() => crypto.randomUUID()),
  originalId: text2("original_id").notNull(),
  archivePeriod: text2("archive_period").notNull(),
  date: text2("date").notNull(),
  description: text2("description").notNull(),
  amount: real("amount").notNull(),
  currency: text2("currency").default("USD"),
  expenseType: text2("expense_type").notNull(),
  shareholderId: text2("shareholder_id"),
  originalCreatedAt: text2("original_created_at"),
  archivedAt: text2("archived_at").default(sql2`CURRENT_TIMESTAMP`)
});
var archivedMiscellaneousRevenue2 = sqliteTable("archived_miscellaneous_revenue", {
  id: text2("id").primaryKey().$defaultFn(() => crypto.randomUUID()),
  originalId: text2("original_id").notNull(),
  archivePeriod: text2("archive_period").notNull(),
  date: text2("date"),
  tenantName: text2("tenant_name").notNull(),
  shopNumber: text2("shop_number").notNull(),
  currency: text2("currency").default("USD"),
  monthlyRentDollar: real("monthly_rent_dollar"),
  monthlyRentAfghani: real("monthly_rent_afghani"),
  payableDollar: real("payable_dollar"),
  payableAfghani: real("payable_afghani"),
  contractDue: text2("contract_due"),
  details: text2("details"),
  monthlyPaymentDueDollar: text2("monthly_payment_due_dollar"),
  monthlyPaymentDueAfghani: text2("monthly_payment_due_afghani"),
  startDate: text2("start_date"),
  endDate: text2("end_date"),
  remaining: real("remaining"),
  originalCreatedAt: text2("original_created_at"),
  archivedAt: text2("archived_at").default(sql2`CURRENT_TIMESTAMP`)
});
var archivedElectricityExpenses2 = sqliteTable("archived_electricity_expenses", {
  id: text2("id").primaryKey().$defaultFn(() => crypto.randomUUID()),
  originalId: text2("original_id").notNull(),
  archivePeriod: text2("archive_period").notNull(),
  tenantName: text2("tenant_name").notNull(),
  shopNumber: text2("shop_number").notNull(),
  previousReading: text2("previous_reading"),
  currentReading: text2("current_reading"),
  consumedKilowatts: text2("consumed_kilowatts"),
  currency: text2("currency").default("AFN"),
  pricePerKilowattAfghani: text2("price_per_kilowatt_afghani"),
  pricePerKilowattDollar: text2("price_per_kilowatt_dollar"),
  totalAmountAfghani: text2("total_amount_afghani"),
  totalAmountDollar: text2("total_amount_dollar"),
  details: text2("details"),
  remainingAfghani: text2("remaining_afghani"),
  remainingDollar: text2("remaining_dollar"),
  originalCreatedAt: text2("original_created_at"),
  archivedAt: text2("archived_at").default(sql2`CURRENT_TIMESTAMP`)
});
var archivedCleaningServices2 = sqliteTable("archived_cleaning_services", {
  id: text2("id").primaryKey().$defaultFn(() => crypto.randomUUID()),
  originalId: text2("original_id").notNull(),
  archivePeriod: text2("archive_period").notNull(),
  tenantName: text2("tenant_name").notNull(),
  shopNumber: text2("shop_number").notNull(),
  serviceMonths: text2("service_months"),
  currency: text2("currency").default("AFN"),
  totalAmountAfghani: real("total_amount_afghani"),
  totalAmountDollar: real("total_amount_dollar"),
  details: text2("details"),
  remainingAfghani: real("remaining_afghani"),
  remainingDollar: real("remaining_dollar"),
  originalCreatedAt: text2("original_created_at"),
  archivedAt: text2("archived_at").default(sql2`CURRENT_TIMESTAMP`)
});
var insertExpensesSchema2 = createInsertSchema2(expenses2).omit({
  id: true,
  createdAt: true
}).extend({
  date: z2.string().min(1, "\u062A\u0627\u0631\u06CC\u062E \u0627\u0644\u0632\u0627\u0645\u06CC \u0627\u0633\u062A"),
  expenseNumber: z2.string().optional(),
  description: z2.string().min(1, "\u062A\u0648\u0636\u06CC\u062D\u0627\u062A \u0627\u0644\u0632\u0627\u0645\u06CC \u0627\u0633\u062A"),
  amount: z2.string().min(1, "\u0645\u0628\u0644\u063A \u0627\u0644\u0632\u0627\u0645\u06CC \u0627\u0633\u062A"),
  currency: z2.string().default("USD"),
  performedBy: z2.string().optional(),
  expenseType: z2.enum(["general", "individual"], {
    errorMap: () => ({ message: "\u0646\u0648\u0639 \u0645\u0635\u0627\u0631\u0641 \u0628\u0627\u06CC\u062F \u0639\u0645\u0648\u0645\u06CC \u06CC\u0627 \u0627\u0646\u0641\u0631\u0627\u062F\u06CC \u0628\u0627\u0634\u062F" })
  }),
  shareholderId: z2.string().optional()
});
var insertRevenueDistributionHistorySchema = createInsertSchema2(revenueDistributionHistory2).omit({
  id: true,
  createdAt: true
}).extend({
  distributionDate: z2.string().min(1, "\u062A\u0627\u0631\u06CC\u062E \u062A\u0642\u0633\u06CC\u0645 \u0627\u0644\u0632\u0627\u0645\u06CC \u0627\u0633\u062A"),
  distributionTitle: z2.string().min(1, "\u0639\u0646\u0648\u0627\u0646 \u062A\u0642\u0633\u06CC\u0645 \u0627\u0644\u0632\u0627\u0645\u06CC \u0627\u0633\u062A"),
  shareholderName: z2.string().min(1, "\u0646\u0627\u0645 \u0633\u0647\u0645\u200C\u062F\u0627\u0631 \u0627\u0644\u0632\u0627\u0645\u06CC \u0627\u0633\u062A"),
  sharePercentage: z2.string().min(1, "\u062F\u0631\u0635\u062F \u0633\u0647\u0645 \u0627\u0644\u0632\u0627\u0645\u06CC \u0627\u0633\u062A"),
  totalRevenueUSD: z2.string().optional(),
  totalRevenueAFN: z2.string().optional(),
  receiptRevenueUSD: z2.string().optional(),
  receiptRevenueAFN: z2.string().optional(),
  miscellaneousRevenueUSD: z2.string().optional(),
  miscellaneousRevenueAFN: z2.string().optional(),
  generalExpensesUSD: z2.string().optional(),
  generalExpensesAFN: z2.string().optional(),
  individualExpensesUSD: z2.string().optional(),
  individualExpensesAFN: z2.string().optional(),
  finalAmountUSD: z2.string().optional(),
  finalAmountAFN: z2.string().optional()
});

// server/working-sqlite-storage.ts
function generateId() {
  return "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g, function(c) {
    const r = Math.random() * 16 | 0;
    const v = c == "x" ? r : r & 3 | 8;
    return v.toString(16);
  });
}
var WorkingSQLiteStorage = class {
  db = getSQLiteDB();
  // Shareholders - Working correctly
  async getShareholders() {
    const result = await this.db.select().from(shareholders2);
    return result.map((row) => ({
      ...row,
      createdAt: row.createdAt ? new Date(row.createdAt) : null
    }));
  }
  async getShareholder(id) {
    const [shareholder] = await this.db.select().from(shareholders2).where(eq(shareholders2.id, id));
    return shareholder ? {
      ...shareholder,
      createdAt: shareholder.createdAt ? new Date(shareholder.createdAt) : null
    } : void 0;
  }
  async createShareholder(data) {
    const id = generateId();
    const now = (/* @__PURE__ */ new Date()).toISOString();
    const [result] = await this.db.insert(shareholders2).values({ ...data, id, createdAt: now }).returning();
    return {
      ...result,
      createdAt: result.createdAt ? new Date(result.createdAt) : null
    };
  }
  async updateShareholder(id, data) {
    const [result] = await this.db.update(shareholders2).set(data).where(eq(shareholders2.id, id)).returning();
    return result ? {
      ...result,
      createdAt: result.createdAt ? new Date(result.createdAt) : null
    } : void 0;
  }
  async deleteShareholder(id) {
    const result = await this.db.delete(shareholders2).where(eq(shareholders2.id, id));
    return result.changes > 0;
  }
  // Customer Balances - Fixed implementation
  async getCustomerBalances() {
    const result = await this.db.select().from(customerBalances2);
    return result.map((row) => ({
      ...row,
      createdAt: row.createdAt ? new Date(row.createdAt) : null
    }));
  }
  async getCustomerBalance(id) {
    const [balance] = await this.db.select().from(customerBalances2).where(eq(customerBalances2.id, id));
    return balance ? {
      ...balance,
      createdAt: balance.createdAt ? new Date(balance.createdAt) : null
    } : void 0;
  }
  async createCustomerBalance(data) {
    const id = generateId();
    const now = (/* @__PURE__ */ new Date()).toISOString();
    const [result] = await this.db.insert(customerBalances2).values({ ...data, id, createdAt: now }).returning();
    return {
      ...result,
      createdAt: result.createdAt ? new Date(result.createdAt) : null
    };
  }
  async updateCustomerBalance(id, data) {
    const [result] = await this.db.update(customerBalances2).set(data).where(eq(customerBalances2.id, id)).returning();
    return result ? {
      ...result,
      createdAt: result.createdAt ? new Date(result.createdAt) : null
    } : void 0;
  }
  async deleteCustomerBalance(id) {
    const result = await this.db.delete(customerBalances2).where(eq(customerBalances2.id, id));
    return result.changes > 0;
  }
  // Employees - Fixed implementation
  async getEmployees() {
    const result = await this.db.select().from(employees2);
    return result.map((row) => ({
      ...row,
      createdAt: row.createdAt ? new Date(row.createdAt) : null
    }));
  }
  async getEmployee(id) {
    const [employee] = await this.db.select().from(employees2).where(eq(employees2.id, id));
    return employee ? {
      ...employee,
      createdAt: employee.createdAt ? new Date(employee.createdAt) : null
    } : void 0;
  }
  async createEmployee(data) {
    const id = generateId();
    const now = (/* @__PURE__ */ new Date()).toISOString();
    const [result] = await this.db.insert(employees2).values({ ...data, id, createdAt: now }).returning();
    return {
      ...result,
      createdAt: result.createdAt ? new Date(result.createdAt) : null
    };
  }
  async updateEmployee(id, data) {
    const [result] = await this.db.update(employees2).set(data).where(eq(employees2.id, id)).returning();
    return result ? {
      ...result,
      createdAt: result.createdAt ? new Date(result.createdAt) : null
    } : void 0;
  }
  async deleteEmployee(id) {
    const result = await this.db.delete(employees2).where(eq(employees2.id, id));
    return result.changes > 0;
  }
  // Cleaning Services - Fixed implementation
  async getCleaningServices() {
    const result = await this.db.select().from(cleaningServices2);
    return result.map((row) => ({
      ...row,
      createdAt: row.createdAt ? new Date(row.createdAt) : null
    }));
  }
  async getCleaningService(id) {
    const [service] = await this.db.select().from(cleaningServices2).where(eq(cleaningServices2.id, id));
    return service ? {
      ...service,
      createdAt: service.createdAt ? new Date(service.createdAt) : null
    } : void 0;
  }
  async createCleaningService(data) {
    const id = generateId();
    const now = (/* @__PURE__ */ new Date()).toISOString();
    const [result] = await this.db.insert(cleaningServices2).values({ ...data, id, createdAt: now }).returning();
    return {
      ...result,
      createdAt: result.createdAt ? new Date(result.createdAt) : null
    };
  }
  async updateCleaningService(id, data) {
    const [result] = await this.db.update(cleaningServices2).set(data).where(eq(cleaningServices2.id, id)).returning();
    return result ? {
      ...result,
      createdAt: result.createdAt ? new Date(result.createdAt) : null
    } : void 0;
  }
  async deleteCleaningService(id) {
    const result = await this.db.delete(cleaningServices2).where(eq(cleaningServices2.id, id));
    return result.changes > 0;
  }
  // Electricity Expenses - Fixed implementation
  async getElectricityExpenses() {
    const result = await this.db.select().from(electricityExpenses2);
    return result.map((row) => ({
      ...row,
      createdAt: row.createdAt ? new Date(row.createdAt) : null
    }));
  }
  async getElectricityExpense(id) {
    const [expense] = await this.db.select().from(electricityExpenses2).where(eq(electricityExpenses2.id, id));
    return expense ? {
      ...expense,
      createdAt: expense.createdAt ? new Date(expense.createdAt) : null
    } : void 0;
  }
  async createElectricityExpense(data) {
    const id = generateId();
    const now = (/* @__PURE__ */ new Date()).toISOString();
    const [result] = await this.db.insert(electricityExpenses2).values({ ...data, id, createdAt: now }).returning();
    return {
      ...result,
      createdAt: result.createdAt ? new Date(result.createdAt) : null
    };
  }
  async updateElectricityExpense(id, data) {
    const [result] = await this.db.update(electricityExpenses2).set(data).where(eq(electricityExpenses2.id, id)).returning();
    return result ? {
      ...result,
      createdAt: result.createdAt ? new Date(result.createdAt) : null
    } : void 0;
  }
  async deleteElectricityExpense(id) {
    const result = await this.db.delete(electricityExpenses2).where(eq(electricityExpenses2.id, id));
    return result.changes > 0;
  }
  // Shop Rental Revenue - Fixed implementation
  async getShopRentalRevenues() {
    const result = await this.db.select().from(shopRentalRevenue2);
    return result.map((row) => ({
      ...row,
      createdAt: row.createdAt ? new Date(row.createdAt) : null
    }));
  }
  async getShopRentalRevenue(id) {
    const [revenue] = await this.db.select().from(shopRentalRevenue2).where(eq(shopRentalRevenue2.id, id));
    return revenue ? {
      ...revenue,
      createdAt: revenue.createdAt ? new Date(revenue.createdAt) : null
    } : void 0;
  }
  async createShopRentalRevenue(data) {
    const id = generateId();
    const now = (/* @__PURE__ */ new Date()).toISOString();
    const [result] = await this.db.insert(shopRentalRevenue2).values({ ...data, id, createdAt: now }).returning();
    return {
      ...result,
      createdAt: result.createdAt ? new Date(result.createdAt) : null
    };
  }
  async updateShopRentalRevenue(id, data) {
    const [result] = await this.db.update(shopRentalRevenue2).set(data).where(eq(shopRentalRevenue2.id, id)).returning();
    return result ? {
      ...result,
      createdAt: result.createdAt ? new Date(result.createdAt) : null
    } : void 0;
  }
  async deleteShopRentalRevenue(id) {
    const result = await this.db.delete(shopRentalRevenue2).where(eq(shopRentalRevenue2.id, id));
    return result.changes > 0;
  }
  // Miscellaneous Revenue - Fixed implementation
  async getMiscellaneousRevenues() {
    const result = await this.db.select().from(miscellaneousRevenue2);
    return result.map((row) => ({
      ...row,
      createdAt: row.createdAt ? new Date(row.createdAt) : null
    }));
  }
  async getMiscellaneousRevenue(id) {
    const [revenue] = await this.db.select().from(miscellaneousRevenue2).where(eq(miscellaneousRevenue2.id, id));
    return revenue ? {
      ...revenue,
      createdAt: revenue.createdAt ? new Date(revenue.createdAt) : null
    } : void 0;
  }
  async createMiscellaneousRevenue(data) {
    const id = generateId();
    const now = (/* @__PURE__ */ new Date()).toISOString();
    const [result] = await this.db.insert(miscellaneousRevenue2).values({ ...data, id, createdAt: now }).returning();
    return {
      ...result,
      createdAt: result.createdAt ? new Date(result.createdAt) : null
    };
  }
  async updateMiscellaneousRevenue(id, data) {
    const [result] = await this.db.update(miscellaneousRevenue2).set(data).where(eq(miscellaneousRevenue2.id, id)).returning();
    return result ? {
      ...result,
      createdAt: result.createdAt ? new Date(result.createdAt) : null
    } : void 0;
  }
  async deleteMiscellaneousRevenue(id) {
    const result = await this.db.delete(miscellaneousRevenue2).where(eq(miscellaneousRevenue2.id, id));
    return result.changes > 0;
  }
  // Clear all data - Fixed implementation
  async clearAllData() {
    try {
      await this.db.delete(shareholders2);
      await this.db.delete(customerBalances2);
      await this.db.delete(employees2);
      await this.db.delete(cleaningServices2);
      await this.db.delete(electricityExpenses2);
      await this.db.delete(shopRentalRevenue2);
      await this.db.delete(miscellaneousRevenue2);
      return true;
    } catch (error) {
      console.error("Error clearing all data:", error);
      return false;
    }
  }
  // Dashboard Statistics - Working implementation
  async getDashboardStats() {
    try {
      const [shareholdersResult] = await this.db.select({ count: count() }).from(shareholders2);
      const [employeesResult] = await this.db.select({ count: count() }).from(employees2);
      const [customersResult] = await this.db.select({ count: count() }).from(customerBalances2);
      const [receiptsResult] = await this.db.select({ count: count() }).from(receipts2);
      const allReceipts = await this.db.select({
        amountPaid: receipts2.amountPaid,
        currency: receipts2.currency
      }).from(receipts2);
      const totalReceiptsAmount = allReceipts.reduce((total, receipt) => {
        const amount = Number(receipt.amountPaid || 0);
        if (receipt.currency === "AFN") {
          return total + amount / 85;
        }
        return total + amount;
      }, 0);
      return {
        shareholdersCount: shareholdersResult.count || 0,
        employeesCount: employeesResult.count || 0,
        customerBalancesCount: customersResult.count || 0,
        totalRevenue: 0,
        // Simple implementation for now
        totalExpenses: 0,
        // Simple implementation for now
        receiptsCount: receiptsResult.count || 0,
        totalReceiptsAmount
      };
    } catch (error) {
      console.error("Error getting dashboard stats:", error);
      return {
        shareholdersCount: 0,
        employeesCount: 0,
        customerBalancesCount: 0,
        totalRevenue: 0,
        totalExpenses: 0,
        receiptsCount: 0,
        totalReceiptsAmount: 0
      };
    }
  }
  // Receipts methods - Added missing implementation
  async getReceipts() {
    try {
      const result = await this.db.select().from(receipts2);
      return result.map((row) => ({
        ...row,
        createdAt: row.createdAt ? new Date(row.createdAt) : null
      }));
    } catch (error) {
      console.error("Error getting receipts:", error);
      return [];
    }
  }
  async createReceipt(data) {
    const id = generateId();
    const now = (/* @__PURE__ */ new Date()).toISOString();
    const [result] = await this.db.insert(receipts2).values({ ...data, id, createdAt: now }).returning();
    return {
      ...result,
      createdAt: result.createdAt ? new Date(result.createdAt) : null
    };
  }
  async updateReceipt(id, data) {
    const [result] = await this.db.update(receipts2).set(data).where(eq(receipts2.id, id)).returning();
    return result ? {
      ...result,
      createdAt: result.createdAt ? new Date(result.createdAt) : null
    } : void 0;
  }
  async deleteReceipt(id) {
    await this.db.delete(receipts2).where(eq(receipts2.id, id));
  }
  // Notes methods - Added missing implementation
  async getNotes() {
    try {
      const result = await this.db.select().from(notes2);
      return result.map((row) => ({
        ...row,
        createdAt: row.createdAt ? new Date(row.createdAt) : null
      }));
    } catch (error) {
      console.error("Error getting notes:", error);
      return [];
    }
  }
  async createNote(data) {
    const id = generateId();
    const now = (/* @__PURE__ */ new Date()).toISOString();
    const [result] = await this.db.insert(notes2).values({ ...data, id, createdAt: now }).returning();
    return {
      ...result,
      createdAt: result.createdAt ? new Date(result.createdAt) : null
    };
  }
  async updateNote(id, data) {
    const [result] = await this.db.update(notes2).set(data).where(eq(notes2.id, id)).returning();
    return result ? {
      ...result,
      createdAt: result.createdAt ? new Date(result.createdAt) : null
    } : void 0;
  }
  async deleteNote(id) {
    await this.db.delete(notes2).where(eq(notes2.id, id));
  }
  async getRecentNotes() {
    try {
      const result = await this.db.select().from(notes2).orderBy(desc(notes2.createdAt)).limit(5);
      return result.map((row) => ({
        ...row,
        createdAt: row.createdAt ? new Date(row.createdAt) : null
      }));
    } catch (error) {
      console.error("Error getting recent notes:", error);
      return [];
    }
  }
  async getExpiringContracts() {
    try {
      const result = await this.db.select().from(shopRentalRevenue2).limit(10);
      return result.map((row) => ({
        ...row,
        createdAt: row.createdAt ? new Date(row.createdAt) : null
      }));
    } catch (error) {
      console.error("Error getting expiring contracts:", error);
      return [];
    }
  }
  async getExportData() {
    return {};
  }
  // Expenses methods
  async getExpenses() {
    try {
      const result = await this.db.select().from(expenses2);
      return result.map((row) => ({
        ...row,
        createdAt: row.createdAt ? new Date(row.createdAt) : null
      }));
    } catch (error) {
      console.error("Error fetching expenses:", error);
      return [];
    }
  }
  async getExpense(id) {
    const [expense] = await this.db.select().from(expenses2).where(eq(expenses2.id, id));
    return expense ? {
      ...expense,
      createdAt: expense.createdAt ? new Date(expense.createdAt) : null
    } : void 0;
  }
  async createExpense(data) {
    try {
      const id = generateId();
      const now = (/* @__PURE__ */ new Date()).toISOString();
      const [result] = await this.db.insert(expenses2).values({
        ...data,
        id,
        createdAt: now,
        currency: data.currency || "USD",
        expenseType: data.expenseType || "general"
      }).returning();
      return {
        ...result,
        createdAt: result.createdAt ? new Date(result.createdAt) : null
      };
    } catch (error) {
      console.error("Error creating expense:", error);
      throw error;
    }
  }
  async updateExpense(id, data) {
    const [result] = await this.db.update(expenses2).set(data).where(eq(expenses2.id, id)).returning();
    return result ? {
      ...result,
      createdAt: result.createdAt ? new Date(result.createdAt) : null
    } : void 0;
  }
  async deleteExpense(id) {
    const result = await this.db.delete(expenses2).where(eq(expenses2.id, id));
    return result.changes > 0;
  }
  // Revenue Distribution History methods
  async getRevenueDistributionHistory() {
    try {
      const result = await this.db.select().from(revenueDistributionHistory2).orderBy(desc(revenueDistributionHistory2.createdAt));
      return result.map((row) => ({
        ...row,
        createdAt: row.createdAt ? new Date(row.createdAt) : null
      }));
    } catch (error) {
      console.error("Error fetching revenue distribution history:", error);
      return [];
    }
  }
  async createRevenueDistributionHistory(data) {
    try {
      const id = generateId();
      const now = (/* @__PURE__ */ new Date()).toISOString();
      const [result] = await this.db.insert(revenueDistributionHistory2).values({ ...data, id, createdAt: now }).returning();
      return {
        ...result,
        createdAt: result.createdAt ? new Date(result.createdAt) : null
      };
    } catch (error) {
      console.error("Error creating revenue distribution history:", error);
      throw error;
    }
  }
  async saveDistributionAndClearData(distributionData, distributionTitle) {
    try {
      const distributionDate = (/* @__PURE__ */ new Date()).toISOString().split("T")[0];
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
          finalAmountAFN: distribution.finalAmountAFN.toString()
        });
      }
      await this.db.delete(receipts2);
      await this.db.delete(expenses2);
      await this.db.delete(miscellaneousRevenue2);
      return true;
    } catch (error) {
      console.error("Error saving distribution and clearing data:", error);
      return false;
    }
  }
  async deleteRevenueDistributionHistory(id) {
    const result = await this.db.delete(revenueDistributionHistory2).where(eq(revenueDistributionHistory2.id, id));
    return result.changes > 0;
  }
  // Archive data transfer methods
  async archiveAllData(archivePeriod) {
    try {
      const currentReceipts = await this.db.select().from(receipts2);
      const receiptsArchived = currentReceipts.length;
      for (const receipt of currentReceipts) {
        const id = generateId();
        await this.db.insert(archivedReceipts2).values({
          id,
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
          originalCreatedAt: receipt.createdAt
        });
      }
      const currentExpenses = await this.db.select().from(expenses2);
      const expensesArchived = currentExpenses.length;
      for (const expense of currentExpenses) {
        const id = generateId();
        await this.db.insert(archivedExpenses2).values({
          id,
          originalId: expense.id,
          archivePeriod,
          date: expense.date,
          description: expense.description,
          amount: expense.amount,
          currency: expense.currency,
          expenseType: expense.expenseType,
          shareholderId: expense.shareholderId,
          originalCreatedAt: expense.createdAt
        });
      }
      const currentMiscRevenue = await this.db.select().from(miscellaneousRevenue2);
      const miscRevenueArchived = currentMiscRevenue.length;
      for (const revenue of currentMiscRevenue) {
        const id = generateId();
        await this.db.insert(archivedMiscellaneousRevenue2).values({
          id,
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
          originalCreatedAt: revenue.createdAt
        });
      }
      const electricityArchiveResult = await this.archiveElectricityExpenses(archivePeriod);
      const electricityArchived = electricityArchiveResult.archivedCount;
      const currentCleaningServices = await this.db.select().from(cleaningServices2);
      const cleaningArchived = currentCleaningServices.length;
      for (const cleaningService of currentCleaningServices) {
        const id = generateId();
        await this.db.insert(archivedCleaningServices2).values({
          id,
          originalId: cleaningService.id,
          archivePeriod,
          tenantName: cleaningService.tenantName,
          shopNumber: cleaningService.shopNumber,
          serviceMonths: cleaningService.serviceMonths,
          currency: cleaningService.currency || "AFN",
          totalAmountAfghani: cleaningService.totalAmountAfghani,
          totalAmountDollar: null,
          details: cleaningService.details,
          remainingAfghani: cleaningService.remainingAfghani,
          remainingDollar: null,
          originalCreatedAt: cleaningService.createdAt
        });
      }
      return {
        receiptCount: receiptsArchived,
        expenseCount: expensesArchived,
        miscRevenueCount: miscRevenueArchived,
        electricityCount: electricityArchived,
        cleaningCount: cleaningArchived
      };
    } catch (error) {
      console.error("Error archiving data:", error);
      throw error;
    }
  }
  async archiveElectricityExpenses(periodName) {
    try {
      const currentExpenses = await this.getElectricityExpenses();
      if (currentExpenses.length === 0) {
        return { archivedCount: 0, updatedCount: 0 };
      }
      let archivedCount = 0;
      let updatedCount = 0;
      for (const expense of currentExpenses) {
        try {
          const id = generateId();
          await this.db.insert(archivedElectricityExpenses2).values({
            id,
            originalId: expense.id,
            archivePeriod: periodName,
            tenantName: expense.tenantName || "",
            shopNumber: expense.shopNumber || "",
            previousReading: expense.previousReading?.toString() || "0",
            currentReading: expense.currentReading?.toString() || "0",
            consumedKilowatts: expense.consumedKilowatts?.toString() || "0",
            currency: expense.currency || "AFN",
            pricePerKilowattAfghani: expense.pricePerKilowattAfghani?.toString() || "0",
            pricePerKilowattDollar: expense.pricePerKilowattDollar?.toString() || "0",
            totalAmountAfghani: expense.totalAmountAfghani?.toString() || "0",
            totalAmountDollar: expense.totalAmountDollar?.toString() || "0",
            details: expense.details || "",
            remainingAfghani: expense.remainingAfghani?.toString() || "0",
            remainingDollar: expense.remainingDollar?.toString() || "0",
            originalCreatedAt: expense.createdAt || (/* @__PURE__ */ new Date()).toISOString()
          });
          archivedCount++;
          await this.db.update(electricityExpenses2).set({
            previousReading: expense.currentReading || 0,
            currentReading: 0,
            consumedKilowatts: 0,
            totalAmountAfghani: 0,
            totalAmountDollar: 0,
            details: "",
            remainingAfghani: 0,
            remainingDollar: 0
          }).where(eq(electricityExpenses2.id, expense.id));
          updatedCount++;
        } catch (itemError) {
          console.error(`Error archiving expense ${expense.id}:`, itemError);
        }
      }
      return { archivedCount, updatedCount };
    } catch (error) {
      console.error("Error in archiveElectricityExpenses:", error);
      throw error;
    }
  }
  async getArchivedData(archivePeriod) {
    try {
      const where = archivePeriod ? eq(archivedReceipts2.archivePeriod, archivePeriod) : void 0;
      const [receipts3, expenses3, miscellaneousRevenue3, electricityExpenses3, cleaningServices3] = await Promise.all([
        this.db.select().from(archivedReceipts2).where(where),
        this.db.select().from(archivedExpenses2).where(archivePeriod ? eq(archivedExpenses2.archivePeriod, archivePeriod) : void 0),
        this.db.select().from(archivedMiscellaneousRevenue2).where(archivePeriod ? eq(archivedMiscellaneousRevenue2.archivePeriod, archivePeriod) : void 0),
        this.db.select().from(archivedElectricityExpenses2).where(archivePeriod ? eq(archivedElectricityExpenses2.archivePeriod, archivePeriod) : void 0),
        this.db.select().from(archivedCleaningServices2).where(archivePeriod ? eq(archivedCleaningServices2.archivePeriod, archivePeriod) : void 0)
      ]);
      return {
        receipts: receipts3,
        expenses: expenses3,
        miscellaneousRevenue: miscellaneousRevenue3,
        electricityExpenses: electricityExpenses3,
        cleaningServices: cleaningServices3
      };
    } catch (error) {
      console.error("Error getting archived data:", error);
      throw error;
    }
  }
  async getArchivedElectricityExpenses() {
    const result = await this.db.select().from(archivedElectricityExpenses2).orderBy(desc(archivedElectricityExpenses2.archivedAt));
    return result;
  }
  async clearMainTablesAfterArchive() {
    try {
      const currentElectricityExpenses = await this.db.select().from(electricityExpenses2);
      await this.db.delete(receipts2);
      await this.db.delete(expenses2);
      await this.db.delete(miscellaneousRevenue2);
      await this.db.delete(cleaningServices2);
      await this.db.delete(electricityExpenses2);
      for (const expense of currentElectricityExpenses) {
        const id = generateId();
        const now = (/* @__PURE__ */ new Date()).toISOString();
        await this.db.insert(electricityExpenses2).values({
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
          details: "",
          remainingAfghani: 0,
          remainingDollar: 0,
          createdAt: now
        });
      }
      return true;
    } catch (error) {
      console.error("Error clearing main tables after archive:", error);
      return false;
    }
  }
  // Additional missing methods for customer accounts
  async getShopRentalsByCustomer(customerBalanceId) {
    try {
      const rentals = await this.db.select().from(shopRentalRevenue2).where(eq(shopRentalRevenue2.tenantName, customerBalanceId));
      return rentals.map((rental) => ({
        ...rental,
        createdAt: rental.createdAt ? new Date(rental.createdAt) : null
      }));
    } catch (error) {
      console.error("Error getting shop rentals by customer:", error);
      return [];
    }
  }
  async getReceiptsByCustomer(customerBalanceId) {
    try {
      const receipts3 = await this.db.select().from(receipts2).where(eq(receipts2.customerBalanceId, customerBalanceId));
      return receipts3.map((receipt) => ({
        ...receipt,
        createdAt: receipt.createdAt ? new Date(receipt.createdAt) : null
      }));
    } catch (error) {
      console.error("Error getting receipts by customer:", error);
      return [];
    }
  }
};

// server/storage-factory.ts
async function createStorage() {
  const storageType = "sqlite";
  console.log(`Initializing storage: ${storageType}`);
  if (storageType === "sqlite") {
    initSQLiteDB();
    return new WorkingSQLiteStorage();
  } else {
    const { DatabaseStorage: DatabaseStorage2 } = await Promise.resolve().then(() => (init_storage(), storage_exports));
    return new DatabaseStorage2();
  }
}
var storagePromise = createStorage();

// server/index.ts
var app = express2();
app.use(express2.json());
app.use(express2.urlencoded({ extended: false }));
app.use((req, res, next) => {
  const start = Date.now();
  const path4 = req.path;
  let capturedJsonResponse = void 0;
  const originalResJson = res.json;
  res.json = function(bodyJson, ...args) {
    capturedJsonResponse = bodyJson;
    return originalResJson.apply(res, [bodyJson, ...args]);
  };
  res.on("finish", () => {
    const duration = Date.now() - start;
    if (path4.startsWith("/api")) {
      let logLine = `${req.method} ${path4} ${res.statusCode} in ${duration}ms`;
      if (capturedJsonResponse) {
        logLine += ` :: ${JSON.stringify(capturedJsonResponse)}`;
      }
      if (logLine.length > 80) {
        logLine = logLine.slice(0, 79) + "\u2026";
      }
      log(logLine);
    }
  });
  next();
});
(async () => {
  console.log("Initializing storage...");
  const storage2 = await storagePromise;
  const server = await registerRoutes(app, storage2);
  app.use((err, _req, res, _next) => {
    const status = err.status || err.statusCode || 500;
    const message = err.message || "Internal Server Error";
    res.status(status).json({ message });
    throw err;
  });
  if (app.get("env") === "development") {
    await setupVite(app, server);
  } else {
    serveStatic(app);
  }
  const port = parseInt(process.env.PORT || "2000", 10);
  server.listen(port, "0.0.0.0", () => {
    log(`serving on port ${port}`);
  });
})();
