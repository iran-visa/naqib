import { useState } from "react"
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
import { insertCleaningServiceSchema, type InsertCleaningService, type CleaningService } from "@shared/schema"
import { formatCurrency, exportToExcel } from "@/lib/exportUtils"
import { printTable } from "@/lib/printUtils"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { Archive, History } from "lucide-react"
import { useToast } from "@/hooks/use-toast"

export default function CleaningServices() {
  const queryClient = useQueryClient()
  const { toast } = useToast()

  // Fetch cleaning services from backend
  const { data: services = [], isLoading, error } = useQuery({
    queryKey: ['cleaning-services'],
    queryFn: async (): Promise<CleaningService[]> => {
      const response = await fetch('/api/cleaning-services')
      if (!response.ok) {
        throw new Error('Network response was not ok')
      }
      return response.json()
    }
  })

  // Create cleaning service mutation
  const createServiceMutation = useMutation({
    mutationFn: async (data: InsertCleaningService): Promise<CleaningService> => {
      const response = await fetch('/api/cleaning-services', {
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
      queryClient.invalidateQueries({ queryKey: ['cleaning-services'] })
    },
  })

  // Update cleaning service mutation
  const updateServiceMutation = useMutation({
    mutationFn: async ({ id, data }: { id: string; data: Partial<InsertCleaningService> }): Promise<CleaningService> => {
      const response = await fetch(`/api/cleaning-services/${id}`, {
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
      queryClient.invalidateQueries({ queryKey: ['cleaning-services'] })
    },
  })

  // Delete cleaning service mutation
  const deleteServiceMutation = useMutation({
    mutationFn: async (id: string): Promise<void> => {
      const response = await fetch(`/api/cleaning-services/${id}`, {
        method: 'DELETE',
      })
      if (!response.ok) {
        throw new Error('Network response was not ok')
      }
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['cleaning-services'] })
    },
  })

  // Fetch archived cleaning services
  const { data: archivedServices = [] } = useQuery({
    queryKey: ['archived-cleaning-services'],
    queryFn: async () => {
      const response = await fetch('/api/archived-cleaning-services')
      if (!response.ok) {
        throw new Error('Network response was not ok')
      }
      return response.json()
    }
  })

  // Archive cleaning services mutation
  const archiveServicesMutation = useMutation({
    mutationFn: async (periodName: string) => {
      try {
        const response = await fetch("/api/archive-cleaning-services", {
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
      queryClient.invalidateQueries({ queryKey: ["cleaning-services"] });
      queryClient.invalidateQueries({ queryKey: ["archived-cleaning-services"] });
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
  const [editingItem, setEditingItem] = useState<CleaningService | null>(null)
  const [searchTerm, setSearchTerm] = useState("")
  const [isArchiveDialogOpen, setIsArchiveDialogOpen] = useState(false)
  const [archivePeriodName, setArchivePeriodName] = useState("")
  const [isHistoryDialogOpen, setIsHistoryDialogOpen] = useState(false)

  const form = useForm<InsertCleaningService>({
    resolver: zodResolver(insertCleaningServiceSchema),
    defaultValues: {
      tenantName: "",
      shopNumber: "",
      serviceMonths: "",
      currency: "AFN",
      totalAmountAfghani: "",
      totalAmountDollar: "",
      details: "",
      remainingAfghani: "",
      remainingDollar: "",
    },
  })

  // Watch the currency field to conditionally show appropriate fields
  const selectedCurrency = useWatch({
    control: form.control,
    name: "currency",
    defaultValue: "AFN"
  })

  const onSubmit = (data: InsertCleaningService) => {
    console.log("افزودن خدمات صفایی:", data)

    if (editingItem) {
      updateServiceMutation.mutate(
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
      createServiceMutation.mutate(data, {
        onSuccess: () => {
          form.reset()
          setIsDialogOpen(false)
        }
      })
    }
  }

  const handleEdit = (item: CleaningService) => {
    setEditingItem(item)
    form.reset({
      tenantName: item.tenantName || "",
      shopNumber: item.shopNumber || "",
      currency: (item.currency as "USD" | "AFN") || "AFN",
      serviceMonths: item.serviceMonths || "",
      totalAmountAfghani: item.totalAmountAfghani || "",
      totalAmountDollar: item.totalAmountDollar || "",
      details: item.details || "",
      remainingAfghani: item.remainingAfghani || "",
      remainingDollar: item.remainingDollar || "",
    })
    setIsDialogOpen(true)
  }

  const handleDelete = (item: CleaningService) => {
    console.log("حذف خدمات صفایی:", item.tenantName)
    deleteServiceMutation.mutate(item.id)
  }

  const handleExport = () => {
    const exportData = services.map((item, index) => ({
      "شماره": index + 1,
      "اسم مستاجر": item.tenantName,
      "نمبر دکان": item.shopNumber,
      "مدت خدمات": item.serviceMonths,
      "مبلغ کل": item.currency === "USD" ? item.totalAmountDollar : item.totalAmountAfghani,
      "تفصیلات": item.details || "-",
    }))

    exportToExcel(exportData, "cleaning-services", "خدمات صفایی")
  }

  const columns = [
    { key: "tenantName", title: "اسم مستاجر" },
    { key: "shopNumber", title: "نمبر دکان" },
    { key: "serviceMonths", title: "مدت خدمات" },
    { 
      key: "totalAmount", 
      title: "مبلغ کل",
      render: (value: string, row: CleaningService) => {
        const currency = (row.currency as "USD" | "AFN") || "AFN"
        const amount = currency === "USD" ? row.totalAmountDollar : row.totalAmountAfghani
        return amount ? formatCurrency(amount, currency) : "-"
      }
    },
    { 
      key: "currency", 
      title: "ارز",
      render: (value: string) => value === "USD" ? "دالری" : "افغانی"
    },
    { key: "details", title: "تفصیلات" },
  ]

  // Filter data based on search term
  const filteredServices = services.filter(service => 
    service.tenantName?.toLowerCase().includes(searchTerm.toLowerCase()) ||
    service.shopNumber?.toLowerCase().includes(searchTerm.toLowerCase())
  )

  // Calculate totals
  const totals = services.reduce((acc, service) => {
    acc.totalAmount += Number(service.totalAmountAfghani || 0)
    acc.totalRemaining += Number(service.remainingAfghani || 0)
    return acc
  }, {
    totalAmount: 0,
    totalRemaining: 0
  })

  return (
    <div className="p-6 space-y-6">
      <div>
        <h1 className="text-3xl font-bold">خدمات صفایی</h1>
        <p className="text-muted-foreground">
          مدیریت خدمات صفایی مستاجرین
        </p>
      </div>

      {/* Totals Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="bg-card text-card-foreground p-4 rounded-lg border">
          <h3 className="text-sm font-medium text-muted-foreground">مجموع خدمات صفایی (؋)</h3>
          <p className="text-2xl font-bold text-blue-600">{formatCurrency(totals.totalAmount.toString(), 'AFN')}</p>
        </div>
        <div className="bg-card text-card-foreground p-4 rounded-lg border">
          <h3 className="text-sm font-medium text-muted-foreground">مجموع باقیمانده (؋)</h3>
          <p className="text-2xl font-bold text-green-600">{formatCurrency(totals.totalRemaining.toString(), 'AFN')}</p>
        </div>
      </div>

      {/* Search Box and Action Buttons */}
      <div className="flex justify-between items-center mb-4">
        <Input
          placeholder="جستجو بر اساس نام مستاجر یا نمبر دکان..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="max-w-sm"
        />
        <div className="flex gap-2">
          <ArchiveTransferDialog />
          
          {/* Archive Current Period Button */}
          <Dialog open={isArchiveDialogOpen} onOpenChange={setIsArchiveDialogOpen}>
            <DialogTrigger asChild>
              <Button variant="outline" data-testid="button-archive-current-period">
                <Archive className="mr-2 h-4 w-4" />
                آرشیو دوره جاری
              </Button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-[425px]" dir="rtl">
              <DialogHeader>
                <DialogTitle>آرشیو دوره جاری خدمات صفایی</DialogTitle>
              </DialogHeader>
              <div className="grid gap-4 py-4">
                <div className="grid grid-cols-4 items-center gap-4">
                  <label htmlFor="archivePeriod" className="text-right">
                    نام دوره
                  </label>
                  <Input
                    id="archivePeriod"
                    value={archivePeriodName}
                    onChange={(e) => setArchivePeriodName(e.target.value)}
                    placeholder="مثال: 1403-06"
                    className="col-span-3"
                    data-testid="input-archive-period-name"
                  />
                </div>
              </div>
              <div className="flex gap-2 justify-end">
                <Button
                  variant="outline"
                  onClick={() => {
                    setIsArchiveDialogOpen(false);
                    setArchivePeriodName("");
                  }}
                  data-testid="button-cancel-archive"
                >
                  لغو
                </Button>
                <Button
                  onClick={() => {
                    if (archivePeriodName.trim()) {
                      archiveServicesMutation.mutate(archivePeriodName.trim());
                    }
                  }}
                  disabled={archiveServicesMutation.isPending || !archivePeriodName.trim()}
                  data-testid="button-confirm-archive-period"
                >
                  آرشیو کردن
                </Button>
              </div>
            </DialogContent>
          </Dialog>

          {/* History Button */}
          <Dialog open={isHistoryDialogOpen} onOpenChange={setIsHistoryDialogOpen}>
            <DialogTrigger asChild>
              <Button variant="outline" data-testid="button-history">
                <History className="mr-2 h-4 w-4" />
                تاریخچه آرشیو
              </Button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-[800px]" dir="rtl">
              <DialogHeader>
                <DialogTitle>تاریخچه آرشیو خدمات صفایی</DialogTitle>
              </DialogHeader>
              <div className="max-h-96 overflow-y-auto">
                {archivedServices.length > 0 ? (
                  <div className="space-y-4">
                    {archivedServices.map((service: any, index: number) => (
                      <div key={service.id} className="border rounded-lg p-4">
                        <div className="grid grid-cols-2 md:grid-cols-3 gap-2 text-sm">
                          <div><strong>دوره:</strong> {service.archivePeriod}</div>
                          <div><strong>مستاجر:</strong> {service.tenantName}</div>
                          <div><strong>دکان:</strong> {service.shopNumber}</div>
                          <div><strong>مدت خدمات:</strong> {service.serviceMonths || "-"}</div>
                          <div><strong>مبلغ:</strong> {service.currency === "USD" ? service.totalAmountDollar : service.totalAmountAfghani} {service.currency === "USD" ? "دالر" : "افغانی"}</div>
                          <div><strong>تاریخ آرشیو:</strong> {service.archivedAt ? new Date(service.archivedAt).toLocaleDateString('fa-IR') : "-"}</div>
                        </div>
                        {service.details && (
                          <div className="mt-2 text-sm text-muted-foreground">
                            <strong>تفصیلات:</strong> {service.details}
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="text-center py-8 text-muted-foreground">
                    هیچ داده آرشیو شده‌ای یافت نشد
                  </div>
                )}
              </div>
            </DialogContent>
          </Dialog>

          <Button onClick={handleExport} variant="outline">
            خروجی اکسل
          </Button>
        </div>
      </div>


      <DataTable
        title="فهرست خدمات صفایی"
        data={filteredServices}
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
        title={editingItem ? "ویرایش خدمات صفایی" : "افزودن خدمات صفایی جدید"}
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
                name="serviceMonths"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>مدت خدمات</FormLabel>
                    <FormControl>
                      <Input 
                        {...field} 
                        placeholder="6 ماه"
                        data-testid="input-service-months"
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

              {/* Conditional amount field based on currency */}
              {selectedCurrency === "AFN" && (
                <FormField
                  control={form.control}
                  name="totalAmountAfghani"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>مبلغ کل (افغانی)</FormLabel>
                      <FormControl>
                        <Input 
                          {...field} 
                          type="number"
                          placeholder="1800"
                          data-testid="input-total-amount"
                          value={field.value || ""}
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
                      <FormLabel>مبلغ کل (دالری)</FormLabel>
                      <FormControl>
                        <Input 
                          {...field} 
                          type="number"
                          placeholder="22"
                          data-testid="input-total-amount-dollar"
                          value={field.value || ""}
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
                data-testid="button-submit"
              >
                {editingItem ? "ویرایش" : "افزودن"}
              </Button>
            </div>
          </form>
        </Form>
      </FormDialog>
    </div>
  )
}