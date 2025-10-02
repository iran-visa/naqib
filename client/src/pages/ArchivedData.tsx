
import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { DataTable } from "@/components/DataTable";
import { formatCurrency, exportToExcel } from "@/lib/exportUtils";
import { Search, Download, Archive, Calendar } from "lucide-react";

export default function ArchivedData() {
  const [selectedPeriod, setSelectedPeriod] = useState<string>("all");
  const [searchTerm, setSearchTerm] = useState("");

  // Fetch archived data
  const { data: archivedData, isLoading, error } = useQuery({
    queryKey: ["archived-data", selectedPeriod],
    queryFn: async () => {
      const url = selectedPeriod && selectedPeriod !== "all"
        ? `/api/archive?period=${encodeURIComponent(selectedPeriod)}`
        : "/api/archive";
      const response = await fetch(url);
      if (!response.ok) {
        throw new Error("Network response was not ok");
      }
      return response.json();
    },
  });

  // Filter data based on search term
  const filterData = (data: any[]) => {
    if (!searchTerm) return data;
    return data.filter(item => 
      item.tenantName?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.shopNumber?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.description?.toLowerCase().includes(searchTerm.toLowerCase())
    );
  };

  // Get unique archive periods for filter
  const archivePeriods = archivedData ? Array.from(new Set([
    ...archivedData.receipts?.map((r: any) => r.archivePeriod) || [],
    ...archivedData.expenses?.map((e: any) => e.archivePeriod) || [],
    ...archivedData.miscellaneousRevenue?.map((m: any) => m.archivePeriod) || [],
    ...archivedData.electricityExpenses?.map((e: any) => e.archivePeriod) || [],
    ...archivedData.cleaningServices?.map((c: any) => c.archivePeriod) || [],
  ])).sort().reverse() : [];

  // Export specific archive data
  const handleExport = (dataType: string, data: any[], columns: any[]) => {
    const fileName = selectedPeriod && selectedPeriod !== "all"
      ? `آرشیو_${dataType}_${selectedPeriod}` 
      : `آرشیو_${dataType}_همه_دوره‌ها`;
    exportToExcel(data, fileName, columns);
  };

  // Calculate statistics
  const calculateStats = () => {
    if (!archivedData) return null;

    const receiptsTotal = archivedData.receipts?.reduce((sum: number, receipt: any) => 
      sum + Number(receipt.amountPaid || 0), 0) || 0;
    
    const expensesTotal = archivedData.expenses?.reduce((sum: number, expense: any) => 
      sum + Number(expense.amount || 0), 0) || 0;

    const miscRevenueUSD = archivedData.miscellaneousRevenue?.reduce((sum: number, rev: any) => 
      sum + Number(rev.monthlyRentDollar || 0) + Number(rev.payableDollar || 0), 0) || 0;
    
    const miscRevenueAFN = archivedData.miscellaneousRevenue?.reduce((sum: number, rev: any) => 
      sum + Number(rev.monthlyRentAfghani || 0) + Number(rev.payableAfghani || 0), 0) || 0;

    const electricityTotal = archivedData.electricityExpenses?.reduce((sum: number, exp: any) => 
      sum + Number(exp.totalAmountAfghani || 0), 0) || 0;

    const cleaningTotal = archivedData.cleaningServices?.reduce((sum: number, srv: any) => 
      sum + Number(srv.totalAmountAfghani || 0), 0) || 0;

    return {
      receiptsCount: archivedData.receipts?.length || 0,
      receiptsTotal,
      expensesCount: archivedData.expenses?.length || 0,
      expensesTotal,
      miscRevenueCount: archivedData.miscellaneousRevenue?.length || 0,
      miscRevenueUSD,
      miscRevenueAFN,
      electricityCount: archivedData.electricityExpenses?.length || 0,
      electricityTotal,
      cleaningCount: archivedData.cleaningServices?.length || 0,
      cleaningTotal,
    };
  };

  const stats = calculateStats();

  // Column definitions for different data types
  const receiptsColumns = [
    { key: "receiptNumber", title: "نمبر رسید" },
    { key: "date", title: "تاریخ" },
    { key: "tenantName", title: "نام مستاجر" },
    { key: "shopNumber", title: "نمبر دکان" },
    { key: "paymentType", title: "نوع پرداخت" },
    { 
      key: "amountPaid", 
      title: "مبلغ پرداختی",
      render: (value: string, row: any) => formatCurrency(value, row.currency)
    },
    { key: "archivePeriod", title: "دوره آرشیو" },
  ];

  const expensesColumns = [
    { key: "date", title: "تاریخ" },
    { key: "description", title: "شرح" },
    { 
      key: "amount", 
      title: "مبلغ",
      render: (value: string, row: any) => formatCurrency(value, row.currency)
    },
    { key: "expenseType", title: "نوع هزینه" },
    { key: "archivePeriod", title: "دوره آرشیو" },
  ];

  const miscRevenueColumns = [
    { key: "date", title: "تاریخ" },
    { key: "tenantName", title: "نام مستاجر" },
    { key: "shopNumber", title: "نمبر دکان" },
    { 
      key: "monthlyRent", 
      title: "کرایه ماهوار",
      render: (value: string, row: any) => {
        const currency = row.currency || "USD";
        const amount = currency === "USD" ? row.monthlyRentDollar : row.monthlyRentAfghani;
        return amount ? formatCurrency(amount, currency) : "-";
      }
    },
    { 
      key: "payable", 
      title: "قابل پرداخت",
      render: (value: string, row: any) => {
        const currency = row.currency || "USD";
        const amount = currency === "USD" ? row.payableDollar : row.payableAfghani;
        return amount ? formatCurrency(amount, currency) : "-";
      }
    },
    { key: "archivePeriod", title: "دوره آرشیو" },
  ];

  const electricityColumns = [
    { key: "tenantName", title: "نام مستاجر" },
    { key: "shopNumber", title: "نمبر دکان" },
    { key: "previousReading", title: "قرائت قبلی" },
    { key: "currentReading", title: "قرائت فعلی" },
    { key: "consumedKilowatts", title: "مصرف (کیلووات)" },
    { 
      key: "totalAmount", 
      title: "مبلغ کل",
      render: (value: string, row: any) => {
        const currency = row.currency || "AFN";
        const amount = currency === "USD" ? row.totalAmountDollar : row.totalAmountAfghani;
        return amount ? formatCurrency(amount, currency) : "-";
      }
    },
    { key: "archivePeriod", title: "دوره آرشیو" },
  ];

  const cleaningColumns = [
    { key: "tenantName", title: "نام مستاجر" },
    { key: "shopNumber", title: "نمبر دکان" },
    { key: "serviceMonths", title: "ماه‌های خدمت" },
    { 
      key: "totalAmount", 
      title: "مبلغ کل",
      render: (value: string, row: any) => {
        const currency = row.currency || "AFN";
        const amount = currency === "USD" ? row.totalAmountDollar : row.totalAmountAfghani;
        return amount ? formatCurrency(amount, currency) : "-";
      }
    },
    { key: "archivePeriod", title: "دوره آرشیو" },
  ];

  if (error) {
    return (
      <div className="p-6 space-y-6">
        <div className="text-center text-red-600">
          خطا در بارگذاری داده‌های آرشیو. لطفاً دوباره تلاش کنید.
        </div>
      </div>
    );
  }

  return (
    <div className="p-6 space-y-6">
      <div>
        <h1 className="text-3xl font-bold flex items-center gap-2">
          <Archive className="h-8 w-8" />
          داده‌های آرشیو شده
        </h1>
        <p className="text-muted-foreground">
          مشاهده و مدیریت داده‌های آرشیو شده از دوره‌های قبل
        </p>
      </div>

      {/* Statistics Cards */}
      {stats && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium">رسیدها</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-blue-600">{stats.receiptsCount}</div>
              <p className="text-xs text-muted-foreground">
                مجموع: {formatCurrency(stats.receiptsTotal.toString(), 'USD')}
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium">هزینه‌ها</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-red-600">{stats.expensesCount}</div>
              <p className="text-xs text-muted-foreground">
                مجموع: {formatCurrency(stats.expensesTotal.toString(), 'USD')}
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium">درآمد متفرقه</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-green-600">{stats.miscRevenueCount}</div>
              <p className="text-xs text-muted-foreground">
                ${formatCurrency(stats.miscRevenueUSD.toString(), 'USD')} / 
                {formatCurrency(stats.miscRevenueAFN.toString(), 'AFN')}
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium">برق و نظافت</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-purple-600">
                {stats.electricityCount + stats.cleaningCount}
              </div>
              <p className="text-xs text-muted-foreground">
                برق: {stats.electricityCount} / نظافت: {stats.cleaningCount}
              </p>
            </CardContent>
          </Card>
        </div>
      )}

      {/* Filters */}
      <div className="flex items-center gap-4">
        <div className="flex items-center gap-2">
          <Calendar className="h-4 w-4 text-muted-foreground" />
          <Select value={selectedPeriod} onValueChange={setSelectedPeriod}>
            <SelectTrigger className="w-48" data-testid="select-archive-period">
              <SelectValue placeholder="انتخاب دوره آرشیو" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">همه دوره‌ها</SelectItem>
              {archivePeriods.map((period: string) => (
                <SelectItem key={period} value={period}>
                  {period}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <div className="flex items-center gap-2 flex-1 max-w-md">
          <Search className="h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="جستجو در داده‌های آرشیو..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="flex-1"
            data-testid="input-search-archive"
          />
        </div>
      </div>

      {/* Archive Data Tables */}
      <Tabs defaultValue="receipts" className="space-y-4">
        <TabsList className="grid w-full grid-cols-5">
          <TabsTrigger value="receipts" data-testid="tab-receipts">
            رسیدها ({archivedData?.receipts?.length || 0})
          </TabsTrigger>
          <TabsTrigger value="expenses" data-testid="tab-expenses">
            هزینه‌ها ({archivedData?.expenses?.length || 0})
          </TabsTrigger>
          <TabsTrigger value="miscellaneous" data-testid="tab-miscellaneous">
            درآمد متفرقه ({archivedData?.miscellaneousRevenue?.length || 0})
          </TabsTrigger>
          <TabsTrigger value="electricity" data-testid="tab-electricity">
            برق ({archivedData?.electricityExpenses?.length || 0})
          </TabsTrigger>
          <TabsTrigger value="cleaning" data-testid="tab-cleaning">
            نظافت ({archivedData?.cleaningServices?.length || 0})
          </TabsTrigger>
        </TabsList>

        <TabsContent value="receipts">
          <DataTable
            title="رسیدهای آرشیو شده"
            data={filterData(archivedData?.receipts || [])}
            columns={receiptsColumns}
            loading={isLoading}
            onExport={() => handleExport("رسیدها", filterData(archivedData?.receipts || []), receiptsColumns)}
          />
        </TabsContent>

        <TabsContent value="expenses">
          <DataTable
            title="هزینه‌های آرشیو شده"
            data={filterData(archivedData?.expenses || [])}
            columns={expensesColumns}
            loading={isLoading}
            onExport={() => handleExport("هزینه‌ها", filterData(archivedData?.expenses || []), expensesColumns)}
          />
        </TabsContent>

        <TabsContent value="miscellaneous">
          <DataTable
            title="درآمدهای متفرقه آرشیو شده"
            data={filterData(archivedData?.miscellaneousRevenue || [])}
            columns={miscRevenueColumns}
            loading={isLoading}
            onExport={() => handleExport("درآمد_متفرقه", filterData(archivedData?.miscellaneousRevenue || []), miscRevenueColumns)}
          />
        </TabsContent>

        <TabsContent value="electricity">
          <DataTable
            title="صرفیه برق آرشیو شده"
            data={filterData(archivedData?.electricityExpenses || [])}
            columns={electricityColumns}
            loading={isLoading}
            onExport={() => handleExport("برق", filterData(archivedData?.electricityExpenses || []), electricityColumns)}
          />
        </TabsContent>

        <TabsContent value="cleaning">
          <DataTable
            title="خدمات نظافت آرشیو شده"
            data={filterData(archivedData?.cleaningServices || [])}
            columns={cleaningColumns}
            loading={isLoading}
            onExport={() => handleExport("نظافت", filterData(archivedData?.cleaningServices || []), cleaningColumns)}
          />
        </TabsContent>
      </Tabs>
    </div>
  );
}
