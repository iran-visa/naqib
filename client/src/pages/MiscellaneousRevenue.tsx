import { useState } from "react"
import { useForm, useWatch } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { DataTable } from "@/components/DataTable"
import { FormDialog } from "@/components/FormDialog"
import { ArchiveTransferDialog } from "@/components/ArchiveTransferDialog"
import { insertMiscellaneousRevenueSchema, type InsertMiscellaneousRevenue, type MiscellaneousRevenue } from "@shared/schema"
import { formatCurrency, exportToExcel } from "@/lib/exportUtils"
import { Search, Archive, History } from "lucide-react"
import { useToast } from "@/hooks/use-toast"
import { apiRequest } from "@/lib/queryClient"

export default function MiscellaneousRevenue() {
  const queryClient = useQueryClient()
  const { toast } = useToast()
  const [searchTerm, setSearchTerm] = useState("")
  const [isArchiveDialogOpen, setIsArchiveDialogOpen] = useState(false)
  const [isHistoryDialogOpen, setIsHistoryDialogOpen] = useState(false)
  const [archivePeriodName, setArchivePeriodName] = useState("")

  // Fetch miscellaneous revenues from backend
  const { data: revenues = [], isLoading, error } = useQuery({
    queryKey: ['miscellaneous-revenues'],
    queryFn: async (): Promise<MiscellaneousRevenue[]> => {
      const response = await fetch('/api/miscellaneous-revenues')
      if (!response.ok) {
        throw new Error('Network response was not ok')
      }
      return response.json()
    }
  })

  // Filter data based on search term
  const filteredRevenues = revenues.filter(revenue => 
    revenue.tenantName?.toLowerCase().includes(searchTerm.toLowerCase()) ||
    revenue.shopNumber?.toLowerCase().includes(searchTerm.toLowerCase())
  )

  // Calculate totals
  const totals = revenues.reduce((acc, revenue) => {
    const monthlyRentUSD = Number(revenue.monthlyRentDollar || 0)
    const monthlyRentAFN = Number(revenue.monthlyRentAfghani || 0)
    const payableUSD = Number(revenue.payableDollar || 0)
    const payableAFN = Number(revenue.payableAfghani || 0)

    acc.totalMonthlyRentUSD += monthlyRentUSD
    acc.totalMonthlyRentAFN += monthlyRentAFN
    acc.totalPayableUSD += payableUSD
    acc.totalPayableAFN += payableAFN
    acc.totalUSD += monthlyRentUSD + payableUSD
    acc.totalAFN += monthlyRentAFN + payableAFN

    return acc
  }, {
    totalMonthlyRentUSD: 0,
    totalMonthlyRentAFN: 0,
    totalPayableUSD: 0,
    totalPayableAFN: 0,
    totalUSD: 0,
    totalAFN: 0
  })

  // Create miscellaneous revenue mutation
  const createRevenueMutation = useMutation({
    mutationFn: async (data: InsertMiscellaneousRevenue): Promise<MiscellaneousRevenue> => {
      const response = await fetch('/api/miscellaneous-revenues', {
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
      queryClient.invalidateQueries({ queryKey: ['miscellaneous-revenues'] })
      queryClient.invalidateQueries({ queryKey: ['/api/dashboard-stats'] })
    },
  })

  // Update miscellaneous revenue mutation
  const updateRevenueMutation = useMutation({
    mutationFn: async ({ id, data }: { id: string; data: Partial<InsertMiscellaneousRevenue> }): Promise<MiscellaneousRevenue> => {
      const response = await fetch(`/api/miscellaneous-revenues/${id}`, {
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
      queryClient.invalidateQueries({ queryKey: ['miscellaneous-revenues'] })
      queryClient.invalidateQueries({ queryKey: ['/api/dashboard-stats'] })
    },
  })

  // Delete miscellaneous revenue mutation
  const deleteRevenueMutation = useMutation({
    mutationFn: async (id: string): Promise<void> => {
      const response = await fetch(`/api/miscellaneous-revenues/${id}`, {
        method: 'DELETE',
      })
      if (!response.ok) {
        throw new Error('Network response was not ok')
      }
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['miscellaneous-revenues'] })
      queryClient.invalidateQueries({ queryKey: ['/api/dashboard-stats'] })
    },
  })

  // Archive miscellaneous revenues mutation
  const archiveRevenueMutation = useMutation({
    mutationFn: async (periodName: string) => {
      return await apiRequest('/api/archive-miscellaneous-revenues', {
        method: 'POST',
        body: { periodName }
      })
    },
    onSuccess: (result) => {
      toast({
        title: "آرشیو با موفقیت انجام شد",
        description: `${result.archivedCount} مورد عواید متفرقه آرشیو شد`,
      })
      queryClient.invalidateQueries({ queryKey: ['miscellaneous-revenues'] })
      queryClient.invalidateQueries({ queryKey: ['archived-miscellaneous-revenues'] })
      queryClient.invalidateQueries({ queryKey: ['/api/dashboard-stats'] })
      setIsArchiveDialogOpen(false)
      setArchivePeriodName("")
    },
    onError: (error) => {
      toast({
        title: "خطا در آرشیو",
        description: "مشکلی در آرشیو کردن عواید متفرقه رخ داد",
        variant: "destructive",
      })
    },
  })

  // Fetch archived miscellaneous revenues
  const { data: archivedRevenues = [] } = useQuery({
    queryKey: ['archived-miscellaneous-revenues'],
    queryFn: async (): Promise<any[]> => {
      const response = await fetch('/api/archived-miscellaneous-revenues')
      if (!response.ok) {
        throw new Error('Network response was not ok')
      }
      return response.json()
    }
  })

  const [isDialogOpen, setIsDialogOpen] = useState(false)
  const [editingItem, setEditingItem] = useState<MiscellaneousRevenue | null>(null)

  const form = useForm<InsertMiscellaneousRevenue>({
    resolver: zodResolver(insertMiscellaneousRevenueSchema),
    defaultValues: {
      date: "",
      tenantName: "",
      shopNumber: "",
      currency: "USD",
      monthlyRentDollar: "",
      monthlyRentAfghani: "",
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

  const onSubmit = (data: InsertMiscellaneousRevenue) => {
    if (editingItem) {
      updateRevenueMutation.mutate(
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
      createRevenueMutation.mutate(data, {
        onSuccess: () => {
          form.reset()
          setIsDialogOpen(false)
        }
      })
    }
  }

  const handleEdit = (item: MiscellaneousRevenue) => {
    setEditingItem(item)
    form.reset({
      date: item.date || "",
      tenantName: item.tenantName || "",
      shopNumber: item.shopNumber || "",
      currency: item.currency || "USD",
      monthlyRentDollar: item.monthlyRentDollar?.toString() || "0",
      monthlyRentAfghani: item.monthlyRentAfghani?.toString() || "0",
      payableDollar: item.payableDollar?.toString() || "0",
      payableAfghani: item.payableAfghani?.toString() || "0",
      contractDue: item.contractDue || "",
      details: item.details || "",
      monthlyPaymentDueDollar: item.monthlyPaymentDueDollar?.toString() || "0",
      monthlyPaymentDueAfghani: item.monthlyPaymentDueAfghani?.toString() || "0",
      startDate: item.startDate || "",
      endDate: item.endDate || "",
      remaining: item.remaining?.toString() || "0",
    })
    setIsDialogOpen(true)
  }

  const handleDelete = (item: MiscellaneousRevenue) => {
    if (confirm(`آیا مطمئن هستید که می‌خواهید عواید متفرقه "${item.tenantName}" را حذف کنید؟`)) {
      deleteRevenueMutation.mutate(item.id)
    }
  }

  const handleExport = () => {
    const exportData = filteredRevenues.map((item, index) => ({
      "شماره": index + 1,
      "تاریخ": item.date || "-",
      "اسم مستاجر": item.tenantName || "-",
      "نمبر دکان": item.shopNumber || "-",
      "کرایه ماهوار دالری": item.monthlyRentDollar || "0",
      "کرایه ماهوار افغانی": item.monthlyRentAfghani || "0",
      "قابل پرداخت دالری": item.payableDollar || "0",
      "قابل پرداخت افغانی": item.payableAfghani || "0",
      "معیاد قرار داد": item.contractDue || "-",
      "تفصیلات": item.details || "-",
    }))

    exportToExcel(exportData, "miscellaneous-revenue", "عواید متفرقه", true)
  }

  const columns = [
    { key: "tenantName", title: "اسم مستاجر" },
    { key: "shopNumber", title: "نمبر دکان" },
    { key: "date", title: "تاریخ" },
    { 
      key: "monthlyRent", 
      title: "کرایه ماهوار",
      render: (value: string, row: MiscellaneousRevenue) => {
        const currency = (row.currency as "USD" | "AFN") || "USD"
        const amount = currency === "USD" ? row.monthlyRentDollar : row.monthlyRentAfghani
        return amount ? formatCurrency(amount, currency) : "-"
      }
    },
    { 
      key: "payable", 
      title: "قابل پرداخت",
      render: (value: string, row: MiscellaneousRevenue) => {
        const currency = (row.currency as "USD" | "AFN") || "USD"
        const amount = currency === "USD" ? row.payableDollar : row.payableAfghani
        return amount ? formatCurrency(amount, currency) : "-"
      }
    },
    { key: "contractDue", title: "معیاد قرار داد" },
    { 
      key: "currency", 
      title: "ارز",
      render: (value: string) => value === "AFN" ? "افغانی" : "دالری"
    },
  ]

  if (error) {
    return (
      <div className="p-6 space-y-6">
        <div className="text-center text-red-600">
          خطا در بارگذاری داده‌ها. لطفاً دوباره تلاش کنید.
        </div>
      </div>
    )
  }

  return (
    <div className="p-6 space-y-6">
      <div>
        <h1 className="text-3xl font-bold">عواید متفرقه</h1>
        <p className="text-muted-foreground">
          مدیریت عواید متفرقه و سایر درآمدها
        </p>
      </div>

      {/* Totals Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-card text-card-foreground p-4 rounded-lg border">
          <h3 className="text-sm font-medium text-muted-foreground">مجموع کرایه ماهوار ($)</h3>
          <p className="text-2xl font-bold text-blue-600">{formatCurrency(totals.totalMonthlyRentUSD.toString(), 'USD')}</p>
        </div>
        <div className="bg-card text-card-foreground p-4 rounded-lg border">
          <h3 className="text-sm font-medium text-muted-foreground">مجموع کرایه ماهوار (؋)</h3>
          <p className="text-2xl font-bold text-blue-600">{formatCurrency(totals.totalMonthlyRentAFN.toString(), 'AFN')}</p>
        </div>
        <div className="bg-card text-card-foreground p-4 rounded-lg border">
          <h3 className="text-sm font-medium text-muted-foreground">مجموع قابل پرداخت ($)</h3>
          <p className="text-2xl font-bold text-green-600">{formatCurrency(totals.totalPayableUSD.toString(), 'USD')}</p>
        </div>
        <div className="bg-card text-card-foreground p-4 rounded-lg border">
          <h3 className="text-sm font-medium text-muted-foreground">مجموع قابل پرداخت (؋)</h3>
          <p className="text-2xl font-bold text-green-600">{formatCurrency(totals.totalPayableAFN.toString(), 'AFN')}</p>
        </div>
      </div>

      {/* Search Box and Archive Buttons */}
      <div className="flex items-center justify-between gap-4">
        <div className="flex items-center gap-2 w-full max-w-md">
          <Search className="h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="جستجو بر اساس نام مستاجر یا نمبر دکان..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="flex-1"
          />
        </div>
        
        <div className="flex items-center gap-2">
          {/* Individual Archive Button */}
          <Dialog open={isArchiveDialogOpen} onOpenChange={setIsArchiveDialogOpen}>
            <DialogTrigger asChild>
              <Button variant="outline" className="flex items-center gap-2">
                <Archive className="h-4 w-4" />
                آرشیو عواید متفرقه
              </Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>آرشیو عواید متفرقه</DialogTitle>
              </DialogHeader>
              <div className="space-y-4">
                <p className="text-sm text-muted-foreground">
                  تمام عواید متفرقه فعلی آرشیو شده و جدول اصلی پاک خواهد شد.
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
                    onClick={() => archiveRevenueMutation.mutate(archivePeriodName)}
                    disabled={!archivePeriodName.trim() || archiveRevenueMutation.isPending}
                  >
                    {archiveRevenueMutation.isPending ? "در حال آرشیو..." : "آرشیو کن"}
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
                <DialogTitle>تاریخچه آرشیو عواید متفرقه</DialogTitle>
              </DialogHeader>
              <div className="max-h-96 overflow-y-auto">
                {archivedRevenues.length === 0 ? (
                  <p className="text-center py-8 text-muted-foreground">هیچ آرشیوی یافت نشد</p>
                ) : (
                  <div className="space-y-4">
                    {Object.entries(
                      archivedRevenues.reduce((groups: any, revenue: any) => {
                        const period = revenue.archivePeriod || 'نامشخص'
                        if (!groups[period]) groups[period] = []
                        groups[period].push(revenue)
                        return groups
                      }, {})
                    ).map(([period, periodRevenues]: [string, any]) => (
                      <div key={period} className="border rounded p-4">
                        <h4 className="font-semibold mb-2">{period}</h4>
                        <p className="text-sm text-muted-foreground">
                          {periodRevenues.length} مورد - 
                          مجموع دالری: {formatCurrency(periodRevenues.reduce((sum: number, rev: any) => sum + Number(rev.monthlyRentDollar || 0) + Number(rev.payableDollar || 0), 0).toString(), 'USD')} -
                          مجموع افغانی: {formatCurrency(periodRevenues.reduce((sum: number, rev: any) => sum + Number(rev.monthlyRentAfghani || 0) + Number(rev.payableAfghani || 0), 0).toString(), 'AFN')}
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
        title={`فهرست عواید متفرقه (${filteredRevenues.length})`}
        data={filteredRevenues}
        columns={columns}
        loading={isLoading}
        enableQuickEdit={true}
        onAdd={() => {
          setEditingItem(null)
          form.reset({
            date: "",
            tenantName: "",
            shopNumber: "",
            currency: "USD",
            monthlyRentDollar: "0",
            monthlyRentAfghani: "0",
            payableDollar: "0",
            payableAfghani: "0",
            contractDue: "",
            details: "",
            monthlyPaymentDueDollar: "0",
            monthlyPaymentDueAfghani: "0",
            startDate: "",
            endDate: "",
            remaining: "0",
          });
          setIsDialogOpen(true)
        }}
        onEdit={handleEdit}
        onDelete={handleDelete}
        onExport={handleExport}
        onBulkEdit={(items) => {
          if (items.length === 1) {
            handleEdit(items[0])
          } else {
            alert(`انتخاب شده: ${items.length} مورد برای ویرایش`)
          }
        }}
        onBulkDelete={(items) => {
          if (confirm(`آیا مطمئن هستید که می‌خواهید ${items.length} مورد از عواید متفرقه را حذف کنید؟`)) {
            items.forEach(item => deleteRevenueMutation.mutate(item.id))
          }
        }}
      />

      <FormDialog
        title={editingItem ? "ویرایش عواید متفرقه" : "افزودن عواید متفرقه جدید"}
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
                      <Input {...field} placeholder="1404/06/25" />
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
                    <FormLabel>اسم مستاجر *</FormLabel>
                    <FormControl>
                      <Input {...field} placeholder="نام مستاجر" />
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
                      <Input {...field} placeholder="21" />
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
                        <SelectItem value="USD">دالری (USD)</SelectItem>
                        <SelectItem value="AFN">افغانی (AFN)</SelectItem>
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
                        <Input {...field} type="number" placeholder="300" />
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
                        <Input {...field} type="number" placeholder="25500" />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              )}

              {/* Conditional payable field based on currency */}
              {selectedCurrency === "USD" && (
                <FormField
                  control={form.control}
                  name="payableDollar"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>قابل پرداخت دالری</FormLabel>
                      <FormControl>
                        <Input {...field} type="number" placeholder="300" />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              )}

              {selectedCurrency === "AFN" && (
                <FormField
                  control={form.control}
                  name="payableAfghani"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>قابل پرداخت افغانی</FormLabel>
                      <FormControl>
                        <Input {...field} type="number" placeholder="25500" />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              )}

              <FormField
                control={form.control}
                name="contractDue"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>معیاد قرار داد</FormLabel>
                    <FormControl>
                      <Input {...field} placeholder="1405/06/25" />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="startDate"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>تاریخ شروع</FormLabel>
                    <FormControl>
                      <Input {...field} placeholder="1404/06/25" />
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
                      <Input {...field} placeholder="1405/06/25" />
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
                    <Textarea {...field} placeholder="جزئیات اضافی..." />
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