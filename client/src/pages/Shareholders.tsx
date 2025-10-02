import { useState } from "react"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form"
import { DataTable } from "@/components/DataTable"
import { FormDialog } from "@/components/FormDialog"
import { Plus, FileSpreadsheet, Eye, Printer } from "lucide-react"
import { insertShareholderSchema, type InsertShareholder, type Shareholder } from "@shared/schema"
import { formatCurrency, exportToExcel } from "@/lib/exportUtils"
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query"
import { useToast } from "@/hooks/use-toast"
import { PageHeader } from "@/components/PageHeader"


export default function Shareholders() {
  const { toast } = useToast()
  const queryClient = useQueryClient()

  // Fetch shareholders from API
  const { data: shareholders = [], isLoading, error } = useQuery<Shareholder[]>({
    queryKey: ['/api/shareholders'],
    queryFn: async (): Promise<Shareholder[]> => {
      const response = await fetch('/api/shareholders')
      if (!response.ok) throw new Error('Network response was not ok')
      return response.json()
    }
  })

  const [isDialogOpen, setIsDialogOpen] = useState(false)
  const [editingItem, setEditingItem] = useState<any>(null)

  const form = useForm<InsertShareholder>({
    resolver: zodResolver(insertShareholderSchema),
    defaultValues: {
      name: "",
      sharePercentage: "",
      recipient: "",
      dollarAmount: "",
      afghaniAmount: "",
      date: "",
      details: "",
    },
  })

  // Create shareholder mutation
  const createMutation = useMutation({
    mutationFn: async (data: InsertShareholder): Promise<Shareholder> => {
      const response = await fetch('/api/shareholders', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      })
      if (!response.ok) throw new Error('Network response was not ok')
      return response.json()
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['/api/shareholders'] })
      queryClient.invalidateQueries({ queryKey: ['/api/dashboard-stats'] })
      toast({ title: "سهم‌دار با موفقیت اضافه شد" })
      form.reset()
      setIsDialogOpen(false)
      setEditingItem(null)
    },
    onError: () => {
      toast({ title: "خطا در افزودن سهم‌دار", variant: "destructive" })
    }
  })

  // Update shareholder mutation
  const updateMutation = useMutation({
    mutationFn: async ({ id, data }: { id: string, data: Partial<InsertShareholder> }): Promise<Shareholder> => {
      const response = await fetch(`/api/shareholders/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      })
      if (!response.ok) throw new Error('Network response was not ok')
      return response.json()
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['/api/shareholders'] })
      queryClient.invalidateQueries({ queryKey: ['/api/dashboard-stats'] })
      toast({ title: "سهم‌دار با موفقیت ویرایش شد" })
      form.reset()
      setIsDialogOpen(false)
      setEditingItem(null)
    },
    onError: () => {
      toast({ title: "خطا در ویرایش سهم‌دار", variant: "destructive" })
    }
  })

  // Delete shareholder mutation
  const deleteMutation = useMutation({
    mutationFn: async (id: string): Promise<void> => {
      const response = await fetch(`/api/shareholders/${id}`, {
        method: 'DELETE',
      })
      if (!response.ok) throw new Error('Network response was not ok')
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['/api/shareholders'] })
      queryClient.invalidateQueries({ queryKey: ['/api/dashboard-stats'] })
      toast({ title: "سهم‌دار با موفقیت حذف شد" })
    },
    onError: () => {
      toast({ title: "خطا در حذف سهم‌دار", variant: "destructive" })
    }
  })

  const onSubmit = (data: InsertShareholder) => {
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

  const handleDelete = (item: Shareholder) => {
    if (confirm(`آیا مطمئن هستید که می‌خواهید سهم‌دار "${item.name}" را حذف کنید؟`)) {
      deleteMutation.mutate(item.id)
    }
  }

  const handleExport = () => {
    const exportData = shareholders.map((item, index) => ({
      "شماره": index + 1,
      "اسم سهم‌دار": item.name,
      "فیصدی سهم": `${item.sharePercentage}%`,
      "شخص دریافت کننده": item.recipient,
      "مبلغ دالری": item.dollarAmount || "-",
      "مبلغ افغانی": item.afghaniAmount || "-",
      "تاریخ": item.date || "-",
      "تفصیلات": item.details || "-",
    }))

    exportToExcel(exportData, "shareholders", "سهم‌داران")
  }

  const columns = [
    { key: "name", title: "اسم سهم‌دار" },
    { 
      key: "sharePercentage", 
      title: "فیصدی سهم",
      render: (value: string) => value ? `${value}%` : "-"
    },
    { key: "recipient", title: "شخص دریافت کننده" },
    { 
      key: "dollarAmount", 
      title: "مبلغ دالری",
      render: (value: string) => value ? formatCurrency(value, 'USD') : "-"
    },
    { 
      key: "afghaniAmount", 
      title: "مبلغ افغانی", 
      render: (value: string) => value ? formatCurrency(value, 'AFN') : "-"
    },
    { key: "date", title: "تاریخ" },
    { key: "details", title: "تفصیلات" },
  ]

  return (
    <div className="p-6 space-y-6">
      <PageHeader 
        title="مدیریت سهم‌داران"
        description="اطلاعات سهم‌داران مرکز تجارتی المدینه"
        actions={
          <>
            <Button onClick={() => {
              setEditingItem(null)
              form.reset()
              setIsDialogOpen(true)
            }}>
              <Plus className="h-4 w-4 mr-2" />
              افزودن سهم‌دار
            </Button>
            <Button onClick={handleExport} variant="outline" disabled={shareholders.length === 0 || isLoading}>
              <FileSpreadsheet className="h-4 w-4 mr-2" />
              صادرات اکسل
            </Button>
          </>
        }
      />

      <DataTable
        title="فهرست سهم‌داران"
        data={shareholders}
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

      <FormDialog
        title={editingItem ? "ویرایش سهم‌دار" : "افزودن سهم‌دار جدید"}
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
                    <FormLabel>اسم سهم‌دار *</FormLabel>
                    <FormControl>
                      <Input 
                        {...field} 
                        placeholder="نام کامل سهم‌دار را وارد کنید"
                        data-testid="input-shareholder-name"
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="sharePercentage"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>فیصدی سهم *</FormLabel>
                    <FormControl>
                      <Input 
                        {...field} 
                        placeholder="مثال: 20"
                        data-testid="input-share-percentage"
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="recipient"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>شخص دریافت کننده</FormLabel>
                    <FormControl>
                      <Input 
                        {...field} 
                        placeholder="نام شخص دریافت کننده"
                        data-testid="input-recipient"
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
                        data-testid="input-date"
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="dollarAmount"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>مبلغ دالری</FormLabel>
                    <FormControl>
                      <Input 
                        {...field} 
                        type="number"
                        placeholder="0.00"
                        data-testid="input-dollar-amount"
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="afghaniAmount"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>مبلغ افغانی</FormLabel>
                    <FormControl>
                      <Input 
                        {...field} 
                        type="number"
                        placeholder="0.00"
                        data-testid="input-afghani-amount"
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