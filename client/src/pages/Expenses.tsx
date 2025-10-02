import { useState } from "react"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { DataTable } from "@/components/DataTable"
import { FormDialog } from "@/components/FormDialog"
import { ArchiveTransferDialog } from "@/components/ArchiveTransferDialog"
import { insertExpensesSchema, type InsertExpenses, type Expenses } from "@shared/schema"
import { formatCurrency, exportToExcel } from "@/lib/exportUtils"
import { Search, Archive, History } from "lucide-react"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { useToast } from "@/hooks/use-toast"
import { apiRequest } from "@/lib/queryClient"

export default function Expenses() {
  const queryClient = useQueryClient()
  const { toast } = useToast()
  const [searchTerm, setSearchTerm] = useState("")
  const [expenseTypeFilter, setExpenseTypeFilter] = useState("all")
  const [selectedShareholder, setSelectedShareholder] = useState<string | undefined>(undefined);
  const [isArchiveDialogOpen, setIsArchiveDialogOpen] = useState(false)
  const [isHistoryDialogOpen, setIsHistoryDialogOpen] = useState(false)
  const [archivePeriodName, setArchivePeriodName] = useState("")

  // Fetch expenses from backend
  const { data: expenses = [], isLoading, error } = useQuery({
    queryKey: ['expenses'],
    queryFn: async (): Promise<Expenses[]> => {
      const response = await fetch('/api/expenses')
      if (!response.ok) {
        throw new Error('Network response was not ok')
      }
      return response.json()
    }
  })

  // Fetch shareholders for individual expenses
  const { data: shareholders = [] } = useQuery({
    queryKey: ['shareholders'],
    queryFn: async () => {
      const response = await fetch('/api/shareholders')
      if (!response.ok) throw new Error('Network response was not ok')
      return response.json()
    }
  })

  // Filter data based on search term and expense type
  const filteredExpenses = expenses?.filter((expense: any) => {
    const matchesSearch = expense.description?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      expense.performedBy?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      expense.expenseNumber?.toLowerCase().includes(searchTerm.toLowerCase())

    const matchesType = expenseTypeFilter === "all" || expense.expenseType === expenseTypeFilter

    const filteredByShareholder = selectedShareholder === undefined || selectedShareholder === "all" || expense.shareholderId === selectedShareholder;

    return matchesSearch && matchesType && filteredByShareholder
  }) || []

  // Calculate total expenses by type
  const totalGeneralExpenses = expenses
    .filter(expense => expense.expenseType === 'general')
    .reduce((sum, expense) => sum + parseFloat(expense.amount || '0'), 0)

  const totalIndividualExpenses = expenses
    .filter(expense => expense.expenseType === 'individual')
    .reduce((sum, expense) => sum + parseFloat(expense.amount || '0'), 0)

  const totalExpenses = totalGeneralExpenses + totalIndividualExpenses

  // Create expense mutation
  const createExpenseMutation = useMutation({
    mutationFn: async (data: InsertExpenses): Promise<Expenses> => {
      const response = await fetch('/api/expenses', {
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
      queryClient.invalidateQueries({ queryKey: ['expenses'] })
      queryClient.invalidateQueries({ queryKey: ['/api/expenses'] })
      queryClient.invalidateQueries({ queryKey: ['/api/dashboard-stats'] })
    },
  })

  // Update expense mutation
  const updateExpenseMutation = useMutation({
    mutationFn: async ({ id, data }: { id: string; data: Partial<InsertExpenses> }): Promise<Expenses> => {
      const response = await fetch(`/api/expenses/${id}`, {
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
      queryClient.invalidateQueries({ queryKey: ['expenses'] })
      queryClient.invalidateQueries({ queryKey: ['/api/expenses'] })
      queryClient.invalidateQueries({ queryKey: ['/api/dashboard-stats'] })
    },
  })

  // Delete expense mutation
  const deleteExpenseMutation = useMutation({
    mutationFn: async (id: string): Promise<void> => {
      const response = await fetch(`/api/expenses/${id}`, {
        method: 'DELETE',
      })
      if (!response.ok) {
        throw new Error('Network response was not ok')
      }
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['expenses'] })
      queryClient.invalidateQueries({ queryKey: ['/api/expenses'] })
      queryClient.invalidateQueries({ queryKey: ['/api/dashboard-stats'] })
    },
  })

  // Archive expenses mutation
  const archiveExpensesMutation = useMutation({
    mutationFn: async (periodName: string) => {
      return await apiRequest('/api/archive-expenses', {
        method: 'POST',
        body: { periodName }
      })
    },
    onSuccess: (result) => {
      toast({
        title: "آرشیو با موفقیت انجام شد",
        description: `${result.archivedCount} مورد مصارفات آرشیو شد`,
      })
      queryClient.invalidateQueries({ queryKey: ['expenses'] })
      queryClient.invalidateQueries({ queryKey: ['archived-expenses'] })
      queryClient.invalidateQueries({ queryKey: ['/api/dashboard-stats'] })
      setIsArchiveDialogOpen(false)
      setArchivePeriodName("")
    },
    onError: (error) => {
      toast({
        title: "خطا در آرشیو",
        description: "مشکلی در آرشیو کردن مصارفات رخ داد",
        variant: "destructive",
      })
    },
  })

  // Fetch archived expenses
  const { data: archivedExpenses = [] } = useQuery({
    queryKey: ['archived-expenses'],
    queryFn: async (): Promise<any[]> => {
      const response = await fetch('/api/archived-expenses')
      if (!response.ok) {
        throw new Error('Network response was not ok')
      }
      return response.json()
    }
  })

  const [isDialogOpen, setIsDialogOpen] = useState(false)
  const [editingItem, setEditingItem] = useState<Expenses | null>(null)

  const form = useForm<InsertExpenses>({
    resolver: zodResolver(insertExpensesSchema),
    defaultValues: {
      date: "",
      expenseNumber: "",
      description: "",
      amount: "",
      currency: "USD",
      performedBy: "",
      expenseType: "general",
      shareholderId: undefined,
    },
  })

  const expenseType = form.watch("expenseType")

  const onSubmit = (data: InsertExpenses) => {
    if (editingItem) {
      updateExpenseMutation.mutate(
        { id: editingItem.id, data },
        {
          onSuccess: () => {
            setEditingItem(null)
            form.reset()
            setIsDialogOpen(false)
          }
        }
      )
    } else {
      createExpenseMutation.mutate(data, {
        onSuccess: () => {
          form.reset()
          setIsDialogOpen(false)
        }
      })
    }
  }

  const handleEdit = (item: Expenses) => {
    setEditingItem(item)
    const formItem = {
      date: item.date || "",
      expenseNumber: item.expenseNumber || "",
      description: item.description || "",
      amount: item.amount?.toString() || "",
      performedBy: item.performedBy || "",
      expenseType: item.expenseType || "general",
      shareholderId: item.shareholderId || undefined,
    }
    form.reset(formItem)
    setIsDialogOpen(true)
  }

  const handleDelete = (item: Expenses) => {
    deleteExpenseMutation.mutate(item.id)
  }

  const handleExport = () => {
    const exportData = filteredExpenses.map((item, index) => {
      const amount = parseFloat(item.amount || "0")
      const usdAmount = item.currency === "AFN" ? amount / 85 : amount
      const afnAmount = item.currency === "USD" ? amount * 85 : amount

      return {
        "شماره": index + 1,
        "تاریخ": item.date,
        "شماره مصرف": item.expenseNumber,
        "تفصیلات": item.description,
        "مبلغ ($)": formatCurrency(usdAmount.toString(), "USD"),
        "مبلغ (؋)": formatCurrency(afnAmount.toString(), "AFN"),
        "نوع مصرف": item.expenseType === "general" ? "عمومی" : "انفرادی",
        "توسط": item.performedBy,
        "شریک": item.expenseType === "individual" && item.shareholderId ? 
          shareholders.find(s => s.id === item.shareholderId)?.name || "نامشخص" : "-",
      }
    })

    exportToExcel(exportData, "expenses", "مصارفات", true)
  }

  const columns = [
    { key: "date", title: "تاریخ" },
    { key: "expenseNumber", title: "شماره" },
    { key: "description", title: "تفصیلات" },
    { 
      key: "amountUSD", 
      title: "مبلغ ($)",
      render: (value: any, row: Expenses) => {
        const amount = parseFloat(row.amount || "0")
        const usdAmount = row.currency === "AFN" ? amount / 85 : amount
        return formatCurrency(usdAmount.toString(), "USD")
      }
    },
    { 
      key: "amountAFN", 
      title: "مبلغ (؋)",
      render: (value: any, row: Expenses) => {
        const amount = parseFloat(row.amount || "0")
        const afnAmount = row.currency === "USD" ? amount * 85 : amount
        return formatCurrency(afnAmount.toString(), "AFN")
      }
    },
    { 
      key: "expenseType", 
      title: "نوع مصرف",
      render: (value: string) => value === 'general' ? 'عمومی' : 'انفرادی'
    },
    { key: "performedBy", title: "توسط" },
    {
      key: "shareholderId",
      title: "شریک",
      render: (value: string, item: Expenses) => {
        if (item.expenseType === 'individual' && value) {
          const shareholder = shareholders.find(s => s.id === value)
          return shareholder?.name || ''
        }
        return '-'
      }
    }
  ]

  if (isLoading) return <div>در حال بارگذاری...</div>
  if (error) return <div>خطا در بارگذاری داده‌ها</div>

  return (
    <div className="p-6 space-y-6">
      <div>
        <h1 className="text-3xl font-bold">مصارفات</h1>
        <p className="text-muted-foreground">
          مدیریت مصارفات عمومی و انفرادی
        </p>
      </div>

      {/* Statistics Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-card text-card-foreground p-4 rounded-lg border">
          <h3 className="text-sm font-medium text-muted-foreground">مجموع مصارفات عمومی</h3>
          <p className="text-2xl font-bold text-blue-600">{formatCurrency(totalGeneralExpenses.toString(), 'USD')}</p>
        </div>
        <div className="bg-card text-card-foreground p-4 rounded-lg border">
          <h3 className="text-sm font-medium text-muted-foreground">مجموع مصارفات انفرادی</h3>
          <p className="text-2xl font-bold text-green-600">{formatCurrency(totalIndividualExpenses.toString(), 'USD')}</p>
        </div>
        <div className="bg-card text-card-foreground p-4 rounded-lg border">
          <h3 className="text-sm font-medium text-muted-foreground">مجموع کل مصارفات</h3>
          <p className="text-2xl font-bold text-red-600">{formatCurrency(totalExpenses.toString(), 'USD')}</p>
        </div>
      </div>

      {/* Search, Filter and Archive Buttons */}
      <div className="flex items-center justify-between gap-4 w-full">
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2 max-w-md">
            <Search className="h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="جستجو بر اساس تفصیلات، شماره یا اجراکننده..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="flex-1"
            />
          </div>
          <Select value={expenseTypeFilter} onValueChange={setExpenseTypeFilter}>
            <SelectTrigger className="w-48">
              <SelectValue placeholder="فیلتر نوع مصرف" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">همه مصارفات</SelectItem>
              <SelectItem value="general">عمومی</SelectItem>
              <SelectItem value="individual">انفرادی</SelectItem>
            </SelectContent>
          </Select>
          <Select value={selectedShareholder} onValueChange={setSelectedShareholder}>
            <SelectTrigger className="w-48">
              <SelectValue placeholder="فیلتر شریک" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">همه سهم‌داران</SelectItem>
              {shareholders.map((shareholder) => (
                <SelectItem key={shareholder.id} value={shareholder.id}>
                  {shareholder.name}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
        
        <div className="flex items-center gap-2">
          {/* Individual Archive Button */}
          <Dialog open={isArchiveDialogOpen} onOpenChange={setIsArchiveDialogOpen}>
            <DialogTrigger asChild>
              <Button variant="outline" className="flex items-center gap-2">
                <Archive className="h-4 w-4" />
                آرشیو مصارفات
              </Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>آرشیو مصارفات</DialogTitle>
              </DialogHeader>
              <div className="space-y-4">
                <p className="text-sm text-muted-foreground">
                  تمام مصارفات فعلی آرشیو شده و جدول اصلی پاک خواهد شد.
                </p>
                <Input
                  placeholder="نام دوره آرشیو (مثال: آذر 1403)"
                  value={archivePeriodName}
                  onChange={(e) => setArchivePeriodName(e.target.value)}
                />
                <div className="flex gap-2 justify-end">
                  <Button variant="outline" onClick={() => setIsArchiveDialogOpen(false)}>
                    لغو
                  </Button>
                  <Button 
                    onClick={() => archiveExpensesMutation.mutate(archivePeriodName)}
                    disabled={!archivePeriodName.trim() || archiveExpensesMutation.isPending}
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
                <DialogTitle>تاریخچه آرشیو مصارفات</DialogTitle>
              </DialogHeader>
              <div className="max-h-96 overflow-y-auto">
                {archivedExpenses.length === 0 ? (
                  <p className="text-center py-8 text-muted-foreground">هیچ آرشیوی یافت نشد</p>
                ) : (
                  <div className="space-y-4">
                    {Object.entries(
                      archivedExpenses.reduce((groups: any, expense: any) => {
                        const period = expense.archivePeriod || 'نامشخص'
                        if (!groups[period]) groups[period] = []
                        groups[period].push(expense)
                        return groups
                      }, {})
                    ).map(([period, periodExpenses]: [string, any]) => (
                      <div key={period} className="border rounded p-4">
                        <h4 className="font-semibold mb-2">{period}</h4>
                        <p className="text-sm text-muted-foreground">
                          {periodExpenses.length} مورد - 
                          مجموع: {formatCurrency(periodExpenses.reduce((sum: number, exp: any) => sum + Number(exp.amount || 0), 0).toString(), 'USD')}
                        </p>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </DialogContent>
          </Dialog>

          {/* General Archive Dialog */}
          <ArchiveTransferDialog />
        </div>
      </div>

      <DataTable
        title={`فهرست مصارفات (${filteredExpenses.length})`}
        data={filteredExpenses}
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

      <FormDialog
        title={editingItem ? "ویرایش مصرف" : "افزودن مصرف جدید"}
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
                name="expenseNumber"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>شماره مصرف</FormLabel>
                    <FormControl>
                      <Input 
                        {...field} 
                        placeholder="EXP-001"
                        value={field.value || ""}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="amount"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>مبلغ *</FormLabel>
                    <FormControl>
                      <Input 
                        {...field} 
                        type="number"
                        placeholder="100"
                        min="0"
                        step="0.01"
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
                    <FormLabel>ارز *</FormLabel>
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

              <FormField
                control={form.control}
                name="performedBy"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>مصرف توسط کی صورت گرفته</FormLabel>
                    <FormControl>
                      <Input 
                        {...field} 
                        placeholder="نام شخص یا شرکت"
                        value={field.value || ""}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="expenseType"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>نوع مصرف *</FormLabel>
                    <Select onValueChange={field.onChange} defaultValue={field.value}>
                      <FormControl>
                        <SelectTrigger>
                          <SelectValue placeholder="انتخاب نوع مصرف" />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        <SelectItem value="general">عمومی</SelectItem>
                        <SelectItem value="individual">انفرادی</SelectItem>
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )}
              />

              {expenseType === "individual" && (
                <FormField
                  control={form.control}
                  name="shareholderId"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>شریک *</FormLabel>
                      <Select onValueChange={field.onChange} defaultValue={field.value}>
                        <FormControl>
                          <SelectTrigger>
                            <SelectValue placeholder="انتخاب شریک" />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          {shareholders.map((shareholder) => (
                            <SelectItem key={shareholder.id} value={shareholder.id}>
                              {shareholder.name}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              )}
            </div>

            <FormField
              control={form.control}
              name="description"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>تفصیلات *</FormLabel>
                  <FormControl>
                    <Textarea 
                      {...field} 
                      placeholder="توضیحات تفصیلی مصرف..."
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
              >
                لغو
              </Button>
              <Button type="submit">
                {editingItem ? "ویرایش" : "افزودن"}
              </Button>
            </div>
          </form>
        </Form>
      </FormDialog>
    </div>
  )
}