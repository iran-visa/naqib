
import { useState } from "react"
import { useQuery } from "@tanstack/react-query"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { exportToExcel, exportToPDF, formatCurrency } from "@/lib/exportUtils"
import { FileText, Download, Printer } from "lucide-react"
import { printTable } from "@/lib/printUtils"

export default function PrintPage() {
  const [reportType, setReportType] = useState("")
  const [dateFrom, setDateFrom] = useState("")
  const [dateTo, setDateTo] = useState("")

  // Fetch all data
  const { data: shareholders = [] } = useQuery({
    queryKey: ['shareholders'],
    queryFn: async () => {
      const response = await fetch('/api/shareholders')
      if (!response.ok) throw new Error('Failed to fetch shareholders')
      return response.json()
    }
  })

  const { data: miscellaneousRevenue = [] } = useQuery({
    queryKey: ['miscellaneous-revenue'],
    queryFn: async () => {
      const response = await fetch('/api/miscellaneous-revenue')
      if (!response.ok) throw new Error('Failed to fetch miscellaneous revenue')
      return response.json()
    }
  })

  const { data: electricityExpenses = [] } = useQuery({
    queryKey: ['electricity-expenses'],
    queryFn: async () => {
      const response = await fetch('/api/electricity-expenses')
      if (!response.ok) throw new Error('Failed to fetch electricity expenses')
      return response.json()
    }
  })

  const { data: cleaningServices = [] } = useQuery({
    queryKey: ['cleaning-services'],
    queryFn: async () => {
      const response = await fetch('/api/cleaning-services')
      if (!response.ok) throw new Error('Failed to fetch cleaning services')
      return response.json()
    }
  })

  const { data: customerBalances = [] } = useQuery({
    queryKey: ['customer-balances'],
    queryFn: async () => {
      const response = await fetch('/api/customer-balances')
      if (!response.ok) throw new Error('Failed to fetch customer balances')
      return response.json()
    }
  })

  const { data: expenses = [] } = useQuery({
    queryKey: ['expenses'],
    queryFn: async () => {
      const response = await fetch('/api/expenses')
      if (!response.ok) throw new Error('Failed to fetch expenses')
      return response.json()
    }
  })

  const { data: receipts = [] } = useQuery({
    queryKey: ['receipts'],
    queryFn: async () => {
      const response = await fetch('/api/receipts')
      if (!response.ok) throw new Error('Failed to fetch receipts')
      return response.json()
    }
  })

  const calculateComprehensiveTotals = () => {
    // Calculate totals from all revenue sources
    const miscRevenueDollar = miscellaneousRevenue.reduce((sum: number, item: any) => 
      sum + parseFloat(item.totalAmountDollar || "0"), 0)
    const miscRevenueAfghani = miscellaneousRevenue.reduce((sum: number, item: any) => 
      sum + parseFloat(item.totalAmountAfghani || "0"), 0)
    
    const receiptsDollar = receipts.filter((item: any) => item.currency === "USD")
      .reduce((sum: number, item: any) => sum + parseFloat(item.amountPaid || "0"), 0)
    const receiptsAfghani = receipts.filter((item: any) => item.currency === "AFN")
      .reduce((sum: number, item: any) => sum + parseFloat(item.amountPaid || "0"), 0)
    
    // Calculate totals from all expense sources  
    const expensesDollar = expenses.filter((item: any) => item.currency === "USD")
      .reduce((sum: number, item: any) => sum + parseFloat(item.amount || "0"), 0)
    const expensesAfghani = expenses.filter((item: any) => item.currency === "AFN")
      .reduce((sum: number, item: any) => sum + parseFloat(item.amount || "0"), 0)
    
    const electricityDollar = electricityExpenses.reduce((sum: number, item: any) => 
      sum + parseFloat(item.totalAmountDollar || "0"), 0)
    const electricityAfghani = electricityExpenses.reduce((sum: number, item: any) => 
      sum + parseFloat(item.totalAmountAfghani || "0"), 0)
    
    const cleaningDollar = cleaningServices.reduce((sum: number, item: any) => 
      sum + parseFloat(item.totalAmountDollar || "0"), 0)
    const cleaningAfghani = cleaningServices.reduce((sum: number, item: any) => 
      sum + parseFloat(item.totalAmountAfghani || "0"), 0)
    
    return {
      totalRevenueDollar: miscRevenueDollar + receiptsDollar,
      totalRevenueAfghani: miscRevenueAfghani + receiptsAfghani,
      totalExpensesDollar: expensesDollar + electricityDollar + cleaningDollar,
      totalExpensesAfghani: expensesAfghani + electricityAfghani + cleaningAfghani,
      miscRevenueDollar,
      miscRevenueAfghani,
      receiptsDollar,
      receiptsAfghani,
      expensesDollar,
      expensesAfghani,
      electricityDollar,
      electricityAfghani,
      cleaningDollar,
      cleaningAfghani
    }
  }

  const handleExportPDF = () => {
    let data = []
    let title = ""

    switch (reportType) {
      case "comprehensive-totals":
        const totals = calculateComprehensiveTotals()
        data = [
          {
            "بخش": "عواید متفرقه",
            "مبلغ دالر": formatCurrency(totals.miscRevenueDollar.toString(), "USD"),
            "مبلغ افغانی": formatCurrency(totals.miscRevenueAfghani.toString(), "AFN")
          },
          {
            "بخش": "رسیدات",
            "مبلغ دالر": formatCurrency(totals.receiptsDollar.toString(), "USD"),
            "مبلغ افغانی": formatCurrency(totals.receiptsAfghani.toString(), "AFN")
          },
          {
            "بخش": "مصارفعمومی",
            "مبلغ دالر": formatCurrency(totals.expensesDollar.toString(), "USD"),
            "مبلغ افغانی": formatCurrency(totals.expensesAfghani.toString(), "AFN")
          },
          {
            "بخش": "صرفیه برق",
            "مبلغ دالر": formatCurrency(totals.electricityDollar.toString(), "USD"),
            "مبلغ افغانی": formatCurrency(totals.electricityAfghani.toString(), "AFN")
          },
          {
            "بخش": "خدمات صفایی",
            "مبلغ دالر": formatCurrency(totals.cleaningDollar.toString(), "USD"),
            "مبلغ افغانی": formatCurrency(totals.cleaningAfghani.toString(), "AFN")
          }
        ]
        title = "گزارش کامل عوایدو مصارف"
        break
      case "customer-balances":
        data = customerBalances.map((item: any, index: number) => ({
          "شماره": index + 1,
          "نام مستاجر": item.tenantName,
          "باقیات دالری": formatCurrency(item.dollarBalance?.toString() || "0", "USD"),
          "باقیات افغانی": formatCurrency(item.afghaniBalance?.toString() || "0", "AFN"),
          "مجموع باقیات": formatCurrency(item.totalBalance?.toString() || "0", "USD"),
        }))
        title = "گزارش باقیات مشتریان"
        break
      case "expenses":
        data = expenses.map((item: any, index: number) => ({
          "شماره": index + 1,
          "تاریخ": item.date,
          "تفصیلات": item.description,
          "مبلغ": formatCurrency(item.amount || "0", item.currency),
          "نوع مصرف": item.expenseType === "general" ? "عمومی" : "انفرادی",
        }))
        title = "گزارش مصارفات"
        break
      case "receipts":
        data = receipts.map((item: any, index: number) => ({
          "شماره": index + 1,
          "شماره رسید": item.receiptNumber,
          "تاریخ": item.date,
          "نام مستاجر": item.tenantName,
          "نوع پرداخت": item.paymentType,
          "مبلغ": formatCurrency(item.amountPaid?.toString() || "0", item.currency),
        }))
        title = "گزارش رسیدات"
        break
      case "miscellaneous-revenue":
        data = miscellaneousRevenue.map((item: any, index: number) => ({
          "شماره": index + 1,
          "نام مستاجر": item.tenantName,
          "شماره دکان": item.shopNumber,
          "مبلغ دالر": formatCurrency(item.totalAmountDollar || "0", "USD"),
          "مبلغ افغانی": formatCurrency(item.totalAmountAfghani || "0", "AFN"),
          "توضیحات": item.details || "-",
        }))
        title = "گزارش عوایدمتفرقه"
        break
      case "electricity":
        data = electricityExpenses.map((item: any, index: number) => ({
          "شماره": index + 1,
          "نام مستاجر": item.tenantName,
          "شماره دکان": item.shopNumber,
          "مصرف کیلووات": item.consumedKilowatts,
          "مبلغ دالر": formatCurrency(item.totalAmountDollar || "0", "USD"),
          "مبلغ افغانی": formatCurrency(item.totalAmountAfghani || "0", "AFN"),
        }))
        title = "گزارش صرفیه برق"
        break
      case "cleaning":
        data = cleaningServices.map((item: any, index: number) => ({
          "شماره": index + 1,
          "نام مستاجر": item.tenantName,
          "شماره دکان": item.shopNumber,
          "ماههای خدمات": item.serviceMonths,
          "مبلغ دالر": formatCurrency(item.totalAmountDollar || "0", "USD"),
          "مبلغ افغانی": formatCurrency(item.totalAmountAfghani || "0", "AFN"),
        }))
        title = "گزارش خدمات صفایی"
        break
    }

    if (data.length > 0) {
      exportToPDF(data, title)
    }
  }

  const handleExportExcel = () => {
    let data = []
    let filename = ""

    switch (reportType) {
      case "comprehensive-totals":
        const totals = calculateComprehensiveTotals()
        data = [
          {
            "بخش": "عواید متفرقه",
            "مبلغ دالر": formatCurrency(totals.miscRevenueDollar.toString(), "USD"),
            "مبلغ افغانی": formatCurrency(totals.miscRevenueAfghani.toString(), "AFN")
          },
          {
            "بخش": "رسیدات",
            "مبلغ دالر": formatCurrency(totals.receiptsDollar.toString(), "USD"),
            "مبلغ افغانی": formatCurrency(totals.receiptsAfghani.toString(), "AFN")
          },
          {
            "بخش": "مجموع عواید",
            "مبلغ دالر": formatCurrency(totals.totalRevenueDollar.toString(), "USD"),
            "مبلغ افغانی": formatCurrency(totals.totalRevenueAfghani.toString(), "AFN")
          },
          {
            "بخش": "مصارف عمومی",
            "مبلغ دالر": formatCurrency(totals.expensesDollar.toString(), "USD"),
            "مبلغ افغانی": formatCurrency(totals.expensesAfghani.toString(), "AFN")
          },
          {
            "بخش": "صرفیه برق",
            "مبلغ دالر": formatCurrency(totals.electricityDollar.toString(), "USD"),
            "مبلغ افغانی": formatCurrency(totals.electricityAfghani.toString(), "AFN")
          },
          {
            "بخش": "خدمات صفایی",
            "مبلغ دالر": formatCurrency(totals.cleaningDollar.toString(), "USD"),
            "مبلغ افغانی": formatCurrency(totals.cleaningAfghani.toString(), "AFN")
          },
          {
            "بخش": "مجموع مصارف",
            "مبلغ دالر": formatCurrency(totals.totalExpensesDollar.toString(), "USD"),
            "مبلغ افغانی": formatCurrency(totals.totalExpensesAfghani.toString(), "AFN")
          },
          {
            "بخش": "سود خالص",
            "مبلغ دالر": formatCurrency((totals.totalRevenueDollar - totals.totalExpensesDollar).toString(), "USD"),
            "مبلغ افغانی": formatCurrency((totals.totalRevenueAfghani - totals.totalExpensesAfghani).toString(), "AFN")
          }
        ]
        filename = "comprehensive-totals"
        break
      case "customer-balances":
        data = customerBalances.map((item: any, index: number) => ({
          "شماره": index + 1,
          "نام مستاجر": item.tenantName,
          "باقیات دالری": formatCurrency(item.dollarBalance?.toString() || "0", "USD"),
          "باقیات افغانی": formatCurrency(item.afghaniBalance?.toString() || "0", "AFN"),
          "مجموع باقیات": formatCurrency(item.totalBalance?.toString() || "0", "USD"),
        }))
        filename = "customer-balances"
        break
      case "expenses":
        data = expenses.map((item: any, index: number) => ({
          "شماره": index + 1,
          "تاریخ": item.date,
          "تفصیلات": item.description,
          "مبلغ": formatCurrency(item.amount || "0", item.currency),
          "نوع مصرف": item.expenseType === "general" ? "عمومی" : "انفرادی",
        }))
        filename = "expenses"
        break
      case "receipts":
        data = receipts.map((item: any, index: number) => ({
          "شماره": index + 1,
          "شماره رسید": item.receiptNumber,
          "تاریخ": item.date,
          "نام مستاجر": item.tenantName,
          "نوع پرداخت": item.paymentType,
          "مبلغ": formatCurrency(item.amountPaid?.toString() || "0", item.currency),
        }))
        filename = "receipts"
        break
      case "miscellaneous-revenue":
        data = miscellaneousRevenue.map((item: any, index: number) => ({
          "شماره": index + 1,
          "نام مستاجر": item.tenantName,
          "شماره دکان": item.shopNumber,
          "مبلغ دالر": formatCurrency(item.totalAmountDollar || "0", "USD"),
          "مبلغ افغانی": formatCurrency(item.totalAmountAfghani || "0", "AFN"),
          "توضیحات": item.details || "-",
        }))
        filename = "miscellaneous-revenue"
        break
      case "electricity":
        data = electricityExpenses.map((item: any, index: number) => ({
          "شماره": index + 1,
          "نام مستاجر": item.tenantName,
          "شماره دکان": item.shopNumber,
          "مصرف کیلووات": item.consumedKilowatts,
          "مبلغ دالر": formatCurrency(item.totalAmountDollar || "0", "USD"),
          "مبلغ افغانی": formatCurrency(item.totalAmountAfghani || "0", "AFN"),
        }))
        filename = "electricity"
        break
      case "cleaning":
        data = cleaningServices.map((item: any, index: number) => ({
          "شماره": index + 1,
          "نام مستاجر": item.tenantName,
          "شماره دکان": item.shopNumber,
          "ماههای خدمات": item.serviceMonths,
          "مبلغ دالر": formatCurrency(item.totalAmountDollar || "0", "USD"),
          "مبلغ افغانی": formatCurrency(item.totalAmountAfghani || "0", "AFN"),
        }))
        filename = "cleaning"
        break
    }

    if (data.length > 0) {
      exportToExcel(data, filename, "گزارش")
    }
  }

  const handlePrint = () => {
    if (reportType === "comprehensive-totals") {
      const totals = calculateComprehensiveTotals()
      const data = [
        {
          "بخش": "عواید متفرقه",
          "مبلغ دالر": `$${totals.miscRevenueDollar.toLocaleString('fa-IR')}`,
          "مبلغ افغانی": `${totals.miscRevenueAfghani.toLocaleString('fa-IR')} ؋`
        },
        {
          "بخش": "رسیدات",
          "مبلغ دالر": `$${totals.receiptsDollar.toLocaleString('fa-IR')}`,
          "مبلغ افغانی": `${totals.receiptsAfghani.toLocaleString('fa-IR')} ؋`
        },
        {
          "بخش": "مجموع عواید",
          "مبلغ دالر": `$${totals.totalRevenueDollar.toLocaleString('fa-IR')}`,
          "مبلغ افغانی": `${totals.totalRevenueAfghani.toLocaleString('fa-IR')} ؋`
        },
        {
          "بخش": "مصارفعمومی",
          "مبلغ دالر": `$${totals.expensesDollar.toLocaleString('fa-IR')}`,
          "مبلغ افغانی": `${totals.expensesAfghani.toLocaleString('fa-IR')} ؋`
        },
        {
          "بخش": "صرفیه برق",
          "مبلغ دالر": `$${totals.electricityDollar.toLocaleString('fa-IR')}`,
          "مبلغ افغانی": `${totals.electricityAfghani.toLocaleString('fa-IR')} ؋`
        },
        {
          "بخش": "خدمات صفایی",
          "مبلغ دالر": `$${totals.cleaningDollar.toLocaleString('fa-IR')}`,
          "مبلغ افغانی": `${totals.cleaningAfghani.toLocaleString('fa-IR')} ؋`
        },
        {
          "بخش": "مجموع مصارف",
          "مبلغ دالر": `$${totals.totalExpensesDollar.toLocaleString('fa-IR')}`,
          "مبلغ افغانی": `${totals.totalExpensesAfghani.toLocaleString('fa-IR')} ؋`
        },
        {
          "بخش": "سود خالص",
          "مبلغ دالر": `$${(totals.totalRevenueDollar - totals.totalExpensesDollar).toLocaleString('fa-IR')}`,
          "مبلغ افغانی": `${(totals.totalRevenueAfghani - totals.totalExpensesAfghani).toLocaleString('fa-IR')} ؋`
        }
      ]
      
      const columns = [
        { title: "بخش", key: "بخش" },
        { title: "مبلغ دالر", key: "مبلغ دالر" },
        { title: "مبلغ افغانی", key: "مبلغ افغانی" }
      ]
      
      printTable(data, "گزارش کامل عوایدو مصارف - مرکز تجارتی المدینه", columns, false)
    } else {
      window.print()
    }
  }

  return (
    <div className="p-6 space-y-6">
      <div>
        <h1 className="text-3xl font-bold">چاپ و گزارشات</h1>
        <p className="text-muted-foreground">
          صدور گزارشات و چاپ اطلاعات
        </p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>تنظیمات گزارش</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <Label htmlFor="report-type">نوع گزارش</Label>
              <Select value={reportType} onValueChange={setReportType}>
                <SelectTrigger>
                  <SelectValue placeholder="انتخاب نوع گزارش" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="comprehensive-totals">گزارش کامل عوایدو مصارف</SelectItem>
                  <SelectItem value="customer-balances">باقیات مشتریان</SelectItem>
                  <SelectItem value="expenses">مصارفات</SelectItem>
                  <SelectItem value="receipts">رسیدات</SelectItem>
                  <SelectItem value="miscellaneous-revenue">عوایدمتفرقه</SelectItem>
                  <SelectItem value="electricity">صرفیه برق</SelectItem>
                  <SelectItem value="cleaning">خدمات صفایی</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div>
              <Label htmlFor="date-from">از تاریخ</Label>
              <Input
                id="date-from"
                type="date"
                value={dateFrom}
                onChange={(e) => setDateFrom(e.target.value)}
              />
            </div>
            <div>
              <Label htmlFor="date-to">تا تاریخ</Label>
              <Input
                id="date-to"
                type="date"
                value={dateTo}
                onChange={(e) => setDateTo(e.target.value)}
              />
            </div>
          </div>

          <div className="flex gap-2">
            <Button onClick={handleExportPDF} disabled={!reportType}>
              <FileText className="h-4 w-4 mr-2" />
              صدور PDF
            </Button>
            <Button onClick={handleExportExcel} disabled={!reportType} variant="outline">
              <Download className="h-4 w-4 mr-2" />
              صدور Excel
            </Button>
            <Button onClick={handlePrint} disabled={!reportType} variant="outline">
              <Printer className="h-4 w-4 mr-2" />
              چاپ
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Preview Section */}
      {reportType && (
        <Card>
          <CardHeader>
            <CardTitle>پیش‌نمایش گزارش</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-center py-8 text-muted-foreground">
              گزارش انتخاب شده: {reportType === "customer-balances" ? "باقیات مشتریان" : 
                                   reportType === "expenses" ? "مصارفات" :
                                   reportType === "receipts" ? "رسیدات" : reportType}
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  )
}
