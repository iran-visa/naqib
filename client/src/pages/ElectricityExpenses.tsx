
import { useState, useEffect } from "react"
import { useForm, useWatch } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form"
import { DataTable } from "@/components/DataTable"
import { FormDialog } from "@/components/FormDialog"
import { ArchiveTransferDialog } from "@/components/ArchiveTransferDialog"
import { insertElectricityExpenseSchema, type InsertElectricityExpense, type ElectricityExpense } from "@shared/schema"
import { formatCurrency, exportToExcel } from "@/lib/exportUtils"
import { printTable } from "@/lib/printUtils"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { Archive, History, Plus, FileSpreadsheet, Printer } from "lucide-react"
import { useToast } from "@/hooks/use-toast"
import { PageHeader } from "@/components/PageHeader"

export default function ElectricityExpenses() {
  const queryClient = useQueryClient()
  const { toast } = useToast()

  // Fetch electricity expenses from backend
  const { data: expenses = [], isLoading, error } = useQuery({
    queryKey: ['electricity-expenses'],
    queryFn: async (): Promise<ElectricityExpense[]> => {
      const response = await fetch('/api/electricity-expenses')
      if (!response.ok) {
        throw new Error('Network response was not ok')
      }
      return response.json()
    }
  })

  // Create electricity expense mutation
  const createExpenseMutation = useMutation({
    mutationFn: async (data: InsertElectricityExpense): Promise<ElectricityExpense> => {
      const response = await fetch('/api/electricity-expenses', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(data),
      })
      if (!response.ok) {
        throw new Error('Network response was not ok')
      }
      return response.json()
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['electricity-expenses'] })
      queryClient.invalidateQueries({ queryKey: ['/api/dashboard-stats'] })
      toast({ title: "صرفیه برق با موفقیت اضافه شد" })
    },
    onError: () => {
      toast({ title: "خطا در اضافه کردن صرفیه برق", variant: "destructive" })
    }
  })

  // Update electricity expense mutation
  const updateExpenseMutation = useMutation({
    mutationFn: async ({ id, data }: { id: string; data: Partial<InsertElectricityExpense> }): Promise<ElectricityExpense> => {
      const response = await fetch(`/api/electricity-expenses/${id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(data),
      })
      if (!response.ok) {
        throw new Error('Network response was not ok')
      }
      return response.json()
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['electricity-expenses'] })
      queryClient.invalidateQueries({ queryKey: ['/api/dashboard-stats'] })
      toast({ title: "صرفیه برق با موفقیت ویرایش شد" })
    },
    onError: () => {
      toast({ title: "خطا در ویرایش صرفیه برق", variant: "destructive" })
    }
  })

  // Delete electricity expense mutation
  const deleteExpenseMutation = useMutation({
    mutationFn: async (id: string): Promise<void> => {
      const response = await fetch(`/api/electricity-expenses/${id}`, {
        method: 'DELETE',
      })
      if (!response.ok) {
        throw new Error('Network response was not ok')
      }
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['electricity-expenses'] })
      queryClient.invalidateQueries({ queryKey: ['/api/dashboard-stats'] })
      toast({ title: "صرفیه برق با موفقیت حذف شد" })
    },
    onError: () => {
      toast({ title: "خطا در حذف صرفیه برق", variant: "destructive" })
    }
  })

  // Fetch archived electricity expenses
  const { data: archivedExpenses = [] } = useQuery({
    queryKey: ['archived-electricity-expenses'],
    queryFn: async () => {
      const response = await fetch('/api/archived-electricity-expenses')
      if (!response.ok) {
        throw new Error('Network response was not ok')
      }
      return response.json()
    }
  })

  // Archive expenses mutation
  const archiveExpensesMutation = useMutation({
    mutationFn: async (periodName: string) => {
      try {
        const response = await fetch("/api/archive-electricity-expenses", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ periodName }),
        });

        if (!response.ok) {
          const errorText = await response.text();
          console.error("Server error response:", errorText);
          throw new Error(`خطای سرور: ${response.status} - ${errorText}`);
        }

        const result = await response.json();
        return result;
      } catch (error) {
        console.error("خطا در آرشیو:", error);
        throw error;
      }
    },
    onSuccess: (data) => {
      toast({
        title: "موفق",
        description: `${data.archivedCount} رکورد آرشیو شد و ${data.updatedCount} رکورد به‌روزرسانی شد.`,
      });
      queryClient.invalidateQueries({ queryKey: ["electricity-expenses"] });
      queryClient.invalidateQueries({ queryKey: ["archived-electricity-expenses"] });
      setArchivePeriodName("");
      setIsArchiveDialogOpen(false);
    },
    onError: (error: any) => {
      console.error("خطا در آرشیو:", error);
      toast({
        title: "خطا",
        description: `مشکل در آرشیو کردن داده‌ها: ${error.message || 'خطای نامشخص'}`,
        variant: "destructive",
      });
    },
  });

  const [isDialogOpen, setIsDialogOpen] = useState(false)
  const [editingItem, setEditingItem] = useState<ElectricityExpense | null>(null)
  const [searchTerm, setSearchTerm] = useState("");
  const [isArchiveDialogOpen, setIsArchiveDialogOpen] = useState(false)
  const [archivePeriodName, setArchivePeriodName] = useState("")
  const [isHistoryDialogOpen, setIsHistoryDialogOpen] = useState(false)

  const form = useForm<InsertElectricityExpense>({
    resolver: zodResolver(insertElectricityExpenseSchema),
    defaultValues: {
      tenantName: "",
      shopNumber: "",
      previousReading: "",
      currentReading: "",
      consumedKilowatts: "",
      currency: "AFN",
      pricePerKilowattAfghani: "25", // Default price as requested
      pricePerKilowattDollar: "",
      totalAmountAfghani: "",
      totalAmountDollar: "",
      details: "",
      remainingAfghani: "",
      remainingDollar: "",
    },
  })

  // Watch the currency field and tenant name
  const selectedCurrency = useWatch({
    control: form.control,
    name: "currency",
    defaultValue: "AFN"
  })

  const watchedTenantName = useWatch({
    control: form.control,
    name: "tenantName"
  })

  // Auto-fill previous reading when tenant name is selected
  useEffect(() => {
    if (watchedTenantName && !editingItem) {
      const existingExpense = expenses.find(expense => 
        expense.tenantName?.toLowerCase() === watchedTenantName.toLowerCase()
      )
      
      if (existingExpense && existingExpense.currentReading) {
        form.setValue("previousReading", existingExpense.currentReading)
        // Auto-fill shop number if available
        if (existingExpense.shopNumber) {
          form.setValue("shopNumber", existingExpense.shopNumber)
        }
      }
    }
  }, [watchedTenantName, expenses, form, editingItem])

  // Auto-calculate consumed kilowatts and total amount
  const watchedValues = form.watch(["previousReading", "currentReading", "pricePerKilowattAfghani", "pricePerKilowattDollar", "consumedKilowatts", "currency"])

  useEffect(() => {
    const [prev, current, priceAfn, priceUsd, consumed, currency] = watchedValues

    if (prev && current) {
      const prevNum = parseFloat(prev)
      const currentNum = parseFloat(current)
      const consumedKw = currentNum - prevNum

      if (consumedKw >= 0) {
        form.setValue("consumedKilowatts", consumedKw.toString())

        if (currency === "AFN" && priceAfn) {
          const priceNum = parseFloat(priceAfn)
          const total = consumedKw * priceNum
          form.setValue("totalAmountAfghani", total.toString())
          form.setValue("remainingAfghani", total.toString())
        } else if (currency === "USD" && priceUsd) {
          const priceNum = parseFloat(priceUsd)
          const total = consumedKw * priceNum
          form.setValue("totalAmountDollar", total.toString())
          form.setValue("remainingDollar", total.toString())
        }
      }
    } else if (consumed) {
      const consumedNum = parseFloat(consumed)
      if (currency === "AFN" && priceAfn) {
        const priceNum = parseFloat(priceAfn)
        const total = consumedNum * priceNum
        form.setValue("totalAmountAfghani", total.toString())
        form.setValue("remainingAfghani", total.toString())
      } else if (currency === "USD" && priceUsd) {
        const priceNum = parseFloat(priceUsd)
        const total = consumedNum * priceNum
        form.setValue("totalAmountDollar", total.toString())
        form.setValue("remainingDollar", total.toString())
      }
    }
  }, [watchedValues, form])

  const onSubmit = (data: InsertElectricityExpense) => {
    // Calculate consumed kilowatts and total amount
    const current = parseFloat(data.currentReading?.toString() || "0")
    const previous = parseFloat(data.previousReading?.toString() || "0")
    const consumed = current - previous
    const pricePerKw = selectedCurrency === "AFN" ? parseFloat(data.pricePerKilowattAfghani?.toString() || "0") : parseFloat(data.pricePerKilowattDollar?.toString() || "0")
    const total = consumed * pricePerKw

    const processedData = {
      ...data,
      consumedKilowatts: consumed.toString(),
      totalAmountAfghani: selectedCurrency === "AFN" ? total.toString() : data.totalAmountAfghani,
      totalAmountDollar: selectedCurrency === "USD" ? total.toString() : data.totalAmountDollar,
      remainingAfghani: selectedCurrency === "AFN" ? total.toString() : data.remainingAfghani,
      remainingDollar: selectedCurrency === "USD" ? total.toString() : data.remainingDollar,
    }

    if (editingItem) {
      updateExpenseMutation.mutate(
        { id: editingItem.id, data: processedData },
        {
          onSuccess: () => {
            setEditingItem(null)
            form.reset({
              tenantName: "",
              shopNumber: "",
              previousReading: "",
              currentReading: "",
              consumedKilowatts: "",
              currency: "AFN",
              pricePerKilowattAfghani: "25",
              pricePerKilowattDollar: "",
              totalAmountAfghani: "",
              totalAmountDollar: "",
              details: "",
              remainingAfghani: "",
              remainingDollar: "",
            })
            setIsDialogOpen(false)
          }
        }
      )
    } else {
      createExpenseMutation.mutate(processedData, {
        onSuccess: () => {
          form.reset({
            tenantName: "",
            shopNumber: "",
            previousReading: "",
            currentReading: "",
            consumedKilowatts: "",
            currency: "AFN",
            pricePerKilowattAfghani: "25",
            pricePerKilowattDollar: "",
            totalAmountAfghani: "",
            totalAmountDollar: "",
            details: "",
            remainingAfghani: "",
            remainingDollar: "",
          })
          setIsDialogOpen(false)
        }
      })
    }
  }

  const handleEdit = (item: ElectricityExpense) => {
    setEditingItem(item)
    form.reset({
      tenantName: item.tenantName || "",
      shopNumber: item.shopNumber || "",
      currency: (item.currency as "USD" | "AFN") || "AFN",
      previousReading: item.previousReading || "",
      currentReading: item.currentReading || "",
      consumedKilowatts: item.consumedKilowatts || "",
      pricePerKilowattAfghani: item.pricePerKilowattAfghani || "25",
      pricePerKilowattDollar: item.pricePerKilowattDollar || "",
      totalAmountAfghani: item.totalAmountAfghani || "",
      totalAmountDollar: item.totalAmountDollar || "",
      details: item.details || "",
      remainingAfghani: item.remainingAfghani || "",
      remainingDollar: item.remainingDollar || "",
    })
    setIsDialogOpen(true)
  }

  const handleDelete = (item: ElectricityExpense) => {
    if (confirm(`آیا مطمئن هستید که می‌خواهید صرفیه برق "${item.tenantName}" را حذف کنید؟`)) {
      deleteExpenseMutation.mutate(item.id)
    }
  }

  const handleExport = () => {
    const exportData = filteredExpenses.map((item, index) => ({
      "شماره": index + 1,
      "اسم مستاجر": item.tenantName,
      "نمبر دکان": item.shopNumber,
      "صرفیه قبلی": item.previousReading || "0",
      "صرفیه فعلی": item.currentReading || "0",
      "کیلووات مصرفی": item.consumedKilowatts || "0",
      "قیمت فی کیلووات (؋)": item.pricePerKilowattAfghani || "25",
      "مبلغ کل (؋)": formatCurrency(item.totalAmountAfghani || "0", "AFN"),
      "تفصیلات": item.details || "-",
    }))

    exportToExcel(exportData, "electricity-expenses", "صرفیه برق", true)
  }

  const columns = [
    { key: "tenantName", title: "اسم مستاجر" },
    { key: "shopNumber", title: "نمبر دکان" },
    { key: "previousReading", title: "صرفیه قبلی" },
    { key: "currentReading", title: "صرفیه فعلی" },
    { key: "consumedKilowatts", title: "کیلووات مصرفی" },
    { 
      key: "pricePerKilowatt", 
      title: "قیمت فی کیلووات",
      render: (value: string, row: ElectricityExpense) => {
        const currency = (row.currency as "USD" | "AFN") || "AFN"
        const price = currency === "USD" ? row.pricePerKilowattDollar : row.pricePerKilowattAfghani
        return price ? formatCurrency(price, currency) : "-"
      }
    },
    { 
      key: "totalAmountAfghani", 
      title: "مبلغ کل (؋)",
      render: (value: string, row: ElectricityExpense) => {
        const amount = row.totalAmountAfghani
        return amount ? formatCurrency(amount, "AFN") : "-"
      }
    },
    { 
      key: "currency", 
      title: "ارز",
      render: (value: string) => value === "USD" ? "دالری" : "افغانی"
    },
  ]

  const handlePrint = () => {
    printTable(filteredExpenses, "گزارش صرفیه برق", columns, true)
  }

  // Filter data based on search term
  const filteredExpenses = expenses.filter(expense => 
    expense.tenantName?.toLowerCase().includes(searchTerm.toLowerCase()) ||
    expense.shopNumber?.toLowerCase().includes(searchTerm.toLowerCase())
  )

  // Calculate totals
  const totals = expenses.reduce((acc, expense) => {
    acc.totalConsumedKilowatts += Number(expense.consumedKilowatts || 0)
    acc.totalAmount += Number(expense.totalAmountAfghani || 0)
    acc.totalRemaining += Number(expense.remainingAfghani || 0)
    return acc
  }, {
    totalConsumedKilowatts: 0,
    totalAmount: 0,
    totalRemaining: 0
  })

  return (
    <div className="space-y-0">
      <PageHeader 
        title="مدیریت صرفیه برق"
        description="ثبت و پیگیری مصرف برق مستاجرین"
        actions={
          <>
            <Button onClick={handleExport} variant="outline" disabled={filteredExpenses.length === 0}>
              <FileSpreadsheet className="h-4 w-4 mr-2" />
              صادرات اکسل
            </Button>
            <Button onClick={handlePrint} variant="outline" disabled={filteredExpenses.length === 0}>
              <Printer className="h-4 w-4 mr-2" />
              چاپ گزارش
            </Button>
            <Button onClick={() => {
              setEditingItem(null)
              form.reset({
                tenantName: "",
                shopNumber: "",
                previousReading: "",
                currentReading: "",
                consumedKilowatts: "",
                currency: "AFN",
                pricePerKilowattAfghani: "25",
                pricePerKilowattDollar: "",
                totalAmountAfghani: "",
                totalAmountDollar: "",
                details: "",
                remainingAfghani: "",
                remainingDollar: "",
              })
              setIsDialogOpen(true)
            }}>
              <Plus className="h-4 w-4 mr-2" />
              افزودن صرفیه
            </Button>
          </>
        }
      />

      <div className="p-6 space-y-6">
        {/* Totals Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="bg-card text-card-foreground p-4 rounded-lg border">
            <h3 className="text-sm font-medium text-muted-foreground">مجموع کیلووات مصرفی</h3>
            <p className="text-2xl font-bold text-blue-600">{totals.totalConsumedKilowatts.toLocaleString()} کیلووات</p>
          </div>
          <div className="bg-card text-card-foreground p-4 rounded-lg border">
            <h3 className="text-sm font-medium text-muted-foreground">مجموع مبلغ برق (؋)</h3>
            <p className="text-2xl font-bold text-red-600">{formatCurrency(totals.totalAmount.toString(), 'AFN')}</p>
          </div>
          <div className="bg-card text-card-foreground p-4 rounded-lg border">
            <h3 className="text-sm font-medium text-muted-foreground">مجموع باقیمانده (؋)</h3>
            <p className="text-2xl font-bold text-green-600">{formatCurrency(totals.totalRemaining.toString(), 'AFN')}</p>
          </div>
        </div>

        {/* Search Box and Archive Button */}
        <div className="flex items-center justify-between gap-4 mb-4">
          <div className="flex gap-2">
            <ArchiveTransferDialog />

            {/* Archive Current Period Button */}
            <Dialog open={isArchiveDialogOpen} onOpenChange={setIsArchiveDialogOpen}>
              <DialogTrigger asChild>
                <Button variant="outline" className="flex items-center gap-2">
                  <Archive className="h-4 w-4" />
                  آرشیو دوره جاری
                </Button>
              </DialogTrigger>
              <DialogContent>
                <DialogHeader>
                  <DialogTitle>آرشیو صرفیه برق دوره جاری</DialogTitle>
                </DialogHeader>
                <div className="space-y-4">
                  <p>این عملیات تمام داده‌های فعلی را آرشیو کرده و صرفیه‌های فعلی را به قبلی تبدیل می‌کند.</p>
                  <Input
                    placeholder="نام دوره (مثل: دی ماه 1404)"
                    value={archivePeriodName}
                    onChange={(e) => setArchivePeriodName(e.target.value)}
                  />
                  
                  {/* Preview of current data to be archived */}
                  <div className="max-h-60 overflow-y-auto border rounded p-4 bg-muted">
                    <h4 className="font-medium mb-3">پیش‌نمایش داده‌های آرشیو:</h4>
                    {filteredExpenses.length === 0 ? (
                      <p className="text-muted-foreground">هیچ داده‌ای برای آرشیو یافت نشد</p>
                    ) : (
                      <div className="space-y-2">
                        {filteredExpenses.map((expense, index) => (
                          <div key={expense.id} className="flex justify-between text-sm">
                            <span>{expense.tenantName} - دکان {expense.shopNumber}</span>
                            <span>صرفیه فعلی: {expense.currentReading || "0"}</span>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                  
                  <div className="flex gap-2 justify-end">
                    <Button variant="outline" onClick={() => setIsArchiveDialogOpen(false)}>
                      لغو
                    </Button>
                    <Button 
                      onClick={() => archiveExpensesMutation.mutate(archivePeriodName)}
                      disabled={!archivePeriodName.trim() || archiveExpensesMutation.isPending || filteredExpenses.length === 0}
                    >
                      {archiveExpensesMutation.isPending ? "در حال آرشیو..." : "آرشیو کن"}
                    </Button>
                  </div>
                </div>
              </DialogContent>
            </Dialog>

            {/* View Archive History Button */}
            <Dialog open={isHistoryDialogOpen} onOpenChange={setIsHistoryDialogOpen}>
              <DialogTrigger asChild>
                <Button variant="outline" className="flex items-center gap-2">
                  <History className="h-4 w-4" />
                  تاریخچه آرشیو
                </Button>
              </DialogTrigger>
              <DialogContent className="max-w-4xl">
                <DialogHeader>
                  <DialogTitle>تاریخچه آرشیو صرفیه برق</DialogTitle>
                </DialogHeader>
                <div className="max-h-96 overflow-y-auto">
                  {archivedExpenses.length === 0 ? (
                    <p className="text-center py-8 text-muted-foreground">هیچ آرشیوی یافت نشد</p>
                  ) : (
                    <div className="space-y-4">
                      {Object.entries(
                        archivedExpenses.reduce((groups: any, expense: any) => {
                          const period = expense.archivePeriod || 'نامشخص'
                          const date = expense.archivedAt ? new Date(expense.archivedAt).toLocaleDateString('fa-IR') : 'نامشخص'
                          const key = `${period} - ${date}`
                          if (!groups[key]) groups[key] = []
                          groups[key].push(expense)
                          return groups
                        }, {})
                      ).map(([periodWithDate, periodExpenses]: [string, any]) => (
                        <div key={periodWithDate} className="border rounded p-4">
                          <h4 className="font-semibold mb-2">{periodWithDate}</h4>
                          <p className="text-sm text-muted-foreground">
                            {periodExpenses.length} مورد - 
                            مجموع مصرف: {periodExpenses.reduce((sum: number, exp: any) => sum + Number(exp.consumedKilowatts || 0), 0)} کیلووات -
                            مجموع هزینه: {formatCurrency(periodExpenses.reduce((sum: number, exp: any) => sum + Number(exp.totalAmountAfghani || 0), 0).toString(), 'AFN')}
                          </p>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </DialogContent>
            </Dialog>
          </div>

          <Input
            type="text"
            placeholder="جستجو بر اساس نام مستاجر یا نمبر دکان..."
            className="max-w-sm"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>

        <DataTable
          title={`فهرست صرفیه برق (${filteredExpenses.length})`}
          data={filteredExpenses}
          columns={columns}
          loading={isLoading}
          onAdd={() => {
            setEditingItem(null)
            form.reset({
              tenantName: "",
              shopNumber: "",
              previousReading: "",
              currentReading: "",
              consumedKilowatts: "",
              currency: "AFN",
              pricePerKilowattAfghani: "25",
              pricePerKilowattDollar: "",
              totalAmountAfghani: "",
              totalAmountDollar: "",
              details: "",
              remainingAfghani: "",
              remainingDollar: "",
            })
            setIsDialogOpen(true)
          }}
          onEdit={handleEdit}
          onDelete={handleDelete}
          onExport={handleExport}
          onPrint={handlePrint}
        />

        <FormDialog
          title={editingItem ? "ویرایش صرفیه برق" : "افزودن صرفیه برق جدید"}
          trigger={<div />}
          open={isDialogOpen}
          onOpenChange={setIsDialogOpen}
        >
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <FormField
                  control={form.control}
                  name="tenantName"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>اسم مستاجر *</FormLabel>
                      <FormControl>
                        <Input 
                          {...field} 
                          placeholder="نام مستاجر"
                          data-testid="input-tenant-name"
                          value={field.value || ""}
                        />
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
                          data-testid="input-shop-number"
                          value={field.value || ""}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="previousReading"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>صرفیه قبلی (اتوماتیک)</FormLabel>
                      <FormControl>
                        <Input 
                          {...field} 
                          type="number"
                          placeholder="150"
                          data-testid="input-previous-reading"
                          value={field.value || ""}
                          className="bg-muted"
                          readOnly
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="currentReading"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>صرفیه فعلی *</FormLabel>
                      <FormControl>
                        <Input 
                          {...field} 
                          type="number"
                          placeholder="450"
                          data-testid="input-current-reading"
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
                          <SelectTrigger>
                            <SelectValue placeholder="انتخاب نوع ارز" />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          <SelectItem value="AFN">افغانی (AFN)</SelectItem>
                          <SelectItem value="USD">دالری (USD)</SelectItem>
                        </SelectContent>
                      </Select>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                {/* Conditional price field based on currency */}
                {selectedCurrency === "AFN" && (
                  <FormField
                    control={form.control}
                    name="pricePerKilowattAfghani"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>قیمت فی کیلووات (افغانی)</FormLabel>
                        <FormControl>
                          <Input 
                            {...field} 
                            type="number"
                            placeholder="25"
                            data-testid="input-price-per-kilowatt"
                            value={field.value || "25"}
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                )}

                {selectedCurrency === "USD" && (
                  <FormField
                    control={form.control}
                    name="pricePerKilowattDollar"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>قیمت فی کیلووات (دالری)</FormLabel>
                        <FormControl>
                          <Input 
                            {...field} 
                            type="number"
                            placeholder="0.30"
                            data-testid="input-price-per-kilowatt-dollar"
                            value={field.value || ""}
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                )}

                <FormField
                  control={form.control}
                  name="consumedKilowatts"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>کیلووات مصرفی (محاسبه خودکار)</FormLabel>
                      <FormControl>
                        <Input 
                          {...field} 
                          type="number"
                          placeholder="300"
                          data-testid="input-consumed-kilowatts"
                          value={field.value || ""}
                          readOnly
                          className="bg-muted"
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                {/* Conditional total amount field based on currency */}
                {selectedCurrency === "AFN" && (
                  <FormField
                    control={form.control}
                    name="totalAmountAfghani"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>مبلغ کل افغانی (محاسبه خودکار)</FormLabel>
                        <FormControl>
                          <Input 
                            {...field} 
                            type="number"
                            placeholder="7500"
                            data-testid="input-total-amount"
                            value={field.value || ""}
                            readOnly
                            className="bg-muted"
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                )}

                {selectedCurrency === "USD" && (
                  <FormField
                    control={form.control}
                    name="totalAmountDollar"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>مبلغ کل دالری (محاسبه خودکار)</FormLabel>
                        <FormControl>
                          <Input 
                            {...field} 
                            type="number"
                            placeholder="90.00"
                            data-testid="input-total-amount-dollar"
                            value={field.value || ""}
                            readOnly
                            className="bg-muted"
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                )}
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
                  data-testid="button-cancel"
                >
                  لغو
                </Button>
                <Button 
                  type="submit"
                  disabled={createExpenseMutation.isPending || updateExpenseMutation.isPending}
                  data-testid="button-submit"
                >
                  {(createExpenseMutation.isPending || updateExpenseMutation.isPending) 
                    ? "در حال پردازش..." 
                    : editingItem ? "ویرایش" : "افزودن"
                  }
                </Button>
              </div>
            </form>
          </Form>
        </FormDialog>
      </div>
    </div>
  )
}
