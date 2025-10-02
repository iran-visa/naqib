import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { ThemeProvider } from "@/components/ThemeProvider";
import { ThemeToggle } from "@/components/ThemeToggle";
import { SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar";
import { AppSidebar } from "@/components/app-sidebar";
import { CurrencyProvider } from "@/components/CurrencyProvider";
import { CurrencySelector } from "@/components/CurrencySelector";
import NotFound from "@/pages/not-found";

// Import pages
import Dashboard from "@/pages/Dashboard";
import Setup from "@/pages/Setup";
import Shareholders from "@/pages/Shareholders";
import CustomerBalances from "@/pages/CustomerBalances";
import Employees from "@/pages/Employees";
import CleaningServices from "@/pages/CleaningServices";
import ElectricityExpenses from "@/pages/ElectricityExpenses";
import ShopRental from "@/pages/ShopRental";
import Receipts from "./pages/Receipts";
import Expenses from "./pages/Expenses";
import RevenueDistribution from "./pages/RevenueDistribution";
import DistributionHistory from "@/pages/DistributionHistory";
import MiscellaneousRevenue from "./pages/MiscellaneousRevenue";
import Notes from "./pages/Notes";
import ExportPage from "./pages/ExportPage";
import CustomerAccount from "./pages/CustomerAccount";
import PrintPage from "./pages/PrintPage";
import ArchivedData from "./pages/ArchivedData";
import Settings from "./pages/Settings";
import Tutorial from "./pages/Tutorial";

function Router() {
  return (
    <Switch>
      <Route path="/" component={Dashboard} />
      <Route path="/tutorial" component={Tutorial} />
      <Route path="/setup" component={Setup} />
      <Route path="/shareholders" component={Shareholders} />
      <Route path="/customer-balances" component={CustomerBalances} />
      <Route path="/employees" component={Employees} />
      <Route path="/cleaning-services" component={CleaningServices} />
      <Route path="/electricity-expenses" component={ElectricityExpenses} />
      <Route path="/shop-rental" component={ShopRental} />
      <Route path="/receipts" component={Receipts} />
      <Route path="/expenses" component={Expenses} />
      <Route path="/revenue-distribution" component={RevenueDistribution} />
      <Route path="/distribution-history" component={DistributionHistory} />
      <Route path="/miscellaneous-revenue" component={MiscellaneousRevenue} />
      <Route path="/notes" component={Notes} />
      <Route path="/export" component={ExportPage} />
      <Route path="/customer-account/:id" component={CustomerAccount} />
      <Route path="/print" component={PrintPage} />
      <Route path="/archived-data" component={ArchivedData} />
      <Route path="/settings" component={Settings} />
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  // Custom sidebar width optimized for laptop screens
  const style = {
    "--sidebar-width": "18rem",       // 288px optimized for laptops
    "--sidebar-width-icon": "3.5rem", // 56px for icons only
  };

  return (
    <QueryClientProvider client={queryClient}>
      <ThemeProvider defaultTheme="light">
        <CurrencyProvider>
          <TooltipProvider>
            <SidebarProvider style={style as React.CSSProperties} defaultOpen={true}>
              <div className="flex h-screen w-full">
                <div className="flex flex-col flex-1 min-w-0 order-1">
                  <header className="flex items-center justify-between p-4 border-b bg-background">
                    <div className="flex items-center gap-4">
                      <SidebarTrigger data-testid="button-sidebar-toggle" />
                      <div>
                        <h2 className="text-lg font-semibold">مرکز تجارتی المدینه</h2>
                        <p className="text-sm text-muted-foreground">سیستم مدیریت دیتابیس</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <div className="w-40">
                        <CurrencySelector size="sm" />
                      </div>
                      <ThemeToggle />
                    </div>
                  </header>
                  <main className="flex-1 overflow-auto bg-muted/30">
                    <Router />
                  </main>
                </div>
                <div className="order-2">
                  <AppSidebar />
                </div>
              </div>
            </SidebarProvider>
            <Toaster />
          </TooltipProvider>
        </CurrencyProvider>
      </ThemeProvider>
    </QueryClientProvider>
  );
}

export default App;