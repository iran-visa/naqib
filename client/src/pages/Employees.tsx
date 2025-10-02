import { useState } from "react"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form"
import { DataTable } from "@/components/DataTable"
import { FormDialog } from "@/components/FormDialog"
import { insertEmployeeSchema, type InsertEmployee, type Employee } from "@shared/schema"
import { formatCurrency, exportToExcel } from "@/lib/exportUtils"
import { useToast } from "@/hooks/use-toast"
import { Search } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Plus, Pencil, Trash2, FileSpreadsheet } from "lucide-react"
import { useCurrency } from "@/components/CurrencyProvider"
import { PageHeader } from "@/components/PageHeader"

export default function Employees() {
  const queryClient = useQueryClient()
  const { toast } = useToast()
  const [searchTerm, setSearchTerm] = useState("")

  // Fetch employees from backend
  const { data: employees = [], isLoading, error } = useQuery({
    queryKey: ['employees'],
    queryFn: async (): Promise<Employee[]> => {
      const response = await fetch('/api/employees')
      if (!response.ok) {
        throw new Error('Network response was not ok')
      }
      return response.json()
    }
  })

  // Filter data based on search term
  const filteredEmployees = employees.filter(employee => 
    employee.name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
    employee.position?.toLowerCase().includes(searchTerm.toLowerCase()) ||
    employee.phone?.toLowerCase().includes(searchTerm.toLowerCase())
  )

  // Calculate totals
  const totals = employees.reduce((acc, employee) => {
    acc.totalMonthlySalary += Number(employee.monthlySalaryAfghani || 0)
    acc.totalUsedAmount += Number(employee.usedAmountAfghani || 0)
    acc.totalRemaining += Number(employee.remainingAfghani || 0)
    acc.totalGeneralRevenueDed += Number(employee.generalRevenueDeductionAfghani || 0)
    acc.totalShareholderDed += Number(employee.shareholderDeductionAfghani || 0)
    return acc
  }, {
    totalMonthlySalary: 0,
    totalUsedAmount: 0,
    totalRemaining: 0,
    totalGeneralRevenueDed: 0,
    totalShareholderDed: 0
  })

  const [isDialogOpen, setIsDialogOpen] = useState(false)
  const [editingItem, setEditingItem] = useState<Employee | null>(null)

  const form = useForm<InsertEmployee>({
    resolver: zodResolver(insertEmployeeSchema),
    defaultValues: {
      name: "",
      phone: "",
      position: "",
      monthlySalaryAfghani: "",
      date: "",
      summary: "",
      details: "",
      receipt: "",
      usedBy: "",
      usedAmountAfghani: "",
      generalRevenueDeductionAfghani: "",
      shareholderDeductionAfghani: "",
      notes: "",
      remainingAfghani: "",
    },
  })

  // Create employee mutation
  const createEmployeeMutation = useMutation({
    mutationFn: async (data: InsertEmployee): Promise<Employee> => {
      const response = await fetch('/api/employees', {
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
      queryClient.invalidateQueries({ queryKey: ['employees'] })
      queryClient.invalidateQueries({ queryKey: ['/api/dashboard-stats'] })
      toast({ title: "کارمند با موفقیت اضافه شد" })
      form.reset()
      setIsDialogOpen(false)
    },
    onError: () => {
      toast({ title: "خطا در اضافه کردن کارمند", variant: "destructive" })
    }
  })

  // Update employee mutation
  const updateEmployeeMutation = useMutation({
    mutationFn: async ({ id, data }: { id: string; data: Partial<InsertEmployee> }): Promise<Employee> => {
      const response = await fetch(`/api/employees/${id}`, {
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
      queryClient.invalidateQueries({ queryKey: ['employees'] })
      queryClient.invalidateQueries({ queryKey: ['/api/dashboard-stats'] })
      toast({ title: "کارمند با موفقیت ویرایش شد" })
      form.reset()
      setIsDialogOpen(false)
      setEditingItem(null)
    },
    onError: () => {
      toast({ title: "خطا در ویرایش کارمند", variant: "destructive" })
    }
  })

  // Delete employee mutation
  const deleteEmployeeMutation = useMutation({
    mutationFn: async (id: string): Promise<void> => {
      const response = await fetch(`/api/employees/${id}`, {
        method: 'DELETE',
      })
      if (!response.ok) {
        throw new Error('Network response was not ok')
      }
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['employees'] })
      queryClient.invalidateQueries({ queryKey: ['/api/dashboard-stats'] })
      toast({ title: "کارمند با موفقیت حذف شد" })
    },
    onError: () => {
      toast({ title: "خطا در حذف کارمند", variant: "destructive" })
    }
  })

  const onSubmit = (data: InsertEmployee) => {
    if (editingItem) {
      updateEmployeeMutation.mutate({ id: editingItem.id, data })
    } else {
      createEmployeeMutation.mutate(data)
    }
  }

  const handleEdit = (item: Employee) => {
    setEditingItem(item)
    form.reset({
      name: item.name || "",
      phone: item.phone || "",
      position: item.position || "",
      monthlySalaryAfghani: item.monthlySalaryAfghani || "",
      date: item.date || "",
      summary: item.summary || "",
      details: item.details || "",
      receipt: item.receipt || "",
      usedBy: item.usedBy || "",
      usedAmountAfghani: item.usedAmountAfghani || "",
      generalRevenueDeductionAfghani: item.generalRevenueDeductionAfghani || "",
      shareholderDeductionAfghani: item.shareholderDeductionAfghani || "",
      notes: item.notes || "",
      remainingAfghani: item.remainingAfghani || "",
    })
    setIsDialogOpen(true)
  }

  const handleDelete = (item: Employee) => {
    if (confirm(`آیا مطمئن هستید که می‌خواهید کارمند "${item.name}" را حذف کنید؟`)) {
      deleteEmployeeMutation.mutate(item.id)
    }
  }

  const handleExport = () => {
    const exportData = filteredEmployees.map((item, index) => ({
      "شماره": index + 1,
      "نام کارمند": item.name,
      "شماره موبایل": item.phone || "-",
      "وظیفه": item.position,
      "معاش ماهوار افغانی": item.monthlySalaryAfghani || "-",
      "تاریخ": item.date || "-",
      "خلاصه": item.summary || "-",
      "تفصیلات": item.details || "-",
    }))

    exportToExcel(exportData, "employees", "کارمندان")
  }

  const columns = [
    { key: "name", title: "اسم کارمند" },
    { key: "phone", title: "شماره موبایل" },
    { key: "position", title: "وظیفه" },
    { 
      key: "monthlySalaryAfghani", 
      title: "معاش ماهوار (؋)",
      render: (value: string) => value ? formatCurrency(value, 'AFN') : "-"
    },
    { key: "date", title: "تاریخ" },
    { key: "summary", title: "خلاصه" },
  ]

  const headerActions = [
    { label: "صادرات اکسل", icon: FileSpreadsheet, onClick: handleExport, variant: "outline" as const },
    { label: "افزودن کارمند", icon: Plus, onClick: () => {
        setEditingItem(null)
        form.reset()
        setIsDialogOpen(true)
      }
    },
  ];

  if (isLoading) {
    return (
      <div className="space-y-0">
        <PageHeader 
          title="مدیریت کارمندان"
          description="اطلاعات کارمندان مرکز تجارتی المدینه"
          actions={headerActions}
        />

        <div className="p-6 space-y-6">
          <div className="flex items-center justify-center h-40">
            <span>در حال بارگذاری...</span>
          </div>
        </div>
      </div>
    )
  }

  if (error) {
    return (
      <div className="space-y-0">
        <PageHeader 
          title="مدیریت کارمندان"
          description="اطلاعات کارمندان مرکز تجارتی المدینه"
          actions={headerActions}
        />

        <div className="p-6 space-y-6">
          <div className="flex items-center justify-center h-40">
            <span className="text-red-500">خطا در بارگذاری داده‌ها</span>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="space-y-0">
      <PageHeader 
        title="مدیریت کارمندان"
        description="اطلاعات کارمندان مرکز تجارتی المدینه"
        actions={headerActions}
      />

      <div className="p-6 space-y-6">
        {/* Search Box */}
        <div className="flex items-center gap-2 w-full max-w-md">
          <Search className="h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="جستجو بر اساس نام، وظیفه یا شماره موبایل..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="flex-1"
          />
        </div>

        <DataTable
          title={`فهرست کارمندان (${filteredEmployees.length})`}
          data={filteredEmployees}
          columns={columns}
          onAdd={() => {
            setEditingItem(null)
            form.reset()
            setIsDialogOpen(true)
          }}
          onEdit={handleEdit}
          onDelete={handleDelete}
          onExport={handleExport}
          totals={totals}
        />

        <FormDialog
          title={editingItem ? "ویرایش کارمند" : "افزودن کارمند جدید"}
          trigger={<div />}
          open={isDialogOpen}
          onOpenChange={setIsDialogOpen}
        >
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <FormField
                  control={form.control}
                  name="name"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>اسم کارمند *</FormLabel>
                      <FormControl>
                        <Input 
                          {...field} 
                          placeholder="نام کامل کارمند"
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
                  name="position"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>وظیفه *</FormLabel>
                      <FormControl>
                        <Input 
                          {...field} 
                          placeholder="سمت کاری"
                          value={field.value || ""}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="monthlySalaryAfghani"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>معاش ماهوار افغانی</FormLabel>
                      <FormControl>
                        <Input 
                          {...field} 
                          type="number"
                          placeholder="25000"
                          value={field.value || ""}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="date"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>تاریخ</FormLabel>
                      <FormControl>
                        <Input 
                          {...field} 
                          placeholder="1404/06/11"
                          value={field.value || ""}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>

              <FormField
                control={form.control}
                name="summary"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>خلاصه</FormLabel>
                    <FormControl>
                      <Input 
                        {...field} 
                        placeholder="خلاصه مختصر..."
                        value={field.value || ""}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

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
                >
                  لغو
                </Button>
                <Button 
                  type="submit"
                  disabled={createEmployeeMutation.isPending || updateEmployeeMutation.isPending}
                >
                  {editingItem ? "ویرایش" : "افزودن"}
                </Button>
              </div>
            </form>
          </Form>
        </FormDialog>
      </div>
    </div>
  )
}