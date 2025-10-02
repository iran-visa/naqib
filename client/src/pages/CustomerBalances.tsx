import { useState, useMemo, useEffect } from "react"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form"
import { DataTable } from "@/components/DataTable"
import { FormDialog } from "@/components/FormDialog"
import { insertCustomerBalanceSchema, type InsertCustomerBalance, type CustomerBalance } from "@shared/schema"
import { formatCurrency, exportToExcel } from "@/lib/exportUtils"
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query"
import { apiRequest } from "@/lib/queryClient"
import { useToast } from "@/hooks/use-toast"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Calculator, RefreshCw, Eye, Printer } from "lucide-react"
import { Link } from "wouter"

export default function CustomerBalances() {
  const { toast } = useToast()
  const queryClient = useQueryClient()

  // Fetch all data needed for calculations
  const { data: balances = [], isLoading, error } = useQuery<CustomerBalance[]>({
    queryKey: ['/api/customer-balances'],
  })

  const { data: receipts = [] } = useQuery({
    queryKey: ['/api/receipts'],
    queryFn: async () => {
      const response = await fetch('/api/receipts')
      if (!response.ok) throw new Error('Network response was not ok')
      return response.json()
    }
  })

  const { data: shopRentals = [] } = useQuery({
    queryKey: ['/api/shop-rental-revenues'],
    queryFn: async () => {
      const response = await fetch('/api/shop-rental-revenues')
      if (!response.ok) throw new Error('Network response was not ok')
      return response.json()
    }
  })

  const { data: electricityExpenses = [] } = useQuery({
    queryKey: ['/api/electricity-expenses'],
    queryFn: async () => {
      const response = await fetch('/api/electricity-expenses')
      if (!response.ok) throw new Error('Network response was not ok')
      return response.json()
    }
  })

  const { data: cleaningServices = [] } = useQuery({
    queryKey: ['/api/cleaning-services'],
    queryFn: async () => {
      const response = await fetch('/api/cleaning-services')
      if (!response.ok) throw new Error('Network response was not ok')
      return response.json()
    }
  })

  const [isDialogOpen, setIsDialogOpen] = useState(false)
  const [editingItem, setEditingItem] = useState<any>(null)
  const [calculatedBalances, setCalculatedBalances] = useState<any[]>([])
  const [searchTerm, setSearchTerm] = useState("");

  // Filter customers based on search term
  const filteredCustomers = useMemo(() => {
    if (!balances || !searchTerm) return balances || [];

    const term = searchTerm.toLowerCase().trim();
    return balances.filter(customer => 
      customer.tenantName.toLowerCase().includes(term) ||
      customer.details?.toLowerCase().includes(term) // Assuming details might contain related info
    );
  }, [balances, searchTerm]);


  const form = useForm<InsertCustomerBalance>({
    resolver: zodResolver(insertCustomerBalanceSchema),
    defaultValues: {
      tenantName: "",
      dollarBalance: "",
      afghaniBalance: "",
      totalBalance: "",
      details: "",
    },
  })

  // Calculate balances from existing data
  useEffect(() => {
    const calculateBalances = () => {
      const customerData: any = {}

      // Get all unique customers from different sources
      const allCustomers = new Set()

      shopRentals.forEach((rental: any) => {
        if (rental.tenantName) allCustomers.add(rental.tenantName)
      })

      electricityExpenses.forEach((expense: any) => {
        if (expense.tenantName) allCustomers.add(expense.tenantName)
      })

      cleaningServices.forEach((service: any) => {
        if (service.tenantName) allCustomers.add(service.tenantName)
      })

      // Calculate for each customer
      Array.from(allCustomers).forEach((customerName: any) => {
        let totalOwed = 0
        let totalPaid = 0
        let details: string[] = []

        // Calculate from shop rentals - total contract amount is what customer owes
        const customerRentals = shopRentals.filter((r: any) => 
          r.tenantName?.toLowerCase() === customerName.toLowerCase()
        )
        customerRentals.forEach((rental: any) => {
          const totalContract = parseFloat(rental.totalContractAmount || "0")

          // Add total contract to owed amount
          totalOwed += totalContract

          details.push(`کرایه دکان ${rental.shopNumber}: ${formatCurrency(totalContract.toString(), "USD")} (${rental.contractMonths} ماه)`)
        })

        // Calculate from electricity
        const customerElectricity = electricityExpenses.filter((e: any) => 
          e.tenantName?.toLowerCase() === customerName.toLowerCase()
        )
        customerElectricity.forEach((expense: any) => {
          const amount = parseFloat(expense.totalAmountAfghani || "0")
          // Keep currency separation - don't convert AFN to USD
          details.push(`برق: ${formatCurrency(expense.totalAmountAfghani || "0", "AFN")}`)
        })

        // Calculate from cleaning services
        const customerCleaning = cleaningServices.filter((c: any) => 
          c.tenantName?.toLowerCase() === customerName.toLowerCase()
        )
        customerCleaning.forEach((service: any) => {
          const amount = parseFloat(service.totalAmountAfghani || "0")
          // Keep currency separation - don't convert AFN to USD
          details.push(`صفایی: ${formatCurrency(service.totalAmountAfghani || "0", "AFN")}`)
        })

        // Calculate payments received (including advance payments)
        const customerReceipts = receipts.filter((r: any) => 
          r.tenantName?.toLowerCase() === customerName.toLowerCase()
        )

        let totalAdvancePayments = 0
        let totalRegularPayments = 0

        customerReceipts.forEach((receipt: any) => {
          const amount = parseFloat(receipt.amountPaid || "0")
          // Handle currencies separately without conversion
          const amountForCalculation = receipt.currency === "USD" ? amount : 0

          // Check if this is an advance payment
          const isAdvancePayment = receipt.description?.includes("پیش پرداخت") || 
                                 receipt.description?.includes("advance") ||
                                 receipt.receiptNumber?.includes("ADV")

          if (isAdvancePayment) {
            totalAdvancePayments += amountForCalculation
          } else {
            totalRegularPayments += amountForCalculation
          }

          totalPaid += amountForCalculation
        })

        const balance = totalOwed - totalPaid

        if (balance !== 0 || customerReceipts.length > 0) {
          // Add receipt breakdown to details
          const receiptDetails = []
          if (totalAdvancePayments > 0) {
            receiptDetails.push(`پیش پرداخت: ${formatCurrency(totalAdvancePayments.toString(), "USD")}`)
          }
          if (totalRegularPayments > 0) {
            receiptDetails.push(`پرداخت‌های ماهوار: ${formatCurrency(totalRegularPayments.toString(), "USD")}`)
          }

          const finalDetails = [...details, ...receiptDetails].join(', ')

          customerData[customerName] = {
            tenantName: customerName,
            totalOwed: totalOwed,
            totalPaid: totalPaid,
            totalAdvancePayments: totalAdvancePayments,
            totalRegularPayments: totalRegularPayments,
            balance: balance,
            details: finalDetails,
            receiptsCount: customerReceipts.length
          }
        }
      })

      setCalculatedBalances(Object.values(customerData))
    }

    if (shopRentals.length > 0 || electricityExpenses.length > 0 || cleaningServices.length > 0 || receipts.length > 0) {
      calculateBalances()
    }
  }, [shopRentals, electricityExpenses, cleaningServices, receipts])

  // Auto-generate customer balances and receipts for existing data
  const generateBalancesMutation = useMutation({
    mutationFn: async () => {
      // Process existing shop rentals to create balances and receipts
      for (const rental of shopRentals) {
        const monthlyRent = parseFloat(rental.monthlyRentDollar || "0")
        const contractMonths = parseInt(rental.contractMonths || "1")
        const totalContract = monthlyRent * contractMonths
        const advancePayment = parseFloat(rental.advancePayment || "0")
        const remainingBalance = Math.max(0, totalContract - advancePayment)

        // Check if customer balance already exists
        const existingBalance = balances.find((b: any) => 
          b.tenantName?.toLowerCase() === rental.tenantName?.toLowerCase()
        )

        const balanceData = {
          tenantName: rental.tenantName,
          dollarBalance: remainingBalance.toFixed(2),
          afghaniBalance: "0",
          totalBalance: remainingBalance.toFixed(2),
          details: `باقی کرایه دکان ${rental.shopNumber} - قرار داد ${contractMonths} ماهه (مجموع: $${totalContract} - پیش: $${advancePayment})`
        }

        // Create or update customer balance
        if (existingBalance) {
          await apiRequest('PUT', `/api/customer-balances/${existingBalance.id}`, balanceData)
        } else {
          await apiRequest('POST', '/api/customer-balances', balanceData)
        }

        // Create receipt for advance payment if any
        if (advancePayment > 0) {
          // Check if receipt already exists
          const existingReceipt = receipts.find((r: any) => 
            r.tenantName?.toLowerCase() === rental.tenantName?.toLowerCase() &&
            r.description?.includes(`پیش پرداخت کرایه دکان ${rental.shopNumber}`)
          )

          if (!existingReceipt) {
            await apiRequest('POST', '/api/receipts', {
              receiptNumber: `ADV-${rental.shopNumber}-${rental.id.substring(0, 8)}`,
              date: rental.date || new Date().toLocaleDateString('fa-IR'),
              tenantName: rental.tenantName,
              shopNumber: rental.shopNumber,
              paymentType: "rent",
              amountPaid: advancePayment.toString(),
              currency: "USD",
              description: `پیش پرداخت کرایه دکان ${rental.shopNumber}`
            })
          }
        }
      }

      return true
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['/api/customer-balances'] })
      queryClient.invalidateQueries({ queryKey: ['/api/receipts'] })
      toast({ title: "باقیات و رسیدات با موفقیت محاسبه و به‌روزرسانی شد" })
    },
    onError: () => {
      toast({ title: "خطا در محاسبه باقیات", variant: "destructive" })
    }
  })

  // Create customer balance mutation
  const createMutation = useMutation({
    mutationFn: (data: InsertCustomerBalance) => {
      const dollarBal = parseFloat(data.dollarBalance || "0")
      const afghaniBal = parseFloat(data.afghaniBalance || "0") 
      const total = dollarBal + (afghaniBal / 85) // Convert AFN to USD

      const finalData = {
        ...data,
        totalBalance: total.toString(),
      }

      return apiRequest('POST', '/api/customer-balances', finalData)
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['/api/customer-balances'] })
      queryClient.invalidateQueries({ queryKey: ['/api/dashboard-stats'] })
      toast({ title: "باقیات مشتری با موفقیت اضافه شد" })
      form.reset()
      setIsDialogOpen(false)
      setEditingItem(null)
    },
    onError: () => {
      toast({ title: "خطا در افزودن باقیات مشتری", variant: "destructive" })
    }
  })

  // Update customer balance mutation
  const updateMutation = useMutation({
    mutationFn: ({ id, data }: { id: string, data: Partial<InsertCustomerBalance> }) => {
      const dollarBal = parseFloat(data.dollarBalance || "0")
      const afghaniBal = parseFloat(data.afghaniBalance || "0") 
      const total = dollarBal + (afghaniBal / 85)

      const finalData = {
        ...data,
        totalBalance: total.toString(),
      }

      return apiRequest('PUT', `/api/customer-balances/${id}`, finalData)
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['/api/customer-balances'] })
      queryClient.invalidateQueries({ queryKey: ['/api/dashboard-stats'] })
      toast({ title: "باقیات مشتری با موفقیت ویرایش شد" })
      form.reset()
      setIsDialogOpen(false)
      setEditingItem(null)
    },
    onError: () => {
      toast({ title: "خطا در ویرایش باقیات مشتری", variant: "destructive" })
    }
  })

  // Delete customer balance mutation
  const deleteMutation = useMutation({
    mutationFn: (id: string) => apiRequest('DELETE', `/api/customer-balances/${id}`),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['/api/customer-balances'] })
      queryClient.invalidateQueries({ queryKey: ['/api/dashboard-stats'] })
      toast({ title: "باقیات مشتری با موفقیت حذف شد" })
    },
    onError: () => {
      toast({ title: "خطا در حذف باقیات مشتری", variant: "destructive" })
    }
  })

  const onSubmit = (data: InsertCustomerBalance) => {
    if (editingItem) {
      updateMutation.mutate({ id: editingItem.id, data })
    } else {
      createMutation.mutate(data)
    }
  }

  const handleEdit = (item: any) => {
    setEditingItem(item)
    form.reset(item)
    setIsDialogOpen(true)
  }

  const handleDelete = (item: CustomerBalance) => {
    if (confirm(`آیا مطمئن هستید که می‌خواهید باقیات "${item.tenantName}" را حذف کنید؟`)) {
      deleteMutation.mutate(item.id)
    }
  }

  const handleExport = () => {
    const exportData = balances.map((item, index) => ({
      "شماره": index + 1,
      "اسم مستاجر": item.tenantName,
      "باقیات دالری ($)": formatCurrency(item.dollarBalance || "0", "USD"),
      "باقیات افغانی (؋)": formatCurrency(item.afghaniBalance || "0", "AFN"), 
      "مجموعه باقیات ($)": formatCurrency(item.totalBalance || "0", "USD"),
      "تفصیلات": item.details || "-",
    }))

    exportToExcel(exportData, "customer-balances", "باقیات مشتریان", true)
  }

  const columns = [
    { key: "tenantName", title: "اسم مستاجر" },
    { 
      key: "dollarBalance", 
      title: "باقیات دالری",
      render: (value: string) => value ? formatCurrency(value, 'USD') : "-"
    },
    { 
      key: "afghaniBalance", 
      title: "باقیات افغانی",
      render: (value: string) => value ? formatCurrency(value, 'AFN') : "-"
    },
    { 
      key: "totalBalance", 
      title: "مجموعه باقیات",
      render: (value: string, row: any) => {
        const amount = parseFloat(value || "0")
        return (
          <div className="flex items-center gap-2">
            <span className={amount > 0 ? 'text-red-600 font-medium' : amount < 0 ? 'text-green-600 font-medium' : ''}>
              {formatCurrency(Math.abs(amount).toString(), 'USD')}
            </span>
            {amount > 0 && <Badge variant="destructive" className="text-xs">بدهکار</Badge>}
            {amount < 0 && <Badge variant="secondary" className="text-xs">اعتبار</Badge>}
          </div>
        )
      }
    },
    { 
      key: "details", 
      title: "تفصیلات",
      render: (value: string) => (
        <div className="max-w-xs truncate" title={value}>
          {value || "-"}
        </div>
      )
    },
    {
      key: "actions",
      title: "عملیات",
      render: (value: any, row: any) => (
        <div className="flex gap-2">
          <Link href={`/customer-account/${encodeURIComponent(row.tenantName)}`}>
            <Button variant="outline" size="sm" data-testid={`button-view-account-${row.tenantName}`}>
              <Eye className="h-4 w-4 mr-2" />
              صورت حساب مشتری
            </Button>
          </Link>
        </div>
      )
    },
  ]

  // Filter data based on search term
  const filteredBalances = balances.filter(balance => 
    balance.tenantName?.toLowerCase().includes(searchTerm.toLowerCase())
  )

  // Calculate totals
  const totals = balances.reduce((acc, balance) => {
    acc.totalDollarBalance += Number(balance.dollarBalance || 0)
    acc.totalAfghaniBalance += Number(balance.afghaniBalance || 0)
    acc.totalBalance += Number(balance.totalBalance || 0)
    return acc
  }, {
    totalDollarBalance: 0,
    totalAfghaniBalance: 0,
    totalBalance: 0
  })

  return (
    <div className="p-6 space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold">باقیات پولی مشتریان</h1>
          <p className="text-muted-foreground">
            مدیریت باقیات مالی مستاجرین مرکز تجارتی
          </p>
        </div>

        <div className="flex items-center gap-2">
          <Input 
            type="text"
            placeholder="جستجوی مشتری..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="max-w-xs"
          />
          <Button 
            onClick={() => generateBalancesMutation.mutate()}
            disabled={generateBalancesMutation.isPending}
            className="flex items-center gap-2"
          >
            {generateBalancesMutation.isPending ? (
              <RefreshCw className="h-4 w-4 animate-spin" />
            ) : (
              <Calculator className="h-4 w-4" />
            )}
            محاسبه باقیات و رسیدات
          </Button>
          <Button
            onClick={() => window.print()}
            className="bg-gray-600 hover:bg-gray-700"
            data-testid="button-print-balances"
          >
            <Printer className="h-4 w-4 ml-2" />
            چاپ گزارش
          </Button>
        </div>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-6">
            <div className="text-2xl font-bold text-red-600">
              {calculatedBalances.filter(c => c.balance > 0).length}
            </div>
            <p className="text-xs text-muted-foreground">مشتریان بدهکار</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-6">
            <div className="text-2xl font-bold text-green-600">
              {calculatedBalances.filter(c => c.balance < 0).length}
            </div>
            <p className="text-xs text-muted-foreground">مشتریان دارای اعتبار</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-6">
            <div className="text-2xl font-bold">
              {formatCurrency(
                calculatedBalances.reduce((sum, c) => sum + Math.max(0, c.balance), 0).toString(), 
                "USD"
              )}
            </div>
            <p className="text-xs text-muted-foreground">کل بدهی</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-6">
            <div className="text-2xl font-bold">
              {calculatedBalances.reduce((sum, c) => sum + c.receiptsCount, 0)}
            </div>
            <p className="text-xs text-muted-foreground">کل رسیدات</p>
          </CardContent>
        </Card>
      </div>

      {/* Totals Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-card text-card-foreground p-4 rounded-lg border">
          <h3 className="text-sm font-medium text-muted-foreground">مجموع باقیات دالری</h3>
          <p className="text-2xl font-bold text-blue-600">{formatCurrency(totals.totalDollarBalance.toString(), 'USD')}</p>
        </div>
        <div className="bg-card text-card-foreground p-4 rounded-lg border">
          <h3 className="text-sm font-medium text-muted-foreground">مجموع باقیات افغانی</h3>
          <p className="text-2xl font-bold text-green-600">{formatCurrency(totals.totalAfghaniBalance.toString(), 'AFN')}</p>
        </div>
        <div className="bg-card text-card-foreground p-4 rounded-lg border">
          <h3 className="text-sm font-medium text-muted-foreground">مجموع کل باقیات</h3>
          <p className="text-2xl font-bold text-red-600">{formatCurrency(totals.totalBalance.toString(), 'USD')}</p>
        </div>
      </div>

      {/* Calculated Balances Preview */}
      {calculatedBalances.length > 0 && (
        <Card>
          <CardHeader>
            <CardTitle>محاسبات پیش‌نمایش</CardTitle>
            <CardDescription>محاسبات بر اساس داده‌های موجود در سیستم</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-3 max-h-60 overflow-y-auto">
              {calculatedBalances.map((customer: any, index) => (
                <div key={index} className="flex justify-between items-center p-3 border rounded-lg bg-muted/30">
                  <div className="flex-1">
                    <div className="font-medium">{customer.tenantName}</div>
                    <div className="text-sm text-muted-foreground">
                      بدهی: {formatCurrency(customer.totalOwed.toString(), "USD")} | 
                      پرداخت: {formatCurrency(customer.totalPaid.toString(), "USD")}
                    </div>
                  </div>
                  <div className="text-right">
                    <div className={`font-medium ${customer.balance > 0 ? 'text-red-600' : customer.balance < 0 ? 'text-green-600' : ''}`}>
                      {formatCurrency(Math.abs(customer.balance).toString(), "USD")}
                    </div>
                    <div className="text-xs text-muted-foreground">
                      {customer.receiptsCount} رسید
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}

      <DataTable
        title={`فهرست باقیات مشتریان (${filteredCustomers.length})`}
        data={filteredCustomers}
        columns={columns}
        loading={isLoading}
        onAdd={() => {
          setEditingItem(null)
          form.reset()
          setIsDialogOpen(true)
        }}
        onEdit={handleEdit}
        onDelete={handleDelete}
        onExport={handleExport}
      />

      {/* Customer Receipts Section */}
      <Card>
        <CardHeader>
          <CardTitle>تاریخچه رسیدات مشتریان</CardTitle>
          <CardDescription>رسیدات پرداختی هر مشتری به تفکیک</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-6">
            {balances.map((balance: any) => {
                // Find all receipts for this customer, including those without customerBalanceId
                const customerReceipts = receipts.filter((receipt: any) => 
                  receipt.tenantName?.toLowerCase() === balance.tenantName?.toLowerCase()
                )

                // Find related shop rentals for this customer
                const customerRentals = shopRentals.filter((rental: any) => 
                  rental.tenantName?.toLowerCase() === balance.tenantName?.toLowerCase()
                )

                const totalPaid = customerReceipts.reduce((sum: number, receipt: any) => {
                  const amount = parseFloat(receipt.amountPaid || "0")
                  // Only sum USD payments to avoid mixing currencies
                  return sum + (receipt.currency === "USD" ? amount : 0)
                }, 0)

                // Calculate advance payments from rentals
                const totalAdvancePayments = customerRentals.reduce((sum: number, rental: any) => {
                  return sum + parseFloat(rental.advancePayment || "0")
                }, 0)

                const remainingBalance = parseFloat(balance.totalBalance || "0")

                return (
                  <div key={balance.id} className="border rounded-lg p-4">
                    <div className="flex justify-between items-center mb-3">
                      <div>
                        <h3 className="font-semibold text-lg">{balance.tenantName}</h3>
                        <div className="text-sm text-muted-foreground space-y-1">
                          <div>
                            باقیات: <span className={remainingBalance > 0 ? 'text-red-600 font-medium' : remainingBalance < 0 ? 'text-green-600 font-medium' : ''}>{formatCurrency(Math.abs(remainingBalance).toString(), "USD")}</span>
                          </div>
                          <div>
                            مجموع پرداختی: <span className="text-green-600 font-medium">{formatCurrency(totalPaid.toString(), "USD")}</span>
                          </div>
                          {totalAdvancePayments > 0 && (
                            <div>
                              پیش پرداخت: <span className="text-blue-600 font-medium">{formatCurrency(totalAdvancePayments.toString(), "USD")}</span>
                            </div>
                          )}
                        </div>
                      </div>
                      <div className="text-sm text-muted-foreground">
                        {customerReceipts.length} رسید
                      </div>
                    </div>

                    {customerReceipts.length > 0 ? (
                      <div className="space-y-2 max-h-40 overflow-y-auto">
                        {customerReceipts.map((receipt: any) => {
                          const isAdvancePayment = receipt.description?.includes("پیش پرداخت") || 
                                                 receipt.description?.includes("advance") ||
                                                 receipt.paymentType === "rent" && receipt.description?.includes("پیش")

                          return (
                            <div key={receipt.id} className={`flex justify-between items-center p-2 rounded ${
                              isAdvancePayment ? 'bg-blue-50 border border-blue-200' : 'bg-muted/50'
                            }`}>
                              <div className="flex-1">
                                <div className="font-medium text-sm flex items-center gap-2">
                                  {receipt.receiptNumber}
                                  {isAdvancePayment && <span className="text-xs bg-blue-500 text-white px-2 py-1 rounded">پیش پرداخت</span>}
                                </div>
                                <div className="text-xs text-muted-foreground">
                                  {receipt.paymentType === "rent" ? "کرایه" : 
                                   receipt.paymentType === "electricity" ? "برق" :
                                   receipt.paymentType === "cleaning" ? "صفایی" : receipt.paymentType} - {receipt.date}
                                </div>
                                {receipt.description && (
                                  <div className="text-xs text-muted-foreground truncate max-w-xs">
                                    {receipt.description}
                                  </div>
                                )}
                              </div>
                              <div className="text-right">
                                <div className="font-medium text-sm">
                                  {formatCurrency(receipt.amountPaid, receipt.currency)}
                                </div>
                                <div className="text-xs text-muted-foreground">
                                  {receipt.shopNumber ? `دکان ${receipt.shopNumber}` : "عمومی"}
                                </div>
                              </div>
                            </div>
                          )
                        })}
                      </div>
                    ) : (
                      <div className="text-center text-muted-foreground py-2 text-sm">
                        هنوز رسیدی ثبت نشده است
                      </div>
                    )}
                  </div>
                )
              })}

            {balances.length === 0 && (
              <div className="text-center text-muted-foreground py-4">
                مشتری ثبت نشده است
              </div>
            )}
          </div>
        </CardContent>
      </Card>

      <FormDialog
        title={editingItem ? "ویرایش باقیات" : "افزودن باقیات جدید"}
        trigger={<div />}
        open={isDialogOpen}
        onOpenChange={setIsDialogOpen}
      >
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
            <FormField
              control={form.control}
              name="tenantName"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>اسم مستاجر *</FormLabel>
                  <FormControl>
                    <Input 
                      {...field} 
                      placeholder="نام کامل مستاجر"
                      data-testid="input-tenant-name"
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <FormField
                control={form.control}
                name="dollarBalance"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>باقیات دالری</FormLabel>
                    <FormControl>
                      <Input 
                        {...field} 
                        type="number"
                        step="0.01"
                        placeholder="0.00"
                        data-testid="input-dollar-balance"
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="afghaniBalance"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>باقیات افغانی</FormLabel>
                    <FormControl>
                      <Input 
                        {...field} 
                        type="number"
                        step="0.01"
                        placeholder="0.00"
                        data-testid="input-afghani-balance"
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>

            <FormField
              control={form.control}
              name="details"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>تفصیلات</FormLabel>
                  <FormControl>
                    <Textarea 
                      {...field} 
                      placeholder="جزئیات اضافی..."
                      data-testid="input-details"
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <div className="flex gap-2 justify-end">
              <Button 
                type="button" 
                variant="outline" 
                onClick={() => setIsDialogOpen(false)}
                data-testid="button-cancel"
              >
                لغو
              </Button>
              <Button 
                type="submit"
                disabled={createMutation.isPending || updateMutation.isPending}
                data-testid="button-submit"
              >
                {(createMutation.isPending || updateMutation.isPending) 
                  ? "در حال پردازش..." 
                  : editingItem ? "ویرایش" : "افزودن"
                }
              </Button>
            </div>
          </form>
        </Form>
      </FormDialog>
    </div>
  )
}