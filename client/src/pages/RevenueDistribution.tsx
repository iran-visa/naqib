
import { useState } from "react"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form"
import { DataTable } from "@/components/DataTable"
import { formatCurrency, exportToExcel } from "@/lib/exportUtils"
import { Calculator, TrendingUp, DollarSign, Receipt, Search, History } from "lucide-react"
import { z } from "zod"
import { useCurrency } from "@/components/CurrencyProvider"
import { useLocation } from "wouter"

export default function RevenueDistribution() {
  const queryClient = useQueryClient()
  const [searchTerm, setSearchTerm] = useState("")
  const { calculateSeparateRevenue, calculateSeparateExpenses, calculateSeparateReceiptAmounts, formatCurrencyDisplay, convertCurrency } = useCurrency()
  const [, setLocation] = useLocation()
  const [distributionTitle, setDistributionTitle] = useState("")

  // Fetch shareholders
  const { data: shareholders = [] } = useQuery({
    queryKey: ['shareholders'],
    queryFn: async () => {
      const response = await fetch('/api/shareholders')
      if (!response.ok) throw new Error('Network response was not ok')
      return response.json()
    }
  })

  // Fetch receipts for revenue calculation
  const { data: receipts = [] } = useQuery({
    queryKey: ['receipts'],
    queryFn: async () => {
      const response = await fetch('/api/receipts')
      if (!response.ok) throw new Error('Network response was not ok')
      return response.json()
    }
  })

  // Fetch miscellaneous revenue
  const { data: miscRevenues = [] } = useQuery({
    queryKey: ['miscellaneous-revenues'],
    queryFn: async () => {
      const response = await fetch('/api/miscellaneous-revenues')
      if (!response.ok) throw new Error('Network response was not ok')
      return response.json()
    }
  })

  // Fetch expenses
  const { data: expenses = [] } = useQuery({
    queryKey: ['expenses'],
    queryFn: async () => {
      const response = await fetch('/api/expenses')
      if (!response.ok) throw new Error('Network response was not ok')
      return response.json()
    }
  })

  // Fetch distribution history
  const { data: distributionHistory = [] } = useQuery({
    queryKey: ['revenue-distribution-history'],
    queryFn: async () => {
      const response = await fetch('/api/revenue-distribution-history')
      if (!response.ok) throw new Error('Network response was not ok')
      return response.json()
    }
  })

  // Calculate total revenues from receipts and miscellaneous - separated by currency
  const calculateTotalRevenue = () => {
    // Include ALL receipts (including advance payments) as they are all revenue
    const receiptTotals = calculateSeparateReceiptAmounts(receipts)
    
    // Miscellaneous revenues - these use monthlyRentDollar/Afghani fields
    const miscTotals = calculateSeparateRevenue(miscRevenues)

    return {
      usdTotal: receiptTotals.usdAmount + miscTotals.usdRevenue,
      afnTotal: receiptTotals.afnAmount + miscTotals.afnRevenue
    }
  }

  // Calculate expenses for each shareholder - separated by currency
  const calculateExpenses = (shareholderId: string, sharePercentage: number) => {
    // General expenses - distributed based on share percentage
    const generalExpensesData = expenses.filter((expense: any) => expense.expenseType === "general")
    const generalExpenseTotals = calculateSeparateExpenses(generalExpensesData)
    
    const generalExpensesUSD = (generalExpenseTotals.usdExpenses * sharePercentage) / 100
    const generalExpensesAFN = (generalExpenseTotals.afnExpenses * sharePercentage) / 100

    // Individual expenses - only for specific shareholder
    const individualExpensesData = expenses.filter((expense: any) => expense.expenseType === "individual" && expense.shareholderId === shareholderId)
    const individualExpenseTotals = calculateSeparateExpenses(individualExpensesData)

    return {
      generalExpensesUSD,
      generalExpensesAFN,
      individualExpensesUSD: individualExpenseTotals.usdExpenses,
      individualExpensesAFN: individualExpenseTotals.afnExpenses,
      totalExpensesUSD: generalExpensesUSD + individualExpenseTotals.usdExpenses,
      totalExpensesAFN: generalExpensesAFN + individualExpenseTotals.afnExpenses
    }
  }

  // Calculate revenue distribution for each shareholder - separated by currency
  const calculateDistribution = () => {
    const totalRevenue = calculateTotalRevenue()

    return shareholders.map((shareholder: any) => {
      const sharePercentage = parseFloat(shareholder.sharePercentage || "0")
      
      // Calculate shareholder's revenue share in both currencies
      const shareAmountUSD = (totalRevenue.usdTotal * sharePercentage) / 100
      const shareAmountAFN = (totalRevenue.afnTotal * sharePercentage) / 100
      
      // Calculate expenses for this shareholder
      const expenseCalc = calculateExpenses(shareholder.id, sharePercentage)
      
      // Calculate final amounts in both currencies
      const finalAmountUSD = shareAmountUSD - expenseCalc.totalExpensesUSD
      const finalAmountAFN = shareAmountAFN - expenseCalc.totalExpensesAFN

      // Calculate receipt revenue breakdown by currency
      const receiptTotals = calculateSeparateReceiptAmounts(receipts.filter((r: any) => r.tenantName))
      const receiptRevenueUSD = (receiptTotals.usdAmount * sharePercentage) / 100
      const receiptRevenueAFN = (receiptTotals.afnAmount * sharePercentage) / 100

      // Calculate miscellaneous revenue breakdown by currency  
      const miscTotals = calculateSeparateRevenue(miscRevenues)
      const miscellaneousRevenueUSD = (miscTotals.usdRevenue * sharePercentage) / 100
      const miscellaneousRevenueAFN = (miscTotals.afnRevenue * sharePercentage) / 100

      return {
        shareholderName: shareholder.name,
        sharePercentage: sharePercentage,
        totalRevenueUSD: shareAmountUSD,
        totalRevenueAFN: shareAmountAFN,
        generalExpensesUSD: expenseCalc.generalExpensesUSD,
        generalExpensesAFN: expenseCalc.generalExpensesAFN,
        individualExpensesUSD: expenseCalc.individualExpensesUSD,
        individualExpensesAFN: expenseCalc.individualExpensesAFN,
        finalAmountUSD: finalAmountUSD,
        finalAmountAFN: finalAmountAFN,
        receiptRevenueUSD: receiptRevenueUSD,
        receiptRevenueAFN: receiptRevenueAFN,
        miscellaneousRevenueUSD: miscellaneousRevenueUSD,
        miscellaneousRevenueAFN: miscellaneousRevenueAFN
      }
    })
  }

  const distributionData = calculateDistribution()
  const totalRevenue = calculateTotalRevenue()

  // Save distribution mutation
  const saveDistributionMutation = useMutation({
    mutationFn: async ({ distributionData, distributionTitle }: { distributionData: any[], distributionTitle: string }) => {
      const response = await fetch('/api/save-distribution', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ distributionData, distributionTitle })
      })
      if (!response.ok) throw new Error('Failed to save distribution')
      return response.json()
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['revenue-distribution-history'] })
      queryClient.invalidateQueries({ queryKey: ['receipts'] })
      queryClient.invalidateQueries({ queryKey: ['expenses'] })
      queryClient.invalidateQueries({ queryKey: ['miscellaneous-revenues'] })
      setDistributionTitle("")
      alert('تقسیمات با موفقیت ذخیره شد و داده‌ها پاک شدند')
    },
    onError: (error) => {
      console.error('Error saving distribution:', error)
      alert('خطا در ذخیره تقسیمات')
    }
  })

  // Filter data based on search term
  const filteredData = distributionData.filter((item: any) => 
    item.shareholderName?.toLowerCase().includes(searchTerm.toLowerCase())
  )

  const handleExport = () => {
    const exportData = filteredData.map((item: any, index: number) => ({
      "شماره": index + 1,
      "نام سهم‌دار": item.shareholderName,
      "فیصدی سهم": `${item.sharePercentage}%`,
      "مجموع عواید ($)": formatCurrency(item.totalRevenueUSD.toString(), 'USD'),
      "مجموع عواید (؋)": formatCurrency(item.totalRevenueAFN.toString(), 'AFN'),
      "مصارف عمومی ($)": formatCurrency(item.generalExpensesUSD.toString(), 'USD'),
      "مصارف عمومی (؋)": formatCurrency(item.generalExpensesAFN.toString(), 'AFN'),
      "مبلغ نهایی ($)": formatCurrency(item.finalAmountUSD.toString(), 'USD'),
      "مبلغ نهایی (؋)": formatCurrency(item.finalAmountAFN.toString(), 'AFN'),
    }))

    exportToExcel(exportData, "revenue-distribution", "تقسیم عواید", true)
  }

  const handleExportAllShareholders = () => {
    const totalExpenses = calculateSeparateExpenses(expenses)
    
    const summaryData = [{
      "عنوان": "خلاصه تقسیم عواید تمام شرکا",
      "تاریخ": new Date().toLocaleDateString('fa-IR'),
      "کل عواید ($)": formatCurrency(totalRevenue.usdTotal.toString(), 'USD'),
      "کل عواید (؋)": formatCurrency(totalRevenue.afnTotal.toString(), 'AFN'),
      "کل مصارفات ($)": formatCurrency(totalExpenses.usdExpenses.toString(), 'USD'),
      "کل مصارفات (؋)": formatCurrency(totalExpenses.afnExpenses.toString(), 'AFN'),
    }]

    const detailedData = distributionData.map((item: any, index: number) => ({
      "شماره": index + 1,
      "نام شریک": item.shareholderName,
      "درصد سهم": `${item.sharePercentage}%`,
      "عواید ($)": formatCurrency(item.totalRevenueUSD.toString(), 'USD'),
      "عواید (؋)": formatCurrency(item.totalRevenueAFN.toString(), 'AFN'),
      "مصارف عمومی ($)": formatCurrency(item.generalExpensesUSD.toString(), 'USD'),
      "مصارف عمومی (؋)": formatCurrency(item.generalExpensesAFN.toString(), 'AFN'),
      "خالص ($)": formatCurrency(item.finalAmountUSD.toString(), 'USD'),
      "خالص (؋)": formatCurrency(item.finalAmountAFN.toString(), 'AFN'),
    }))

    const combinedData = [...summaryData, ...detailedData]
    exportToExcel(combinedData, "all-shareholders-statement", "صورت حساب همه شرکا", true)
  }

  const handleSaveDistribution = () => {
    if (!distributionTitle.trim()) {
      alert('لطفاً عنوان تقسیم را وارد کنید')
      return
    }

    if (distributionData.length === 0) {
      alert('هیچ داده‌ای برای ذخیره وجود ندارد')
      return
    }

    const confirmation = confirm(`آیا مطمئن هستید که می‌خواهید تقسیمات را با عنوان "${distributionTitle}" ذخیره کرده و تمام داده‌های فعلی (رسیدات، مصارفات، عواید متفرقه) را پاک کنید؟`)
    
    if (confirmation) {
      saveDistributionMutation.mutate({ distributionData, distributionTitle })
    }
  }

  const columns = [
    { key: "shareholderName", title: "نام شریک" },
    { 
      key: "sharePercentage", 
      title: "درصد سهم",
      render: (value: number) => `${value}%`
    },
    { 
      key: "totalRevenueUSD", 
      title: "عواید ($)",
      render: (value: number) => formatCurrency(value.toString(), 'USD')
    },
    { 
      key: "totalRevenueAFN", 
      title: "عواید (؋)",
      render: (value: number) => formatCurrency(value.toString(), 'AFN')
    },
    { 
      key: "generalExpensesUSD", 
      title: "مصارف عمومی ($)",
      render: (value: number) => formatCurrency(value.toString(), 'USD')
    },
    { 
      key: "generalExpensesAFN", 
      title: "مصارف عمومی (؋)",
      render: (value: number) => formatCurrency(value.toString(), 'AFN')
    },
    { 
      key: "finalAmountUSD", 
      title: "خالص ($)",
      render: (value: number) => formatCurrency(value.toString(), 'USD')
    },
    { 
      key: "finalAmountAFN", 
      title: "خالص (؋)",
      render: (value: number) => formatCurrency(value.toString(), 'AFN')
    },
  ]

  

  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">تقسیم عواید نظر به فیصدی شرکا</h1>
          <p className="text-muted-foreground">
            تقسیم کل عواید (رسیدات و عواید متفرقه) بین سهم‌داران
          </p>
        </div>
        <Button onClick={() => setLocation('/distribution-history')} variant="outline">
          <History className="h-4 w-4 mr-2" />
          مشاهده تاریخچه تقسیمات
        </Button>
      </div>

      {/* Summary Cards - Separated by Currency */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">کل عواید دلاری</CardTitle>
            <DollarSign className="h-4 w-4 text-green-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-green-600">
              {formatCurrencyDisplay(totalRevenue.usdTotal.toString(), 'USD')}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">کل عواید افغانی</CardTitle>
            <DollarSign className="h-4 w-4 text-green-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-green-600">
              {formatCurrencyDisplay(totalRevenue.afnTotal.toString(), 'AFN')}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">کل مصارف دلاری</CardTitle>
            <Calculator className="h-4 w-4 text-red-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-red-600">
              {formatCurrencyDisplay(
                calculateSeparateExpenses(expenses).usdExpenses.toString(), 'USD'
              )}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">کل مصارف افغانی</CardTitle>
            <Calculator className="h-4 w-4 text-red-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-red-600">
              {formatCurrencyDisplay(
                calculateSeparateExpenses(expenses).afnExpenses.toString(), 'AFN'
              )}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Revenue Breakdown by Shareholder */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {shareholders.map((shareholder: any, index: number) => {
          const distribution = distributionData.find((d: any) => d.shareholderName === shareholder.name)

          return (
            <Card key={shareholder.id} data-testid={`card-shareholder-${shareholder.id}`}>
              <CardHeader>
                <CardTitle className="flex items-center justify-between">
                  <span data-testid={`text-shareholder-name-${shareholder.id}`}>{shareholder.name}</span>
                  <span className="text-sm bg-primary/10 px-2 py-1 rounded" data-testid={`text-share-percentage-${shareholder.id}`}>
                    {shareholder.sharePercentage}%
                  </span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div className="grid grid-cols-2 gap-2">
                    <div className="text-center">
                      <div className="text-xs text-muted-foreground">عواید رسیدات ($)</div>
                      <div className="font-medium text-blue-600">
                        {formatCurrencyDisplay((distribution?.receiptRevenueUSD || 0).toString(), 'USD')}
                      </div>
                    </div>
                    <div className="text-center">
                      <div className="text-xs text-muted-foreground">عواید رسیدات (؋)</div>
                      <div className="font-medium text-blue-600">
                        {formatCurrencyDisplay((distribution?.receiptRevenueAFN || 0).toString(), 'AFN')}
                      </div>
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-2">
                    <div className="text-center">
                      <div className="text-xs text-muted-foreground">عواید متفرقه ($)</div>
                      <div className="font-medium text-orange-600">
                        {formatCurrencyDisplay((distribution?.miscellaneousRevenueUSD || 0).toString(), 'USD')}
                      </div>
                    </div>
                    <div className="text-center">
                      <div className="text-xs text-muted-foreground">عواید متفرقه (؋)</div>
                      <div className="font-medium text-orange-600">
                        {formatCurrencyDisplay((distribution?.miscellaneousRevenueAFN || 0).toString(), 'AFN')}
                      </div>
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-2">
                    <div className="text-center">
                      <div className="text-xs text-muted-foreground">مصارف عمومی ($)</div>
                      <div className="font-medium text-red-500">
                        -{formatCurrencyDisplay((distribution?.generalExpensesUSD || 0).toString(), 'USD')}
                      </div>
                    </div>
                    <div className="text-center">
                      <div className="text-xs text-muted-foreground">مصارف عمومی (؋)</div>
                      <div className="font-medium text-red-500">
                        -{formatCurrencyDisplay((distribution?.generalExpensesAFN || 0).toString(), 'AFN')}
                      </div>
                    </div>
                  </div>
                  <div className="border-t pt-2">
                    <div className="grid grid-cols-2 gap-2">
                      <div className="text-center">
                        <div className="text-xs text-muted-foreground">مبلغ نهایی ($)</div>
                        <div className="font-bold text-green-600">
                          {formatCurrencyDisplay((distribution?.finalAmountUSD || 0).toString(), 'USD')}
                        </div>
                      </div>
                      <div className="text-center">
                        <div className="text-xs text-muted-foreground">مبلغ نهایی (؋)</div>
                        <div className="font-bold text-green-600">
                          {formatCurrencyDisplay((distribution?.finalAmountAFN || 0).toString(), 'AFN')}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          )
        })}
      </div>

      {/* Search Box */}
      <div className="flex items-center gap-2 w-full max-w-md">
        <Search className="h-4 w-4 text-muted-foreground" />
        <Input
          placeholder="جستجو بر اساس نام سهم‌دار..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="flex-1"
        />
      </div>

      {/* Save Distribution Controls */}
      <Card>
        <CardHeader>
          <CardTitle>کلید تقسیمات - ذخیره و شروع دوره جدید</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div className="flex gap-2">
              <Input
                placeholder="عنوان تقسیم (مثال: تقسیم ماه جدی ۱۴۰۳)"
                value={distributionTitle}
                onChange={(e) => setDistributionTitle(e.target.value)}
                className="flex-1"
                data-testid="input-distribution-title"
              />
              <Button 
                onClick={handleSaveDistribution}
                disabled={saveDistributionMutation.isPending || !distributionTitle.trim()}
                className="bg-green-600 hover:bg-green-700 text-white px-6 py-2"
                size="lg"
                data-testid="button-save-distribution"
              >
                {saveDistributionMutation.isPending ? 'در حال ذخیره...' : 'کلید تقسیمات'}
              </Button>
            </div>
            <p className="text-sm text-muted-foreground">
              با کلیک بر روی کلید تقسیمات، عواید فعلی بین شرکا تقسیم شده و در تاریخچه ذخیره می‌شود. سپس تمام رسیدات، مصارفات و عواید متفرقه پاک شده تا دوره جدید از صفر شروع شود.
            </p>
          </div>
        </CardContent>
      </Card>

      {/* Export Buttons */}
      <div className="flex gap-4 justify-end">
        <Button onClick={handleExport} variant="outline">
          خروجی جدول تقسیم عواید
        </Button>
        <Button onClick={handleExportAllShareholders}>
          صورت حساب کلی همه شرکا
        </Button>
      </div>

      {/* Data Table */}
      <DataTable
        title={`جدول تقسیم عواید (${filteredData.length})`}
        data={filteredData}
        columns={columns}
        onExport={handleExport}
        showAddButton={false}
        showEditButton={false}
        showDeleteButton={false}
      />

      {/* Total Verification */}
      <Card>
        <CardHeader>
          <CardTitle>تایید محاسبات</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <div className="flex justify-between">
                <span>مجموع فیصدی سهم‌داران:</span>
                <span className="font-medium">
                  {shareholders.reduce((sum: number, sh: any) => sum + parseFloat(sh.sharePercentage || "0"), 0)}%
                </span>
              </div>
              <div className="flex justify-between">
                <span>کل عواید دلاری:</span>
                <span className="font-medium">
                  {formatCurrencyDisplay(totalRevenue.usdTotal.toString(), 'USD')}
                </span>
              </div>
              <div className="flex justify-between">
                <span>کل عواید افغانی:</span>
                <span className="font-medium">
                  {formatCurrencyDisplay(totalRevenue.afnTotal.toString(), 'AFN')}
                </span>
              </div>
            </div>
            <div className="space-y-2">
              <div className="flex justify-between">
                <span>مجموع تقسیم شده ($):</span>
                <span className="font-medium">
                  {formatCurrencyDisplay(
                    distributionData.reduce((sum: number, d: any) => sum + d.totalRevenueUSD, 0).toString(), 
                    'USD'
                  )}
                </span>
              </div>
              <div className="flex justify-between">
                <span>مجموع تقسیم شده (؋):</span>
                <span className="font-medium">
                  {formatCurrencyDisplay(
                    distributionData.reduce((sum: number, d: any) => sum + d.totalRevenueAFN, 0).toString(), 
                    'AFN'
                  )}
                </span>
              </div>
              <div className="flex justify-between">
                <span>تفاوت ($):</span>
                <span className={`font-medium ${
                  Math.abs(totalRevenue.usdTotal - distributionData.reduce((sum: number, d: any) => sum + d.totalRevenueUSD, 0)) < 0.01 
                    ? 'text-green-600' : 'text-red-600'
                }`}>
                  {formatCurrencyDisplay(
                    (totalRevenue.usdTotal - distributionData.reduce((sum: number, d: any) => sum + d.totalRevenueUSD, 0)).toString(), 
                    'USD'
                  )}
                </span>
              </div>
              <div className="flex justify-between">
                <span>تفاوت (؋):</span>
                <span className={`font-medium ${
                  Math.abs(totalRevenue.afnTotal - distributionData.reduce((sum: number, d: any) => sum + d.totalRevenueAFN, 0)) < 0.01 
                    ? 'text-green-600' : 'text-red-600'
                }`}>
                  {formatCurrencyDisplay(
                    (totalRevenue.afnTotal - distributionData.reduce((sum: number, d: any) => sum + d.totalRevenueAFN, 0)).toString(), 
                    'AFN'
                  )}
                </span>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
