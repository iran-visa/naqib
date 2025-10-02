var __defProp = Object.defineProperty;
var __export = (target, all) => {
  for (var name in all)
    __defProp(target, name, { get: all[name], enumerable: true });
};

// server/index.ts
import express2 from "express";

// server/routes.ts
import { createServer } from "http";

// shared/schema.ts
var schema_exports = {};
__export(schema_exports, {
  cleaningServices: () => cleaningServices,
  customerBalances: () => customerBalances,
  electricityExpenses: () => electricityExpenses,
  employees: () => employees,
  insertCleaningServiceSchema: () => insertCleaningServiceSchema,
  insertCustomerBalanceSchema: () => insertCustomerBalanceSchema,
  insertElectricityExpenseSchema: () => insertElectricityExpenseSchema,
  insertEmployeeSchema: () => insertEmployeeSchema,
  insertMiscellaneousRevenueSchema: () => insertMiscellaneousRevenueSchema,
  insertRevenueDistributionSchema: () => insertRevenueDistributionSchema,
  insertShareholderSchema: () => insertShareholderSchema,
  insertShopRentalRevenueSchema: () => insertShopRentalRevenueSchema,
  insertUserSchema: () => insertUserSchema,
  miscellaneousRevenue: () => miscellaneousRevenue,
  revenueDistribution: () => revenueDistribution,
  shareholders: () => shareholders,
  shopRentalRevenue: () => shopRentalRevenue,
  users: () => users
});
import { sql } from "drizzle-orm";
import { pgTable, text, varchar, numeric, timestamp } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";
var shareholders = pgTable("shareholders", {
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
var customerBalances = pgTable("customer_balances", {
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
var employees = pgTable("employees", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  name: text("name").notNull(),
  // اسم کارمند
  position: text("position").notNull(),
  // وظیفه
  monthlySalary: numeric("monthly_salary", { precision: 15, scale: 2 }),
  // معاش ماهوار
  date: text("date"),
  // تاریخ
  details: text("details"),
  // تفصیلات
  receipt: text("receipt"),
  // درک
  usedBy: text("used_by"),
  // مصرف شده توسط
  usedAmount: numeric("used_amount", { precision: 15, scale: 2 }),
  // مبلغ مصرف شده
  generalRevenueDeduction: numeric("general_revenue_deduction", { precision: 15, scale: 2 }),
  // کسر عواید از عواید عمومی
  shareholderDeduction: numeric("shareholder_deduction", { precision: 15, scale: 2 }),
  // کسر عواید از سهم هر سهم دار
  notes: text("notes"),
  // یاد داشت
  remaining: numeric("remaining", { precision: 15, scale: 2 }),
  // الباقی
  createdAt: timestamp("created_at").defaultNow()
});
var cleaningServices = pgTable("cleaning_services", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  tenantName: text("tenant_name").notNull(),
  // اسم مستاجرین
  shopNumber: text("shop_number").notNull(),
  // نمبر دکاکین
  serviceMonths: text("service_months"),
  // خدمات صفایی از ماه های
  totalAmount: numeric("total_amount", { precision: 15, scale: 2 }),
  // مبلغ مجموعی
  details: text("details"),
  // تفصیلات
  remaining: numeric("remaining", { precision: 15, scale: 2 }),
  // الباقی
  createdAt: timestamp("created_at").defaultNow()
});
var miscellaneousRevenue = pgTable("miscellaneous_revenue", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  date: text("date"),
  // تاریخ
  tenantName: text("tenant_name").notNull(),
  // اسم مستاجرین
  shopNumber: text("shop_number").notNull(),
  // نمبر دکاکین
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
var electricityExpenses = pgTable("electricity_expenses", {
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
  pricePerKilowatt: numeric("price_per_kilowatt", { precision: 10, scale: 2 }),
  // قیمت فی کیلووات
  totalAmount: numeric("total_amount", { precision: 15, scale: 2 }),
  // مبلغ مجموعی مصرف شده
  details: text("details"),
  // تفصیلات
  remaining: numeric("remaining", { precision: 15, scale: 2 }),
  // الباقی
  createdAt: timestamp("created_at").defaultNow()
});
var shopRentalRevenue = pgTable("shop_rental_revenue", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  date: text("date"),
  // تاریخ
  tenantName: text("tenant_name").notNull(),
  // اسم مستاجرین
  shopNumber: text("shop_number").notNull(),
  // نمبر دکاکین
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
var revenueDistribution = pgTable("revenue_distribution", {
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
var insertShareholderSchema = createInsertSchema(shareholders).omit({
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
var insertCustomerBalanceSchema = createInsertSchema(customerBalances).omit({
  id: true,
  createdAt: true
}).extend({
  tenantName: z.string().min(1, "\u0646\u0627\u0645 \u0645\u0633\u062A\u0627\u062C\u0631 \u0627\u0644\u0632\u0627\u0645\u06CC \u0627\u0633\u062A"),
  dollarBalance: z.string().optional(),
  afghaniBalance: z.string().optional(),
  totalBalance: z.string().optional(),
  details: z.string().optional()
});
var insertEmployeeSchema = createInsertSchema(employees).omit({
  id: true,
  createdAt: true
});
var insertCleaningServiceSchema = createInsertSchema(cleaningServices).omit({
  id: true,
  createdAt: true
});
var insertMiscellaneousRevenueSchema = createInsertSchema(miscellaneousRevenue).omit({
  id: true,
  createdAt: true
});
var insertElectricityExpenseSchema = createInsertSchema(electricityExpenses).omit({
  id: true,
  createdAt: true
});
var insertShopRentalRevenueSchema = createInsertSchema(shopRentalRevenue).omit({
  id: true,
  createdAt: true
});
var insertRevenueDistributionSchema = createInsertSchema(revenueDistribution).omit({
  id: true,
  createdAt: true
});
var users = pgTable("users", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  username: text("username").notNull().unique(),
  password: text("password").notNull()
});
var insertUserSchema = createInsertSchema(users).pick({
  username: true,
  password: true
});

// server/routes.ts
async function registerRoutes(app2, storage3) {
  app2.delete("/api/clear-all-data", async (req, res) => {
    try {
      const success = await storage3.clearAllData();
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
      const stats = await storage3.getDashboardStats();
      res.json(stats);
    } catch (error) {
      console.error("Error in dashboard-stats endpoint:", error);
      res.status(500).json({ error: "Failed to fetch dashboard statistics" });
    }
  });
  app2.get("/api/shareholders", async (req, res) => {
    try {
      const shareholders3 = await storage3.getShareholders();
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
      const shareholder = await storage3.createShareholder(validationResult.data);
      res.status(201).json(shareholder);
    } catch (error) {
      console.error("Error creating shareholder:", error);
      res.status(500).json({ error: "Failed to create shareholder" });
    }
  });
  app2.put("/api/shareholders/:id", async (req, res) => {
    try {
      const validationResult = insertShareholderSchema.partial().safeParse(req.body);
      if (!validationResult.success) {
        return res.status(400).json({
          error: "Invalid input data",
          details: validationResult.error.errors
        });
      }
      const shareholder = await storage3.updateShareholder(req.params.id, validationResult.data);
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
      const success = await storage3.deleteShareholder(req.params.id);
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
      const employees3 = await storage3.getEmployees();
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
      const employee = await storage3.createEmployee(validationResult.data);
      res.status(201).json(employee);
    } catch (error) {
      console.error("Error creating employee:", error);
      res.status(500).json({ error: "Failed to create employee" });
    }
  });
  app2.put("/api/employees/:id", async (req, res) => {
    try {
      const validationResult = insertEmployeeSchema.partial().safeParse(req.body);
      if (!validationResult.success) {
        return res.status(400).json({
          error: "Invalid input data",
          details: validationResult.error.errors
        });
      }
      const employee = await storage3.updateEmployee(req.params.id, validationResult.data);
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
      const success = await storage3.deleteEmployee(req.params.id);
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
      const balances = await storage3.getCustomerBalances();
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
      const balance = await storage3.createCustomerBalance(validationResult.data);
      res.status(201).json(balance);
    } catch (error) {
      console.error("Error creating customer balance:", error);
      res.status(500).json({ error: "Failed to create customer balance" });
    }
  });
  app2.put("/api/customer-balances/:id", async (req, res) => {
    try {
      const validationResult = insertCustomerBalanceSchema.partial().safeParse(req.body);
      if (!validationResult.success) {
        return res.status(400).json({
          error: "Invalid input data",
          details: validationResult.error.errors
        });
      }
      const balance = await storage3.updateCustomerBalance(req.params.id, validationResult.data);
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
      const success = await storage3.deleteCustomerBalance(req.params.id);
      if (!success) {
        return res.status(404).json({ error: "Customer balance not found" });
      }
      res.json({ success: true });
    } catch (error) {
      console.error("Error deleting customer balance:", error);
      res.status(500).json({ error: "Failed to delete customer balance" });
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

// server/db.ts
import { Pool, neonConfig } from "@neondatabase/serverless";
import { drizzle } from "drizzle-orm/neon-serverless";
import ws from "ws";
neonConfig.webSocketConstructor = ws;
if (!process.env.DATABASE_URL) {
  throw new Error(
    "DATABASE_URL must be set. Did you forget to provision a database?"
  );
}
var pool = new Pool({ connectionString: process.env.DATABASE_URL });
var db = drizzle({ client: pool, schema: schema_exports });

// server/storage.ts
import { eq, count, sum } from "drizzle-orm";
var DatabaseStorage = class {
  // Shareholders
  async getShareholders() {
    return await db.select().from(shareholders);
  }
  async getShareholder(id) {
    const [shareholder] = await db.select().from(shareholders).where(eq(shareholders.id, id));
    return shareholder || void 0;
  }
  async createShareholder(insertShareholder) {
    const [shareholder] = await db.insert(shareholders).values(insertShareholder).returning();
    return shareholder;
  }
  async updateShareholder(id, updates) {
    const [shareholder] = await db.update(shareholders).set(updates).where(eq(shareholders.id, id)).returning();
    return shareholder || void 0;
  }
  async deleteShareholder(id) {
    const result = await db.delete(shareholders).where(eq(shareholders.id, id));
    return result.rowCount !== null && result.rowCount > 0;
  }
  // Customer Balances
  async getCustomerBalances() {
    return await db.select().from(customerBalances);
  }
  async getCustomerBalance(id) {
    const [balance] = await db.select().from(customerBalances).where(eq(customerBalances.id, id));
    return balance || void 0;
  }
  async createCustomerBalance(insertBalance) {
    const [balance] = await db.insert(customerBalances).values(insertBalance).returning();
    return balance;
  }
  async updateCustomerBalance(id, updates) {
    const [balance] = await db.update(customerBalances).set(updates).where(eq(customerBalances.id, id)).returning();
    return balance || void 0;
  }
  async deleteCustomerBalance(id) {
    const result = await db.delete(customerBalances).where(eq(customerBalances.id, id));
    return result.rowCount !== null && result.rowCount > 0;
  }
  // Employees
  async getEmployees() {
    return await db.select().from(employees);
  }
  async getEmployee(id) {
    const [employee] = await db.select().from(employees).where(eq(employees.id, id));
    return employee || void 0;
  }
  async createEmployee(insertEmployee) {
    const [employee] = await db.insert(employees).values(insertEmployee).returning();
    return employee;
  }
  async updateEmployee(id, updates) {
    const [employee] = await db.update(employees).set(updates).where(eq(employees.id, id)).returning();
    return employee || void 0;
  }
  async deleteEmployee(id) {
    const result = await db.delete(employees).where(eq(employees.id, id));
    return result.rowCount !== null && result.rowCount > 0;
  }
  // Cleaning Services
  async getCleaningServices() {
    return await db.select().from(cleaningServices);
  }
  async getCleaningService(id) {
    const [service] = await db.select().from(cleaningServices).where(eq(cleaningServices.id, id));
    return service || void 0;
  }
  async createCleaningService(insertService) {
    const [service] = await db.insert(cleaningServices).values(insertService).returning();
    return service;
  }
  async updateCleaningService(id, updates) {
    const [service] = await db.update(cleaningServices).set(updates).where(eq(cleaningServices.id, id)).returning();
    return service || void 0;
  }
  async deleteCleaningService(id) {
    const result = await db.delete(cleaningServices).where(eq(cleaningServices.id, id));
    return result.rowCount !== null && result.rowCount > 0;
  }
  // Electricity Expenses
  async getElectricityExpenses() {
    return await db.select().from(electricityExpenses);
  }
  async getElectricityExpense(id) {
    const [expense] = await db.select().from(electricityExpenses).where(eq(electricityExpenses.id, id));
    return expense || void 0;
  }
  async createElectricityExpense(insertExpense) {
    const [expense] = await db.insert(electricityExpenses).values(insertExpense).returning();
    return expense;
  }
  async updateElectricityExpense(id, updates) {
    const [expense] = await db.update(electricityExpenses).set(updates).where(eq(electricityExpenses.id, id)).returning();
    return expense || void 0;
  }
  async deleteElectricityExpense(id) {
    const result = await db.delete(electricityExpenses).where(eq(electricityExpenses.id, id));
    return result.rowCount !== null && result.rowCount > 0;
  }
  // Shop Rental Revenues
  async getShopRentalRevenues() {
    return await db.select().from(shopRentalRevenue);
  }
  async getShopRentalRevenue(id) {
    const [revenue] = await db.select().from(shopRentalRevenue).where(eq(shopRentalRevenue.id, id));
    return revenue || void 0;
  }
  async createShopRentalRevenue(insertRevenue) {
    const [revenue] = await db.insert(shopRentalRevenue).values(insertRevenue).returning();
    return revenue;
  }
  async updateShopRentalRevenue(id, updates) {
    const [revenue] = await db.update(shopRentalRevenue).set(updates).where(eq(shopRentalRevenue.id, id)).returning();
    return revenue || void 0;
  }
  async deleteShopRentalRevenue(id) {
    const result = await db.delete(shopRentalRevenue).where(eq(shopRentalRevenue.id, id));
    return result.rowCount !== null && result.rowCount > 0;
  }
  // Miscellaneous Revenues
  async getMiscellaneousRevenues() {
    return await db.select().from(miscellaneousRevenue);
  }
  async getMiscellaneousRevenue(id) {
    const [revenue] = await db.select().from(miscellaneousRevenue).where(eq(miscellaneousRevenue.id, id));
    return revenue || void 0;
  }
  async createMiscellaneousRevenue(insertRevenue) {
    const [revenue] = await db.insert(miscellaneousRevenue).values(insertRevenue).returning();
    return revenue;
  }
  async updateMiscellaneousRevenue(id, updates) {
    const [revenue] = await db.update(miscellaneousRevenue).set(updates).where(eq(miscellaneousRevenue.id, id)).returning();
    return revenue || void 0;
  }
  async deleteMiscellaneousRevenue(id) {
    const result = await db.delete(miscellaneousRevenue).where(eq(miscellaneousRevenue.id, id));
    return result.rowCount !== null && result.rowCount > 0;
  }
  async clearAllData() {
    try {
      await db.delete(revenueDistribution);
      await db.delete(miscellaneousRevenue);
      await db.delete(shopRentalRevenue);
      await db.delete(electricityExpenses);
      await db.delete(cleaningServices);
      await db.delete(employees);
      await db.delete(customerBalances);
      await db.delete(shareholders);
      return true;
    } catch (error) {
      console.error("Error clearing all data:", error);
      return false;
    }
  }
  async getDashboardStats() {
    try {
      const [shareholdersResult] = await db.select({ count: count() }).from(shareholders);
      const shareholdersCount = shareholdersResult?.count || 0;
      const [employeesResult] = await db.select({ count: count() }).from(employees);
      const employeesCount = employeesResult?.count || 0;
      const [customerBalancesResult] = await db.select({ count: count() }).from(customerBalances);
      const customerBalancesCount = customerBalancesResult?.count || 0;
      const [revenueResult] = await db.select({
        totalDollar: sum(shopRentalRevenue.monthlyRentDollar),
        totalAfghani: sum(shopRentalRevenue.monthlyRentAfghani)
      }).from(shopRentalRevenue);
      const totalRevenue = Number(revenueResult?.totalDollar || 0);
      const [expensesResult] = await db.select({
        totalElectricity: sum(electricityExpenses.totalAmount)
      }).from(electricityExpenses);
      const [salariesResult] = await db.select({
        totalSalaries: sum(employees.monthlySalary)
      }).from(employees);
      const totalExpenses = Number(expensesResult?.totalElectricity || 0) + Number(salariesResult?.totalSalaries || 0);
      return {
        shareholdersCount,
        employeesCount,
        customerBalancesCount,
        totalRevenue,
        totalExpenses
      };
    } catch (error) {
      console.error("Error getting dashboard stats:", error);
      return {
        shareholdersCount: 0,
        employeesCount: 0,
        customerBalancesCount: 0,
        totalRevenue: 0,
        totalExpenses: 0
      };
    }
  }
};
var storage = new DatabaseStorage();

// server/storage-sqlite.ts
import { eq as eq2, count as count2, sum as sum2 } from "drizzle-orm";

// server/db-sqlite.ts
import Database from "better-sqlite3";
import { drizzle as drizzle2 } from "drizzle-orm/better-sqlite3";
import path3 from "path";
import fs2 from "fs";
var db2;
function initSQLiteDB(dbPath) {
  try {
    const defaultPath = process.env.DATABASE_URL || path3.join("./data", "almadina.db");
    const databasePath = dbPath || defaultPath;
    const dbDir = path3.dirname(databasePath);
    if (!fs2.existsSync(dbDir)) {
      fs2.mkdirSync(dbDir, { recursive: true });
    }
    console.log(`Initializing SQLite database at: ${databasePath}`);
    const sqlite = new Database(databasePath);
    sqlite.pragma("foreign_keys = ON");
    db2 = drizzle2(sqlite);
    createTables();
    return db2;
  } catch (error) {
    console.error("Failed to initialize SQLite database:", error);
    throw error;
  }
}
function createTables() {
  const sqlite = db2._.session.db;
  sqlite.exec(`
    CREATE TABLE IF NOT EXISTS shareholders (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      phone TEXT,
      email TEXT,
      national_id TEXT,
      share_percentage REAL NOT NULL,
      notes TEXT
    );

    CREATE TABLE IF NOT EXISTS employees (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      phone TEXT,
      email TEXT,
      national_id TEXT,
      position TEXT NOT NULL,
      salary REAL NOT NULL,
      hire_date TEXT NOT NULL,
      notes TEXT
    );

    CREATE TABLE IF NOT EXISTS customer_balances (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      customer_name TEXT NOT NULL,
      phone TEXT,
      email TEXT,
      current_balance REAL NOT NULL DEFAULT 0,
      notes TEXT
    );

    CREATE TABLE IF NOT EXISTS cleaning_services (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      service_date TEXT NOT NULL,
      service_type TEXT NOT NULL,
      cost REAL NOT NULL,
      contractor_name TEXT,
      notes TEXT
    );

    CREATE TABLE IF NOT EXISTS electricity_expenses (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      bill_date TEXT NOT NULL,
      amount REAL NOT NULL,
      meter_reading REAL,
      bill_number TEXT,
      notes TEXT
    );

    CREATE TABLE IF NOT EXISTS shop_rental_revenue (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      shop_number TEXT NOT NULL,
      tenant_name TEXT NOT NULL,
      monthly_rent REAL NOT NULL,
      payment_date TEXT NOT NULL,
      notes TEXT
    );

    CREATE TABLE IF NOT EXISTS financial_transactions (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      transaction_type TEXT NOT NULL,
      amount REAL NOT NULL,
      description TEXT NOT NULL,
      category TEXT NOT NULL,
      transaction_date TEXT NOT NULL,
      notes TEXT
    );

    CREATE TABLE IF NOT EXISTS monthly_reports (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      month TEXT NOT NULL,
      total_income REAL NOT NULL DEFAULT 0,
      total_expenses REAL NOT NULL DEFAULT 0,
      net_profit REAL NOT NULL DEFAULT 0,
      notes TEXT
    );
  `);
  console.log("SQLite tables created successfully");
}
function getSQLiteDB() {
  if (!db2) {
    throw new Error("SQLite database not initialized. Call initSQLiteDB() first.");
  }
  return db2;
}
if (process.env.STORAGE === "sqlite") {
  initSQLiteDB();
}

// shared/sqlite-schema.ts
import { sqliteTable, text as text2, integer as integer2, real } from "drizzle-orm/sqlite-core";
import { createInsertSchema as createInsertSchema2 } from "drizzle-zod";
var shareholders2 = sqliteTable("shareholders", {
  id: integer2("id").primaryKey({ autoIncrement: true }),
  name: text2("name").notNull(),
  phone: text2("phone"),
  email: text2("email"),
  nationalId: text2("national_id"),
  sharePercentage: real("share_percentage").notNull(),
  notes: text2("notes")
});
var employees2 = sqliteTable("employees", {
  id: integer2("id").primaryKey({ autoIncrement: true }),
  name: text2("name").notNull(),
  phone: text2("phone"),
  email: text2("email"),
  nationalId: text2("national_id"),
  position: text2("position").notNull(),
  salary: real("salary").notNull(),
  hireDate: text2("hire_date").notNull(),
  notes: text2("notes")
});
var customerBalances2 = sqliteTable("customer_balances", {
  id: integer2("id").primaryKey({ autoIncrement: true }),
  customerName: text2("customer_name").notNull(),
  phone: text2("phone"),
  email: text2("email"),
  currentBalance: real("current_balance").notNull().default(0),
  notes: text2("notes")
});
var cleaningServices2 = sqliteTable("cleaning_services", {
  id: integer2("id").primaryKey({ autoIncrement: true }),
  serviceDate: text2("service_date").notNull(),
  serviceType: text2("service_type").notNull(),
  cost: real("cost").notNull(),
  contractorName: text2("contractor_name"),
  notes: text2("notes")
});
var electricityExpenses2 = sqliteTable("electricity_expenses", {
  id: integer2("id").primaryKey({ autoIncrement: true }),
  billDate: text2("bill_date").notNull(),
  amount: real("amount").notNull(),
  meterReading: real("meter_reading"),
  billNumber: text2("bill_number"),
  notes: text2("notes")
});
var shopRentalRevenue2 = sqliteTable("shop_rental_revenue", {
  id: integer2("id").primaryKey({ autoIncrement: true }),
  shopNumber: text2("shop_number").notNull(),
  tenantName: text2("tenant_name").notNull(),
  monthlyRent: real("monthly_rent").notNull(),
  paymentDate: text2("payment_date").notNull(),
  notes: text2("notes")
});
var financialTransactions = sqliteTable("financial_transactions", {
  id: integer2("id").primaryKey({ autoIncrement: true }),
  transactionType: text2("transaction_type").notNull(),
  // 'income' or 'expense'
  amount: real("amount").notNull(),
  description: text2("description").notNull(),
  category: text2("category").notNull(),
  transactionDate: text2("transaction_date").notNull(),
  notes: text2("notes")
});
var monthlyReports = sqliteTable("monthly_reports", {
  id: integer2("id").primaryKey({ autoIncrement: true }),
  month: text2("month").notNull(),
  // 'YYYY-MM' format
  totalIncome: real("total_income").notNull().default(0),
  totalExpenses: real("total_expenses").notNull().default(0),
  netProfit: real("net_profit").notNull().default(0),
  notes: text2("notes")
});
var insertShareholderSchema2 = createInsertSchema2(shareholders2).omit({ id: true });
var insertEmployeeSchema2 = createInsertSchema2(employees2).omit({ id: true });
var insertCustomerBalanceSchema2 = createInsertSchema2(customerBalances2).omit({ id: true });
var insertCleaningServiceSchema3 = createInsertSchema2(cleaningServices2).omit({ id: true });
var insertElectricityExpenseSchema3 = createInsertSchema2(electricityExpenses2).omit({ id: true });
var insertShopRentalRevenueSchema3 = createInsertSchema2(shopRentalRevenue2).omit({ id: true });
var insertFinancialTransactionSchema = createInsertSchema2(financialTransactions).omit({ id: true });
var insertMonthlyReportSchema = createInsertSchema2(monthlyReports).omit({ id: true });

// server/storage-sqlite.ts
var SQLiteStorage = class {
  db = getSQLiteDB();
  // Shareholders
  async getShareholders() {
    const result = await this.db.select().from(shareholders2);
    return result.map((row) => ({ ...row, id: row.id.toString() }));
  }
  async getShareholder(id) {
    const [shareholder] = await this.db.select().from(shareholders2).where(eq2(shareholders2.id, parseInt(id)));
    return shareholder ? { ...shareholder, id: shareholder.id.toString() } : void 0;
  }
  async createShareholder(data) {
    const [result] = await this.db.insert(shareholders2).values(data).returning();
    return { ...result, id: result.id.toString() };
  }
  async updateShareholder(id, data) {
    const [result] = await this.db.update(shareholders2).set(data).where(eq2(shareholders2.id, parseInt(id))).returning();
    return result ? { ...result, id: result.id.toString() } : void 0;
  }
  async deleteShareholder(id) {
    const result = await this.db.delete(shareholders2).where(eq2(shareholders2.id, parseInt(id)));
    return result.changes > 0;
  }
  // Customer Balances
  async getCustomerBalances() {
    const result = await this.db.select().from(customerBalances2);
    return result.map((row) => ({ ...row, id: row.id.toString() }));
  }
  async getCustomerBalance(id) {
    const [balance] = await this.db.select().from(customerBalances2).where(eq2(customerBalances2.id, parseInt(id)));
    return balance ? { ...balance, id: balance.id.toString() } : void 0;
  }
  async createCustomerBalance(data) {
    const [result] = await this.db.insert(customerBalances2).values(data).returning();
    return { ...result, id: result.id.toString() };
  }
  async updateCustomerBalance(id, data) {
    const [result] = await this.db.update(customerBalances2).set(data).where(eq2(customerBalances2.id, parseInt(id))).returning();
    return result ? { ...result, id: result.id.toString() } : void 0;
  }
  async deleteCustomerBalance(id) {
    const result = await this.db.delete(customerBalances2).where(eq2(customerBalances2.id, parseInt(id)));
    return result.changes > 0;
  }
  // Employees
  async getEmployees() {
    const result = await this.db.select().from(employees2);
    return result.map((row) => ({ ...row, id: row.id.toString() }));
  }
  async getEmployee(id) {
    const [employee] = await this.db.select().from(employees2).where(eq2(employees2.id, parseInt(id)));
    return employee ? { ...employee, id: employee.id.toString() } : void 0;
  }
  async createEmployee(data) {
    const [result] = await this.db.insert(employees2).values(data).returning();
    return { ...result, id: result.id.toString() };
  }
  async updateEmployee(id, data) {
    const [result] = await this.db.update(employees2).set(data).where(eq2(employees2.id, parseInt(id))).returning();
    return result ? { ...result, id: result.id.toString() } : void 0;
  }
  async deleteEmployee(id) {
    const result = await this.db.delete(employees2).where(eq2(employees2.id, parseInt(id)));
    return result.changes > 0;
  }
  // Cleaning Services
  async getCleaningServices() {
    const result = await this.db.select().from(cleaningServices2);
    return result.map((row) => ({ ...row, id: row.id.toString() }));
  }
  async getCleaningService(id) {
    const [service] = await this.db.select().from(cleaningServices2).where(eq2(cleaningServices2.id, parseInt(id)));
    return service ? { ...service, id: service.id.toString() } : void 0;
  }
  async createCleaningService(data) {
    const [result] = await this.db.insert(cleaningServices2).values(data).returning();
    return { ...result, id: result.id.toString() };
  }
  async updateCleaningService(id, data) {
    const [result] = await this.db.update(cleaningServices2).set(data).where(eq2(cleaningServices2.id, parseInt(id))).returning();
    return result ? { ...result, id: result.id.toString() } : void 0;
  }
  async deleteCleaningService(id) {
    const result = await this.db.delete(cleaningServices2).where(eq2(cleaningServices2.id, parseInt(id)));
    return result.changes > 0;
  }
  // Electricity Expenses
  async getElectricityExpenses() {
    const result = await this.db.select().from(electricityExpenses2);
    return result.map((row) => ({ ...row, id: row.id.toString() }));
  }
  async getElectricityExpense(id) {
    const [expense] = await this.db.select().from(electricityExpenses2).where(eq2(electricityExpenses2.id, parseInt(id)));
    return expense ? { ...expense, id: expense.id.toString() } : void 0;
  }
  async createElectricityExpense(data) {
    const [result] = await this.db.insert(electricityExpenses2).values(data).returning();
    return { ...result, id: result.id.toString() };
  }
  async updateElectricityExpense(id, data) {
    const [result] = await this.db.update(electricityExpenses2).set(data).where(eq2(electricityExpenses2.id, parseInt(id))).returning();
    return result ? { ...result, id: result.id.toString() } : void 0;
  }
  async deleteElectricityExpense(id) {
    const result = await this.db.delete(electricityExpenses2).where(eq2(electricityExpenses2.id, parseInt(id)));
    return result.changes > 0;
  }
  // Shop Rental Revenues
  async getShopRentalRevenues() {
    const result = await this.db.select().from(shopRentalRevenue2);
    return result.map((row) => ({ ...row, id: row.id.toString() }));
  }
  async getShopRentalRevenue(id) {
    const [revenue] = await this.db.select().from(shopRentalRevenue2).where(eq2(shopRentalRevenue2.id, parseInt(id)));
    return revenue ? { ...revenue, id: revenue.id.toString() } : void 0;
  }
  async createShopRentalRevenue(data) {
    const [result] = await this.db.insert(shopRentalRevenue2).values(data).returning();
    return { ...result, id: result.id.toString() };
  }
  async updateShopRentalRevenue(id, data) {
    const [result] = await this.db.update(shopRentalRevenue2).set(data).where(eq2(shopRentalRevenue2.id, parseInt(id))).returning();
    return result ? { ...result, id: result.id.toString() } : void 0;
  }
  async deleteShopRentalRevenue(id) {
    const result = await this.db.delete(shopRentalRevenue2).where(eq2(shopRentalRevenue2.id, parseInt(id)));
    return result.changes > 0;
  }
  // Miscellaneous Revenues (Financial Transactions in SQLite)
  async getMiscellaneousRevenues() {
    const result = await this.db.select().from(financialTransactions);
    return result.map((row) => ({ ...row, id: row.id.toString() }));
  }
  async getMiscellaneousRevenue(id) {
    const [revenue] = await this.db.select().from(financialTransactions).where(eq2(financialTransactions.id, parseInt(id)));
    return revenue ? { ...revenue, id: revenue.id.toString() } : void 0;
  }
  async createMiscellaneousRevenue(data) {
    const [result] = await this.db.insert(financialTransactions).values(data).returning();
    return { ...result, id: result.id.toString() };
  }
  async updateMiscellaneousRevenue(id, data) {
    const [result] = await this.db.update(financialTransactions).set(data).where(eq2(financialTransactions.id, parseInt(id))).returning();
    return result ? { ...result, id: result.id.toString() } : void 0;
  }
  async deleteMiscellaneousRevenue(id) {
    const result = await this.db.delete(financialTransactions).where(eq2(financialTransactions.id, parseInt(id)));
    return result.changes > 0;
  }
  // Clear all data
  async clearAllData() {
    try {
      await this.db.delete(monthlyReports);
      await this.db.delete(financialTransactions);
      await this.db.delete(shopRentalRevenue2);
      await this.db.delete(electricityExpenses2);
      await this.db.delete(cleaningServices2);
      await this.db.delete(customerBalances2);
      await this.db.delete(employees2);
      await this.db.delete(shareholders2);
      return true;
    } catch (error) {
      console.error("Error clearing data:", error);
      return false;
    }
  }
  // Dashboard Statistics
  async getDashboardStats() {
    const [shareholdersResult] = await this.db.select({ count: count2() }).from(shareholders2);
    const [employeesResult] = await this.db.select({ count: count2() }).from(employees2);
    const [customersResult] = await this.db.select({ count: count2() }).from(customerBalances2);
    const [revenueResult] = await this.db.select({
      total: sum2(shopRentalRevenue2.monthlyRent)
    }).from(shopRentalRevenue2);
    const [incomeResult] = await this.db.select({
      total: sum2(financialTransactions.amount)
    }).from(financialTransactions).where(eq2(financialTransactions.transactionType, "income"));
    const [electricityResult] = await this.db.select({
      total: sum2(electricityExpenses2.amount)
    }).from(electricityExpenses2);
    const [cleaningResult] = await this.db.select({
      total: sum2(cleaningServices2.cost)
    }).from(cleaningServices2);
    const [expenseResult] = await this.db.select({
      total: sum2(financialTransactions.amount)
    }).from(financialTransactions).where(eq2(financialTransactions.transactionType, "expense"));
    return {
      shareholdersCount: shareholdersResult.count,
      employeesCount: employeesResult.count,
      customerBalancesCount: customersResult.count,
      totalRevenue: (revenueResult.total || 0) + (incomeResult.total || 0),
      totalExpenses: (electricityResult.total || 0) + (cleaningResult.total || 0) + (expenseResult.total || 0)
    };
  }
};

// server/storage-factory.ts
function createStorage() {
  const storageType = process.env.STORAGE || "postgres";
  console.log(`Initializing storage: ${storageType}`);
  if (storageType === "sqlite") {
    initSQLiteDB();
    return new SQLiteStorage();
  } else {
    return new DatabaseStorage();
  }
}
var storage2 = createStorage();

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
  const port = parseInt(process.env.PORT || "5000", 10);
  server.listen({
    port,
    host: "0.0.0.0",
    reusePort: true
  }, () => {
    log(`serving on port ${port}`);
  });
})();
