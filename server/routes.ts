import type { Express } from "express";
import { createServer, type Server } from "http";
import type { IStorage } from "./storage";
import { 
  insertShareholderSchema,
  insertEmployeeSchema,
  insertCustomerBalanceSchema,
  insertCleaningServiceSchema,
  insertElectricityExpenseSchema,
  insertShopRentalRevenueSchema,
  insertMiscellaneousRevenueSchema,
  insertReceiptsSchema,
  insertNotesSchema,
  insertExpensesSchema
} from "@shared/schema";

export async function registerRoutes(app: Express, storage: IStorage): Promise<Server> {
  // put application routes here
  // prefix all routes with /api

  // use storage to perform CRUD operations on the storage interface
  // e.g. storage.insertUser(user) or storage.getUserByUsername(username)

  // Clear all data endpoint
  app.delete('/api/clear-all-data', async (req, res) => {
    try {
      const success = await storage.clearAllData();
      if (success) {
        res.json({ success: true, message: 'All data cleared successfully' });
      } else {
        res.status(500).json({ success: false, message: 'Failed to clear data' });
      }
    } catch (error) {
      console.error('Error in clear-all-data endpoint:', error);
      res.status(500).json({ success: false, message: 'Internal server error' });
    }
  });

  // Dashboard statistics endpoint
  app.get('/api/dashboard-stats', async (req, res) => {
    try {
      const stats = await storage.getDashboardStats();
      res.json(stats);
    } catch (error) {
      console.error('Error in dashboard-stats endpoint:', error);
      res.status(500).json({ error: 'Failed to fetch dashboard statistics' });
    }
  });

  // Shareholders endpoints
  app.get('/api/shareholders', async (req, res) => {
    try {
      const shareholders = await storage.getShareholders();
      res.json(shareholders);
    } catch (error) {
      console.error('Error fetching shareholders:', error);
      res.status(500).json({ error: 'Failed to fetch shareholders' });
    }
  });

  app.post('/api/shareholders', async (req, res) => {
    try {
      // Validate request body
      const validationResult = insertShareholderSchema.safeParse(req.body);
      if (!validationResult.success) {
        return res.status(400).json({ 
          error: 'Invalid input data', 
          details: validationResult.error.errors 
        });
      }

      const shareholder = await storage.createShareholder(validationResult.data);
      res.status(201).json(shareholder);
    } catch (error) {
      console.error('Error creating shareholder:', error);
      res.status(500).json({ error: 'Failed to create shareholder' });
    }
  });

  app.put('/api/shareholders/:id', async (req, res) => {
    try {
      const shareholder = await storage.updateShareholder(req.params.id, req.body);
      if (!shareholder) {
        return res.status(404).json({ error: 'Shareholder not found' });
      }
      res.json(shareholder);
    } catch (error) {
      console.error('Error updating shareholder:', error);
      res.status(500).json({ error: 'Failed to update shareholder' });
    }
  });

  app.delete('/api/shareholders/:id', async (req, res) => {
    try {
      const success = await storage.deleteShareholder(req.params.id);
      if (!success) {
        return res.status(404).json({ error: 'Shareholder not found' });
      }
      res.json({ success: true });
    } catch (error) {
      console.error('Error deleting shareholder:', error);
      res.status(500).json({ error: 'Failed to delete shareholder' });
    }
  });

  // Employees endpoints
  app.get('/api/employees', async (req, res) => {
    try {
      const employees = await storage.getEmployees();
      res.json(employees);
    } catch (error) {
      console.error('Error fetching employees:', error);
      res.status(500).json({ error: 'Failed to fetch employees' });
    }
  });

  app.post('/api/employees', async (req, res) => {
    try {
      // Validate request body
      const validationResult = insertEmployeeSchema.safeParse(req.body);
      if (!validationResult.success) {
        return res.status(400).json({ 
          error: 'Invalid input data', 
          details: validationResult.error.errors 
        });
      }

      const employee = await storage.createEmployee(validationResult.data);
      res.status(201).json(employee);
    } catch (error) {
      console.error('Error creating employee:', error);
      res.status(500).json({ error: 'Failed to create employee' });
    }
  });

  app.put('/api/employees/:id', async (req, res) => {
    try {
      const employee = await storage.updateEmployee(req.params.id, req.body);
      if (!employee) {
        return res.status(404).json({ error: 'Employee not found' });
      }
      res.json(employee);
    } catch (error) {
      console.error('Error updating employee:', error);
      res.status(500).json({ error: 'Failed to update employee' });
    }
  });

  app.delete('/api/employees/:id', async (req, res) => {
    try {
      const success = await storage.deleteEmployee(req.params.id);
      if (!success) {
        return res.status(404).json({ error: 'Employee not found' });
      }
      res.json({ success: true });
    } catch (error) {
      console.error('Error deleting employee:', error);
      res.status(500).json({ error: 'Failed to delete employee' });
    }
  });

  // Customer Balances endpoints
  app.get('/api/customer-balances', async (req, res) => {
    try {
      const balances = await storage.getCustomerBalances();
      res.json(balances);
    } catch (error) {
      console.error('Error fetching customer balances:', error);
      res.status(500).json({ error: 'Failed to fetch customer balances' });
    }
  });

  app.post('/api/customer-balances', async (req, res) => {
    try {
      // Validate request body
      const validationResult = insertCustomerBalanceSchema.safeParse(req.body);
      if (!validationResult.success) {
        return res.status(400).json({ 
          error: 'Invalid input data', 
          details: validationResult.error.errors 
        });
      }

      const balance = await storage.createCustomerBalance(validationResult.data);
      res.status(201).json(balance);
    } catch (error) {
      console.error('Error creating customer balance:', error);
      res.status(500).json({ error: 'Failed to create customer balance' });
    }
  });

  app.put('/api/customer-balances/:id', async (req, res) => {
    try {
      const balance = await storage.updateCustomerBalance(req.params.id, req.body);
      if (!balance) {
        return res.status(404).json({ error: 'Customer balance not found' });
      }
      res.json(balance);
    } catch (error) {
      console.error('Error updating customer balance:', error);
      res.status(500).json({ error: 'Failed to update customer balance' });
    }
  });

  app.delete('/api/customer-balances/:id', async (req, res) => {
    try {
      const success = await storage.deleteCustomerBalance(req.params.id);
      if (!success) {
        return res.status(404).json({ error: 'Customer balance not found' });
      }
      res.json({ success: true });
    } catch (error) {
      console.error('Error deleting customer balance:', error);
      res.status(500).json({ error: 'Failed to delete customer balance' });
    }
  });

  // Cleaning Services endpoints
  app.get('/api/cleaning-services', async (req, res) => {
    try {
      const services = await storage.getCleaningServices();
      res.json(services);
    } catch (error) {
      console.error('Error fetching cleaning services:', error);
      res.status(500).json({ error: 'Failed to fetch cleaning services' });
    }
  });

  app.post('/api/cleaning-services', async (req, res) => {
    try {
      const validationResult = insertCleaningServiceSchema.safeParse(req.body);
      if (!validationResult.success) {
        return res.status(400).json({ 
          error: 'Invalid input data', 
          details: validationResult.error.errors 
        });
      }

      const service = await storage.createCleaningService(validationResult.data);
      res.status(201).json(service);
    } catch (error) {
      console.error('Error creating cleaning service:', error);
      res.status(500).json({ error: 'Failed to create cleaning service' });
    }
  });

  app.put('/api/cleaning-services/:id', async (req, res) => {
    try {
      const service = await storage.updateCleaningService(req.params.id, req.body);
      if (!service) {
        return res.status(404).json({ error: 'Cleaning service not found' });
      }
      res.json(service);
    } catch (error) {
      console.error('Error updating cleaning service:', error);
      res.status(500).json({ error: 'Failed to update cleaning service' });
    }
  });

  app.delete('/api/cleaning-services/:id', async (req, res) => {
    try {
      const success = await storage.deleteCleaningService(req.params.id);
      if (!success) {
        return res.status(404).json({ error: 'Cleaning service not found' });
      }
      res.json({ success: true });
    } catch (error) {
      console.error('Error deleting cleaning service:', error);
      res.status(500).json({ error: 'Failed to delete cleaning service' });
    }
  });

  // Electricity Expenses endpoints
  app.get('/api/electricity-expenses', async (req, res) => {
    try {
      const expenses = await storage.getElectricityExpenses();
      res.json(expenses);
    } catch (error) {
      console.error('Error fetching electricity expenses:', error);
      res.status(500).json({ error: 'Failed to fetch electricity expenses' });
    }
  });

  app.post('/api/electricity-expenses', async (req, res) => {
    try {
      const validationResult = insertElectricityExpenseSchema.safeParse(req.body);
      if (!validationResult.success) {
        return res.status(400).json({ 
          error: 'Invalid input data', 
          details: validationResult.error.errors 
        });
      }

      const expense = await storage.createElectricityExpense(validationResult.data);
      res.status(201).json(expense);
    } catch (error) {
      console.error('Error creating electricity expense:', error);
      res.status(500).json({ error: 'Failed to create electricity expense' });
    }
  });

  app.put('/api/electricity-expenses/:id', async (req, res) => {
    try {
      const expense = await storage.updateElectricityExpense(req.params.id, req.body);
      if (!expense) {
        return res.status(404).json({ error: 'Electricity expense not found' });
      }
      res.json(expense);
    } catch (error) {
      console.error('Error updating electricity expense:', error);
      res.status(500).json({ error: 'Failed to update electricity expense' });
    }
  });

  app.delete('/api/electricity-expenses/:id', async (req, res) => {
    try {
      const success = await storage.deleteElectricityExpense(req.params.id);
      if (!success) {
        return res.status(404).json({ error: 'Electricity expense not found' });
      }
      res.json({ success: true });
    } catch (error) {
      console.error('Error deleting electricity expense:', error);
      res.status(500).json({ error: 'Failed to delete electricity expense' });
    }
  });

  // Shop Rental Revenue endpoints
  app.get('/api/shop-rental-revenues', async (req, res) => {
    try {
      const revenues = await storage.getShopRentalRevenues();
      res.json(revenues);
    } catch (error) {
      console.error('Error fetching shop rental revenues:', error);
      res.status(500).json({ error: 'Failed to fetch shop rental revenues' });
    }
  });

  app.post('/api/shop-rental-revenues', async (req, res) => {
    try {
      const validationResult = insertShopRentalRevenueSchema.safeParse(req.body);
      if (!validationResult.success) {
        return res.status(400).json({ 
          error: 'Invalid input data', 
          details: validationResult.error.errors 
        });
      }

      const revenue = await storage.createShopRentalRevenue(validationResult.data);
      res.status(201).json(revenue);
    } catch (error) {
      console.error('Error creating shop rental revenue:', error);
      res.status(500).json({ error: 'Failed to create shop rental revenue' });
    }
  });

  app.put('/api/shop-rental-revenues/:id', async (req, res) => {
    try {
      // Skip validation for partial updates - just pass the data directly
      const revenue = await storage.updateShopRentalRevenue(req.params.id, req.body);
      if (!revenue) {
        return res.status(404).json({ error: 'Shop rental revenue not found' });
      }
      res.json(revenue);
    } catch (error) {
      console.error('Error updating shop rental revenue:', error);
      res.status(500).json({ error: 'Failed to update shop rental revenue' });
    }
  });

  app.delete('/api/shop-rental-revenues/:id', async (req, res) => {
    try {
      const success = await storage.deleteShopRentalRevenue(req.params.id);
      if (!success) {
        return res.status(404).json({ error: 'Shop rental revenue not found' });
      }
      res.json({ success: true });
    } catch (error) {
      console.error('Error deleting shop rental revenue:', error);
      res.status(500).json({ error: 'Failed to delete shop rental revenue' });
    }
  });

  // Miscellaneous Revenues endpoints
  app.get('/api/miscellaneous-revenues', async (req, res) => {
    try {
      const revenues = await storage.getMiscellaneousRevenues();
      res.json(revenues);
    } catch (error) {
      console.error('Error fetching miscellaneous revenues:', error);
      res.status(500).json({ error: 'Failed to fetch miscellaneous revenues' });
    }
  });

  app.post('/api/miscellaneous-revenues', async (req, res) => {
    try {
      const validationResult = insertMiscellaneousRevenueSchema.safeParse(req.body);
      if (!validationResult.success) {
        return res.status(400).json({ 
          error: 'Invalid input data', 
          details: validationResult.error.errors 
        });
      }

      const revenue = await storage.createMiscellaneousRevenue(validationResult.data);
      res.status(201).json(revenue);
    } catch (error) {
      console.error('Error creating miscellaneous revenue:', error);
      res.status(500).json({ error: 'Failed to create miscellaneous revenue' });
    }
  });

  app.put('/api/miscellaneous-revenues/:id', async (req, res) => {
    try {
      const revenue = await storage.updateMiscellaneousRevenue(req.params.id, req.body);
      if (!revenue) {
        return res.status(404).json({ error: 'Miscellaneous revenue not found' });
      }
      res.json(revenue);
    } catch (error) {
      console.error('Error updating miscellaneous revenue:', error);
      res.status(500).json({ error: 'Failed to update miscellaneous revenue' });
    }
  });

  app.delete('/api/miscellaneous-revenues/:id', async (req, res) => {
    try {
      const success = await storage.deleteMiscellaneousRevenue(req.params.id);
      if (!success) {
        return res.status(404).json({ error: 'Miscellaneous revenue not found' });
      }
      res.json({ success: true });
    } catch (error) {
      console.error('Error deleting miscellaneous revenue:', error);
      res.status(500).json({ error: 'Failed to delete miscellaneous revenue' });
    }
  });

  // Notes routes
  app.get("/api/notes", async (req, res) => {
    try {
      const notes = await storage.getNotes();
      res.json(notes);
    } catch (error) {
      console.error("Error fetching notes:", error);
      res.status(500).json({ error: "Failed to fetch notes" });
    }
  });

  app.post("/api/notes", async (req, res) => {
    try {
      const result = await storage.createNote(req.body);
      res.json(result);
    } catch (error) {
      console.error("Error creating note:", error);
      res.status(500).json({ error: "Failed to create note" });
    }
  });

  app.put("/api/notes/:id", async (req, res) => {
    try {
      const result = await storage.updateNote(req.params.id, req.body);
      res.json(result);
    } catch (error) {
      console.error("Error updating note:", error);
      res.status(500).json({ error: "Failed to update note" });
    }
  });

  app.delete("/api/notes/:id", async (req, res) => {
    try {
      await storage.deleteNote(req.params.id);
      res.json({ success: true });
    } catch (error) {
      console.error("Error deleting note:", error);
      res.status(500).json({ error: "Failed to delete note" });
    }
  });

  // Dashboard API routes
  app.get("/api/recent-notes", async (req, res) => {
    try {
      const notes = await storage.getRecentNotes();
      res.json(notes);
    } catch (error) {
      console.error("Error fetching recent notes:", error);
      res.status(500).json({ error: "Failed to fetch recent notes" });
    }
  });

  app.get("/api/expiring-contracts", async (req, res) => {
    try {
      const contracts = await storage.getExpiringContracts();
      res.json(contracts);
    } catch (error) {
      console.error("Error fetching expiring contracts:", error);
      res.status(500).json({ error: "Failed to fetch expiring contracts" });
    }
  });

  // Receipts routes
  app.get("/api/receipts", async (req, res) => {
    try {
      const receipts = await storage.getReceipts();
      res.json(receipts);
    } catch (error) {
      console.error("Error fetching receipts:", error);
      res.status(500).json({ error: "Failed to fetch receipts" });
    }
  });

  app.post("/api/receipts", async (req, res) => {
    try {
      const validationResult = insertReceiptsSchema.safeParse(req.body);
      if (!validationResult.success) {
        return res.status(400).json({ 
          error: 'Invalid input data', 
          details: validationResult.error.errors 
        });
      }

      const result = await storage.createReceipt(validationResult.data);
      res.json(result);
    } catch (error) {
      console.error("Error creating receipt:", error);
      res.status(500).json({ error: "Failed to create receipt" });
    }
  });

  app.put("/api/receipts/:id", async (req, res) => {
    try {
      const result = await storage.updateReceipt(req.params.id, req.body);
      res.json(result);
    } catch (error) {
      console.error("Error updating receipt:", error);
      res.status(500).json({ error: "Failed to update receipt" });
    }
  });

  app.delete("/api/receipts/:id", async (req, res) => {
    try {
      await storage.deleteReceipt(req.params.id);
      res.json({ success: true });
    } catch (error) {
      console.error("Error deleting receipt:", error);
      res.status(500).json({ error: "Failed to delete receipt" });
    }
  });

  // Expenses routes
  app.get("/api/expenses", async (req, res) => {
    try {
      const expenses = await storage.getExpenses();
      res.json(expenses);
    } catch (error) {
      console.error("Error fetching expenses:", error);
      res.status(500).json({ error: "Failed to fetch expenses" });
    }
  });

  app.post("/api/expenses", async (req, res) => {
    try {
      const validationResult = insertExpensesSchema.safeParse(req.body);
      if (!validationResult.success) {
        return res.status(400).json({ 
          error: 'Invalid input data', 
          details: validationResult.error.errors 
        });
      }

      const result = await storage.createExpense(validationResult.data);
      res.json(result);
    } catch (error) {
      console.error("Error creating expense:", error);
      res.status(500).json({ error: "Failed to create expense" });
    }
  });

  app.put("/api/expenses/:id", async (req, res) => {
    try {
      const result = await storage.updateExpense(req.params.id, req.body);
      res.json(result);
    } catch (error) {
      console.error("Error updating expense:", error);
      res.status(500).json({ error: "Failed to update expense" });
    }
  });

  app.delete("/api/expenses/:id", async (req, res) => {
    try {
      await storage.deleteExpense(req.params.id);
      res.json({ success: true });
    } catch (error) {
      console.error("Error deleting expense:", error);
      res.status(500).json({ error: "Failed to delete expense" });
    }
  });

  // Export routes
  app.get("/api/export", async (req, res) => {
    try {
      const data = await storage.getExportData();
      res.json(data);
    } catch (error) {
      console.error("Error fetching export data:", error);
      res.status(500).json({ error: "Failed to fetch export data" });
    }
  });

  // Customer-specific routes
  app.get("/api/customer-balances/:customerName", async (req, res) => {
    try {
      const customer = await storage.getCustomerBalance(req.params.customerName);
      if (!customer) {
        return res.status(404).json({ message: "Customer not found" });
      }
      res.json(customer);
    } catch (error) {
      console.error("Error fetching customer:", error);
      res.status(500).json({ message: "Internal server error" });
    }
  });

  app.get("/api/shop-rentals/customer/:customerName", async (req, res) => {
    try {
      const rentals = await storage.getShopRentalsByCustomer?.(req.params.customerName) || [];
      res.json(rentals);
    } catch (error) {
      console.error("Error fetching customer rentals:", error);
      res.status(500).json({ message: "Internal server error" });
    }
  });

  app.get("/api/receipts/customer/:customerName", async (req, res) => {
    try {
      const receipts = await storage.getReceiptsByCustomer?.(req.params.customerName) || [];
      res.json(receipts);
    } catch (error) {
      console.error("Error fetching customer receipts:", error);
      res.status(500).json({ message: "Internal server error" });
    }
  });

  // Revenue Distribution History routes
  app.get("/api/revenue-distribution-history", async (req, res) => {
    try {
      const history = await storage.getRevenueDistributionHistory?.() || [];
      res.json(history);
    } catch (error) {
      console.error("Error fetching revenue distribution history:", error);
      res.status(500).json({ error: "Failed to fetch revenue distribution history" });
    }
  });

  app.post("/api/save-distribution", async (req, res) => {
    try {
      const { distributionData, distributionTitle } = req.body;

      if (!distributionData || !distributionTitle) {
        return res.status(400).json({ error: "Distribution data and title are required" });
      }

      const success = await storage.saveDistributionAndClearData?.(distributionData, distributionTitle);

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

  app.delete("/api/revenue-distribution-history/:id", async (req, res) => {
    try {
      const success = await storage.deleteRevenueDistributionHistory?.(req.params.id);
      if (!success) {
        return res.status(404).json({ error: "Distribution history not found" });
      }
      res.json({ success: true });
    } catch (error) {
      console.error("Error deleting distribution history:", error);
      res.status(500).json({ error: "Failed to delete distribution history" });
    }
  });

  // Archive data transfer routes
  app.post("/api/archive", async (req, res) => {
    try {
      const { archivePeriod } = req.body;

      if (!archivePeriod || typeof archivePeriod !== 'string') {
        return res.status(400).json({ error: "Archive period is required and must be a string" });
      }

      const results = await storage.archiveAllData(archivePeriod);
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

  app.get("/api/archive", async (req, res) => {
    try {
      const archivePeriod = req.query.period as string | undefined;
      const archivedData = await storage.getArchivedData(archivePeriod);
      res.json(archivedData);
    } catch (error) {
      console.error("Error fetching archived data:", error);
      res.status(500).json({ error: "Failed to fetch archived data" });
    }
  });

  app.post("/api/archive/clear", async (req, res) => {
    try {
      const success = await storage.clearMainTablesAfterArchive();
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

  // Archive transfer endpoint
  app.post("/api/archive-transfer", async (req, res) => {
    try {
      const { period } = req.body;

      if (!period) {
        res.status(400).json({ error: "Archive period is required" });
        return;
      }

      const result = await storage.archiveAllData(period);
      res.json(result);
    } catch (error) {
      console.error("Error archiving data:", error);
      res.status(500).json({ error: "Internal server error" });
    }
  });

  // Archive electricity expenses endpoint
  app.post("/api/archive-electricity-expenses", async (req, res) => {
    try {
      const { periodName } = req.body

      if (!periodName) {
        res.status(400).json({ error: "Period name is required" })
        return
      }

      const result = await storage.archiveElectricityExpenses(periodName)
      res.json(result)
    } catch (error) {
      console.error("Error archiving electricity expenses:", error)
      res.status(500).json({ error: "Internal server error" })
    }
  })

  // Get archived electricity expenses
  app.get("/api/archived-electricity-expenses", async (req, res) => {
    try {
      const expenses = await storage.getArchivedElectricityExpenses()
      res.json(expenses)
    } catch (error) {
      console.error("Error fetching archived electricity expenses:", error)
      res.status(500).json({ error: "Internal server error" })
    }
  })

  // Archive cleaning services endpoint
  app.post("/api/archive-cleaning-services", async (req, res) => {
    try {
      const { periodName } = req.body

      if (!periodName) {
        res.status(400).json({ error: "Period name is required" })
        return
      }

      const result = await storage.archiveCleaningServices(periodName)
      res.json(result)
    } catch (error) {
      console.error("Error archiving cleaning services:", error)
      res.status(500).json({ error: "Internal server error" })
    }
  })

  // Get archived cleaning services
  app.get("/api/archived-cleaning-services", async (req, res) => {
    try {
      const services = await storage.getArchivedCleaningServices()
      res.json(services)
    } catch (error) {
      console.error("Error fetching archived cleaning services:", error)
      res.status(500).json({ error: "Internal server error" })
    }
  })

  // Archive miscellaneous revenues endpoint
  app.post("/api/archive-miscellaneous-revenues", async (req, res) => {
    try {
      const { periodName } = req.body

      if (!periodName) {
        res.status(400).json({ error: "Period name is required" })
        return
      }

      const result = await storage.archiveMiscellaneousRevenues(periodName)
      res.json(result)
    } catch (error) {
      console.error("Error archiving miscellaneous revenues:", error)
      res.status(500).json({ error: "Internal server error" })
    }
  })

  // Get archived miscellaneous revenues
  app.get("/api/archived-miscellaneous-revenues", async (req, res) => {
    try {
      const revenues = await storage.getArchivedMiscellaneousRevenues()
      res.json(revenues)
    } catch (error) {
      console.error("Error fetching archived miscellaneous revenues:", error)
      res.status(500).json({ error: "Internal server error" })
    }
  })

  // Archive expenses endpoint
  app.post("/api/archive-expenses", async (req, res) => {
    try {
      const { periodName } = req.body

      if (!periodName) {
        res.status(400).json({ error: "Period name is required" })
        return
      }

      const result = await storage.archiveExpenses(periodName)
      res.json(result)
    } catch (error) {
      console.error("Error archiving expenses:", error)
      res.status(500).json({ error: "Internal server error" })
    }
  })

  // Get archived expenses
  app.get("/api/archived-expenses", async (req, res) => {
    try {
      const expenses = await storage.getArchivedExpenses()
      res.json(expenses)
    } catch (error) {
      console.error("Error fetching archived expenses:", error)
      res.status(500).json({ error: "Internal server error" })
    }
  })

  const httpServer = createServer(app);

  return httpServer;
}