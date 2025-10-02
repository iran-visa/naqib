import { useState } from "react"
import { useForm, useWatch } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { DataTable } from "@/components/DataTable"
import { FormDialog } from "@/components/FormDialog"
import { insertShopRentalRevenueSchema, type InsertShopRentalRevenue, type ShopRentalRevenue } from "@shared/schema"
import { formatCurrency, exportToExcel } from "@/lib/exportUtils"
import { Search } from "lucide-react"
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle, AlertDialogTrigger } from "@/components/ui/alert-dialog"

export default function ShopRental() {
  const queryClient = useQueryClient()
  const [searchTerm, setSearchTerm] = useState("")

  // Fetch shop rental revenues from backend
  const { data: rentals = [], isLoading, error } = useQuery({
    queryKey: ['shop-rental-revenues'],
    queryFn: async (): Promise<ShopRentalRevenue[]> => {
      const response = await fetch('/api/shop-rental-revenues')
      if (!response.ok) {
        throw new Error('Network response was not ok')
      }
      return response.json()
    }
  })

  // Filter data based on search term
  const filteredRentals = rentals.filter(rental => 
    rental.tenantName?.toLowerCase().includes(searchTerm.toLowerCase()) ||
    rental.shopNumber?.toLowerCase().includes(searchTerm.toLowerCase()) ||
    rental.phone?.toLowerCase().includes(searchTerm.toLowerCase()) ||
    rental.nationalId?.toLowerCase().includes(searchTerm.toLowerCase())
  )

  // Calculate totals
  const totals = rentals.reduce((acc, rental) => {
    acc.totalMonthlyRentUSD += Number(rental.monthlyRentDollar || 0)
    acc.totalMonthlyRentAFN += Number(rental.monthlyRentAfghani || 0)
    acc.totalContractAmount += Number(rental.totalContractAmount || 0)
    acc.totalAdvancePayment += Number(rental.advancePayment || 0)
    acc.totalPayableUSD += Number(rental.payableDollar || 0)
    acc.totalPayableAFN += Number(rental.payableAfghani || 0)
    return acc
  }, {
    totalMonthlyRentUSD: 0,
    totalMonthlyRentAFN: 0,
    totalContractAmount: 0,
    totalAdvancePayment: 0,
    totalPayableUSD: 0,
    totalPayableAFN: 0
  })

  // Create shop rental revenue mutation
  const createRentalMutation = useMutation({
    mutationFn: async (data: InsertShopRentalRevenue): Promise<ShopRentalRevenue> => {
      const response = await fetch('/api/shop-rental-revenues', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(data),
      })
      if (!response.ok) {
        throw new Error('Network response was not ok')
      }

      const result = await response.json()

      // Create customer balance with remaining amount (after advance payment)
      const remainingBalance = parseFloat(result.remaining || "0")
      const currency = result.currency || "USD"
      const currencySymbol = currency === "USD" ? "$" : "؋"

      if (remainingBalance > 0) {
        const balanceData = currency === "USD" 
          ? {
              tenantName: result.tenantName,
              dollarBalance: result.remaining,
              afghaniBalance: "0",
              totalBalance: result.remaining,
              details: `باقی کرایه دکان ${result.shopNumber} - قرار داد ${result.contractMonths} ماهه (مجموع: ${currencySymbol}${result.totalContractAmount} - پیش پرداخت: ${currencySymbol}${result.advancePayment || 0}) [rental:${result.id}]`,
            }
          : {
              tenantName: result.tenantName,
              dollarBalance: "0",
              afghaniBalance: result.remaining,
              totalBalance: result.remaining,
              details: `باقی کرایه دکان ${result.shopNumber} - قرار داد ${result.contractMonths} ماهه (مجموع: ${currencySymbol}${result.totalContractAmount} - پیش پرداخت: ${currencySymbol}${result.advancePayment || 0}) [rental:${result.id}]`,
            }

        await fetch('/api/customer-balances', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify(balanceData),
        })
      }

      // If there's an advance payment, create a receipt
      if (result.advancePayment && parseFloat(result.advancePayment) > 0) {
        // Find the customer balance that was just created
        const customerBalanceResponse = await fetch('/api/customer-balances')
        const customerBalances = await customerBalanceResponse.json()

        const relatedBalance = customerBalances.find((balance: any) => 
          balance.tenantName?.toLowerCase() === result.tenantName?.toLowerCase() &&
          balance.details?.includes(`دکان ${result.shopNumber}`)
        )

        const currency = result.currency || "USD"
        const currencySymbol = currency === "USD" ? "$" : "؋"

        const receiptData = {
          receiptNumber: `ADV-${result.shopNumber}-${Date.now().toString().slice(-6)}`,
          date: result.startDate || new Date().toLocaleDateString('fa-IR'),
          tenantName: result.tenantName,
          shopNumber: result.shopNumber,
          paymentType: "rent",
          amountPaid: result.advancePayment,
          currency: currency,
          description: `پیش پرداخت کرایه دکان ${result.shopNumber} - ${result.startDate || 'ماه جاری'} (${currencySymbol}${result.advancePayment})`,
          customerBalanceId: relatedBalance?.id || null
        }

        const receiptResponse = await fetch('/api/receipts', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify(receiptData),
        })

        if (!receiptResponse.ok) {
          console.error('Failed to create receipt for advance payment')
        }
      }

      return result
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['shop-rental-revenues'] })
      queryClient.invalidateQueries({ queryKey: ['/api/shop-rental-revenues'] })
      queryClient.invalidateQueries({ queryKey: ['/api/customer-balances'] })
      queryClient.invalidateQueries({ queryKey: ['/api/receipts'] })
      queryClient.invalidateQueries({ queryKey: ['/api/dashboard-stats'] })
    },
  })

  // Update shop rental revenue mutation
  const updateRentalMutation = useMutation({
    mutationFn: async ({ id, data }: { id: string; data: Partial<InsertShopRentalRevenue> }): Promise<ShopRentalRevenue> => {
      const response = await fetch(`/api/shop-rental-revenues/${id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(data),
      })
      if (!response.ok) {
        throw new Error('Network response was not ok')
      }

      const result = await response.json()

      // Update or create customer balance with remaining amount (after advance payment)
      const remainingBalance = parseFloat(result.remaining || "0")

      // First try to find existing customer balance for this tenant related to this rental
      try {
        const existingBalancesResponse = await fetch('/api/customer-balances')
        const existingBalances = await existingBalancesResponse.json()

        // Look for existing balance entry for this tenant related to this rental ID
        const existingBalance = existingBalances.find((balance: any) => 
          balance.tenantName?.toLowerCase() === result.tenantName?.toLowerCase() &&
          (balance.details?.includes(`دکان ${result.shopNumber}`) || 
           balance.details?.includes(`[rental:${id}]`))
        )

        if (remainingBalance > 0) {
          const currency = result.currency || "USD"
          const currencySymbol = currency === "USD" ? "$" : "؋"
          const updatedDetails = `باقی کرایه دکان ${result.shopNumber} - قرار داد ${result.contractMonths} ماهه (مجموع: ${currencySymbol}${result.totalContractAmount} - پیش پرداخت: ${currencySymbol}${result.advancePayment || 0}) [rental:${id}]`

          const balanceData = currency === "USD" 
            ? {
                dollarBalance: result.remaining,
                afghaniBalance: "0",
                totalBalance: result.remaining,
                details: updatedDetails,
              }
            : {
                dollarBalance: "0",
                afghaniBalance: result.remaining,
                totalBalance: result.remaining,
                details: updatedDetails,
              }

          if (existingBalance) {
            // Update existing balance
            await fetch(`/api/customer-balances/${existingBalance.id}`, {
              method: 'PUT',
              headers: {
                'Content-Type': 'application/json',
              },
              body: JSON.stringify(balanceData),
            })
          } else {
            // Create new balance entry
            await fetch('/api/customer-balances', {
              method: 'POST',
              headers: {
                'Content-Type': 'application/json',
              },
              body: JSON.stringify({
                tenantName: result.tenantName,
                ...balanceData,
              }),
            })
          }
        } else if (existingBalance) {
          // If remaining balance is 0 or negative, delete the existing balance entry
          await fetch(`/api/customer-balances/${existingBalance.id}`, {
            method: 'DELETE',
          })
        }
      } catch (error) {
        console.error('Error updating customer balance:', error)
      }

      return result
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['shop-rental-revenues'] })
      queryClient.invalidateQueries({ queryKey: ['/api/shop-rental-revenues'] })
      queryClient.invalidateQueries({ queryKey: ['/api/customer-balances'] })
      queryClient.invalidateQueries({ queryKey: ['/api/dashboard-stats'] })
    },
  })

  // Delete shop rental revenue mutation
  const deleteRentalMutation = useMutation({
    mutationFn: async (id: string): Promise<void> => {
      const response = await fetch(`/api/shop-rental-revenues/${id}`, {
        method: 'DELETE',
      })
      if (!response.ok) {
        throw new Error('Network response was not ok')
      }
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['shop-rental-revenues'] })
      queryClient.invalidateQueries({ queryKey: ['/api/dashboard-stats'] })
    },
  })

  const [isDialogOpen, setIsDialogOpen] = useState(false)
  const [editingItem, setEditingItem] = useState<ShopRentalRevenue | null>(null)

  const form = useForm<InsertShopRentalRevenue>({
    resolver: zodResolver(insertShopRentalRevenueSchema),
    defaultValues: {
      date: "",
      tenantName: "",
      fatherName: "", // Added fatherName
      shopNumber: "",
      phone: "",
      nationalId: "",
      currency: "USD",
      monthlyRentDollar: "",
      monthlyRentAfghani: "",
      totalContractAmount: "",
      advancePayment: "",
      advancePaymentCurrency: "USD", // Added for advance payment currency
      contractMonths: "1",
      payableDollar: "",
      payableAfghani: "",
      contractDue: "",
      details: "",
      monthlyPaymentDueDollar: "",
      monthlyPaymentDueAfghani: "",
      startDate: "",
      endDate: "",
      remaining: "",
    },
  })

  // Watch the currency field to conditionally show appropriate fields
  const selectedCurrency = useWatch({
    control: form.control,
    name: "currency",
    defaultValue: "USD"
  })

  const onSubmit = (data: InsertShopRentalRevenue) => {
    // Calculate total contract amount and remaining balance based on selected currency
    const currency = data.currency || "USD"
    const monthlyRent = currency === "USD" 
      ? parseFloat(data.monthlyRentDollar || "0")
      : parseFloat(data.monthlyRentAfghani || "0")
    const contractMonths = parseInt(data.contractMonths || "0")
    const advancePayment = parseFloat(data.advancePayment || "0")

    const totalContract = monthlyRent * contractMonths
    const remaining = Math.max(0, totalContract - advancePayment) // Don't allow negative remaining

    const finalData = {
      ...data,
      totalContractAmount: totalContract.toFixed(0),
      remaining: remaining.toFixed(0),
    }

    if (editingItem) {
      updateRentalMutation.mutate(
        { id: editingItem.id, data: finalData },
        {
          onSuccess: () => {
            setEditingItem(null)
            form.reset()
            setIsDialogOpen(false)
          }
        }
      )
    } else {
      createRentalMutation.mutate(finalData, {
        onSuccess: () => {
          form.reset()
          setIsDialogOpen(false)
        }
      })
    }
  }

  const handleEdit = (item: ShopRentalRevenue) => {
    setEditingItem(item)
    // Convert fields properly for form compatibility
    const formItem = {
      date: item.date || "",
      tenantName: item.tenantName || "",
      fatherName: item.fatherName || "", // Added fatherName
      shopNumber: item.shopNumber || "",
      phone: item.phone || "",
      nationalId: item.nationalId || "",
      currency: (item.currency as "USD" | "AFN") || "USD",
      advancePaymentCurrency: (item.advancePaymentCurrency as "USD" | "AFN") || "USD", // Added for advance payment currency
      contractMonths: item.contractMonths?.toString() || "1",
      monthlyRentDollar: item.monthlyRentDollar?.toString() || "",
      monthlyRentAfghani: item.monthlyRentAfghani?.toString() || "",
      totalContractAmount: item.totalContractAmount?.toString() || "",
      advancePayment: item.advancePayment?.toString() || "",
      payableDollar: item.payableDollar?.toString() || "",
      payableAfghani: item.payableAfghani?.toString() || "",
      contractDue: item.contractDue || "",
      details: item.details || "",
      monthlyPaymentDueDollar: item.monthlyPaymentDueDollar || "",
      monthlyPaymentDueAfghani: item.monthlyPaymentDueAfghani || "",
      startDate: item.startDate || "",
      endDate: item.endDate || "",
      remaining: item.remaining?.toString() || "",
    }
    form.reset(formItem)
    setIsDialogOpen(true)
  }

  const handleDelete = (item: ShopRentalRevenue) => {
    deleteRentalMutation.mutate(item.id)
  }

  const handleExport = () => {
    const exportData = filteredRentals.map((item, index) => ({
      "شماره": index + 1,
      "تاریخ": item.date,
      "اسم مستاجر": item.tenantName,
      "ولد/نام پدر": item.fatherName || "-", // Added fatherName
      "نمبر دکان": item.shopNumber,
      "شماره موبایل": item.phone || "-",
      "نمبر تذکره": item.nationalId || "-",
      "کرایه ماهوار دالری": item.monthlyRentDollar || "-",
      "کرایه ماهوار افغانی": item.monthlyRentAfghani || "-",
      "مدت قرار داد": `${item.contractMonths || 0} ماه`,
      "مجموع قرار داد": item.totalContractAmount || "-",
      "پیش پرداخت": item.advancePayment || "-",
      "الباقی": item.remaining || "-",
      "تاریخ شروع": item.startDate,
      "تاریخ پایان": item.endDate,
    }))

    exportToExcel(exportData, "shop-rental", "کرایه دکاکین")
  }

  const columns = [
    { key: "tenantName", title: "اسم مستاجر" },
    { key: "fatherName", title: "ولد/نام پدر" }, // Added fatherName column
    { key: "shopNumber", title: "نمبر دکان" },
    { key: "phone", title: "شماره موبایل" },
    { 
      key: "monthlyRentDollar", 
      title: "کرایه ماهوار",
      render: (value: string, row: ShopRentalRevenue) => {
        const currency = (row.currency as "USD" | "AFN") || "USD"
        const amount = currency === "USD" ? row.monthlyRentDollar : row.monthlyRentAfghani
        return amount ? formatCurrency(amount, currency) : "-"
      }
    },
    { 
      key: "contractMonths", 
      title: "مدت قرار داد",
      render: (value: string) => value ? `${value} ماه` : "-"
    },
    { 
      key: "remaining", 
      title: "الباقی",
      render: (value: string, row: ShopRentalRevenue) => {
        const currency = (row.currency as "USD" | "AFN") || "USD"
        return value ? formatCurrency(value, currency) : "-"
      }
    },
    { key: "startDate", title: "تاریخ شروع" },
    { key: "endDate", title: "تاریخ پایان" },
  ]

  return (
    <div className="p-6 space-y-6">
      <div>
        <h1 className="text-3xl font-bold">عواید کرایه دکاکین</h1>
        <p className="text-muted-foreground">
          مدیریت کرایه دکاکین مرکز تجارتی
        </p>
      </div>

      {/* Search Box */}
      <div className="flex items-center gap-2 w-full max-w-md">
        <Search className="h-4 w-4 text-muted-foreground" />
        <Input
          placeholder="جستجو بر اساس نام، ولد، نمبر دکان، موبایل یا تذکره..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="flex-1"
        />
      </div>

      <DataTable
        title={`فهرست کرایه دکاکین (${filteredRentals.length})`}
        data={filteredRentals}
        columns={columns}
        onAdd={() => {
          setEditingItem(null)
          form.reset()
          setIsDialogOpen(true)
        }}
        onEdit={handleEdit}
        onDelete={handleDelete}
        onExport={handleExport}
      />

      {/* Totals Display */}
      <div className="bg-secondary rounded-lg p-4 flex justify-between items-center text-sm">
        <div>
          <p className="text-muted-foreground">مجموع کرایه ماهوار (دالر): {formatCurrency(totals.totalMonthlyRentUSD.toString(), "USD")}</p>
          <p className="text-muted-foreground">مجموع کرایه ماهوار (افغانی): {formatCurrency(totals.totalMonthlyRentAFN.toString(), "AFN")}</p>
        </div>
        <div>
          <p className="text-muted-foreground">مجموع قرار داد: {formatCurrency(totals.totalContractAmount.toString(), "USD")}</p>
          <p className="text-muted-foreground">مجموع پیش پرداخت: {formatCurrency(totals.totalAdvancePayment.toString(), "USD")}</p>
        </div>
        <div>
          <p className="text-muted-foreground">مجموع قابل پرداخت (دالر): {formatCurrency(totals.totalPayableUSD.toString(), "USD")}</p>
          <p className="text-muted-foreground">مجموع قابل پرداخت (افغانی): {formatCurrency(totals.totalPayableAFN.toString(), "AFN")}</p>
        </div>
      </div>

      <FormDialog
        title={editingItem ? "ویرایش کرایه دکان" : "افزودن کرایه دکان جدید"}
        trigger={<div />}
        open={isDialogOpen}
        onOpenChange={setIsDialogOpen}
      >
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <FormField
                control={form.control}
                name="date"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>تاریخ</FormLabel>
                    <FormControl>
                      <Input 
                        {...field} 
                        placeholder="1404/06/25"
                        value={field.value || ""}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="tenantName"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>نام مستاجر *</FormLabel>
                    <FormControl>
                      <Input {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="fatherName"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>ولد / نام پدر</FormLabel>
                    <FormControl>
                      <Input {...field} placeholder="نام پدر" />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="shopNumber"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>نمبر دکان *</FormLabel>
                    <FormControl>
                      <Input 
                        {...field} 
                        placeholder="21"
                        value={field.value || ""}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="phone"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>شماره موبایل</FormLabel>
                    <FormControl>
                      <Input 
                        {...field} 
                        placeholder="0700123456"
                        value={field.value || ""}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="nationalId"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>نمبر تذکره</FormLabel>
                    <FormControl>
                      <Input 
                        {...field} 
                        placeholder="1234567890123"
                        value={field.value || ""}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="currency"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>نوع ارز *</FormLabel>
                    <Select onValueChange={field.onChange} defaultValue={field.value} value={field.value}>
                      <FormControl>
                        <SelectTrigger data-testid="select-currency">
                          <SelectValue placeholder="انتخاب نوع ارز" />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        <SelectItem value="USD" data-testid="option-currency-usd">دالری (USD)</SelectItem>
                        <SelectItem value="AFN" data-testid="option-currency-afn">افغانی (AFN)</SelectItem>
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )}
              />

              {/* Conditional monthly rent field based on currency */}
              {selectedCurrency === "USD" && (
                <FormField
                  control={form.control}
                  name="monthlyRentDollar"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>کرایه ماهوار دالری</FormLabel>
                      <FormControl>
                        <Input 
                          {...field} 
                          type="number"
                          placeholder="300"
                          min="0"
                          step="0.01"
                          value={field.value || ""}
                          data-testid="input-monthly-rent-dollar"
                          onChange={(e) => {
                            const value = e.target.value
                            field.onChange(value)
                            // Auto-calculate remaining when monthly rent changes
                            const contractMonths = parseInt(form.getValues("contractMonths") || "0")
                            const advancePayment = parseFloat(form.getValues("advancePayment") || "0")
                            if (value && contractMonths > 0) {
                              const totalContract = parseFloat(value) * contractMonths
                              const remaining = Math.max(0, totalContract - advancePayment)
                              form.setValue("totalContractAmount", totalContract.toFixed(0))
                              form.setValue("remaining", remaining.toFixed(0))
                            }
                          }}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              )}

              {selectedCurrency === "AFN" && (
                <FormField
                  control={form.control}
                  name="monthlyRentAfghani"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>کرایه ماهوار افغانی</FormLabel>
                      <FormControl>
                        <Input 
                          {...field} 
                          type="number"
                          placeholder="25000"
                          min="0"
                          step="0.01"
                          value={field.value || ""}
                          data-testid="input-monthly-rent-afghani"
                          onChange={(e) => {
                            const value = e.target.value
                            field.onChange(value)
                            // Auto-calculate remaining when monthly rent changes
                            const contractMonths = parseInt(form.getValues("contractMonths") || "0")
                            const advancePayment = parseFloat(form.getValues("advancePayment") || "0")
                            if (value && contractMonths > 0) {
                              const totalContract = parseFloat(value) * contractMonths
                              const remaining = Math.max(0, totalContract - advancePayment)
                              form.setValue("totalContractAmount", totalContract.toFixed(0))
                              form.setValue("remaining", remaining.toFixed(0))
                            }
                          }}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              )}

              <FormField
                control={form.control}
                name="contractMonths"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>مدت قرارداد (ماه)</FormLabel>
                    <FormControl>
                      <Input 
                        {...field} 
                        type="number"
                        placeholder="12"
                        min="1"
                        max="120"
                        step="1"
                        value={field.value || ""}
                        onChange={(e) => {
                          const value = e.target.value
                          field.onChange(value)
                          // Auto-calculate remaining when contract months changes
                          const currency = form.getValues("currency") || "USD"
                          const monthlyRent = parseFloat(currency === "USD" ? 
                            (form.getValues("monthlyRentDollar") || "0") : 
                            (form.getValues("monthlyRentAfghani") || "0"))
                          const advancePayment = parseFloat(form.getValues("advancePayment") || "0")
                          if (value && parseInt(value) > 0 && monthlyRent > 0) {
                            const totalContract = monthlyRent * parseInt(value)
                            const remaining = Math.max(0, totalContract - advancePayment)
                            form.setValue("totalContractAmount", totalContract.toFixed(0))
                            form.setValue("remaining", remaining.toFixed(0))
                          }
                        }}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <div className="grid grid-cols-2 gap-4 col-span-2">
                <FormField
                  control={form.control}
                  name="advancePayment"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>پیش پرداخت</FormLabel>
                      <FormControl>
                        <Input 
                          {...field} 
                          type="number"
                          placeholder="1200"
                          min="0"
                          step="0.01"
                          value={field.value || ""}
                          onChange={(e) => {
                            const value = e.target.value
                            field.onChange(value)
                            // Auto-calculate remaining when advance payment changes
                            const currency = form.getValues("currency") || "USD"
                            const monthlyRent = parseFloat(currency === "USD" ? 
                              (form.getValues("monthlyRentDollar") || "0") : 
                              (form.getValues("monthlyRentAfghani") || "0"))
                            const contractMonths = parseInt(form.getValues("contractMonths") || "0")
                            if (monthlyRent > 0 && contractMonths > 0) {
                              const totalContract = monthlyRent * contractMonths
                              const remaining = Math.max(0, totalContract - parseFloat(value || "0"))
                              form.setValue("totalContractAmount", totalContract.toFixed(0))
                              form.setValue("remaining", remaining.toFixed(0))
                            }
                          }}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="advancePaymentCurrency"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>ارز پیش پرداخت</FormLabel>
                      <Select onValueChange={field.onChange} defaultValue={field.value || "USD"}>
                        <FormControl>
                          <SelectTrigger>
                            <SelectValue placeholder="انتخاب ارز" />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          <SelectItem value="USD">دالر (USD)</SelectItem>
                          <SelectItem value="AFN">افغانی (AFN)</SelectItem>
                        </SelectContent>
                      </Select>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>

              <FormField
                control={form.control}
                name="startDate"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>تاریخ شروع</FormLabel>
                    <FormControl>
                      <Input 
                        {...field} 
                        placeholder="1404/06/25"
                        value={field.value || ""}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="endDate"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>تاریخ پایان</FormLabel>
                    <FormControl>
                      <Input 
                        {...field} 
                        placeholder="1405/06/25"
                        value={field.value || ""}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="totalContractAmount"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>مجموع قرار داد {selectedCurrency === "USD" ? "($)" : "(؋)"}</FormLabel>
                    <FormControl>
                      <Input 
                        {...field} 
                        type="number"
                        placeholder="0"
                        value={field.value || ""}
                        readOnly
                        className="bg-muted"
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="remaining"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>الباقی {selectedCurrency === "USD" ? "($)" : "(؋)"}</FormLabel>
                    <FormControl>
                      <Input 
                        {...field} 
                        type="number"
                        placeholder="0"
                        value={field.value || ""}
                        readOnly
                        className="bg-muted"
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
                      value={field.value || ""}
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
                data-testid="button-cancel-shop-rental"
              >
                لغو
              </Button>
              <Button 
                type="submit" 
                disabled={createRentalMutation.isPending || updateRentalMutation.isPending}
                data-testid="button-submit-shop-rental"
              >
                {(createRentalMutation.isPending || updateRentalMutation.isPending) ? 'در حال پردازش...' : (editingItem ? "ویرایش" : "افزودن")}
              </Button>
            </div>
          </form>
        </Form>
      </FormDialog>
    </div>
  )
}