
import { useState, useEffect } from 'react'
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Textarea } from '@/components/ui/textarea'
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form'
import { DataTable } from '@/components/DataTable'
import { Plus, Eye, Edit, Trash2, Receipt, DollarSign, FileSpreadsheet, Printer } from 'lucide-react'
import { useToast } from '@/hooks/use-toast'
import { useCurrency } from '@/components/CurrencyProvider'
import { formatCurrency, exportToExcel } from '@/lib/exportUtils'
import { printTable } from '@/lib/printUtils'
import { PageHeader } from '@/components/PageHeader'
import type { Receipts, InsertReceipts, CustomerBalance, Employee } from '@shared/schema'

const receiptSchema = z.object({
  receiptNumber: z.string().min(1, 'شماره رسید الزامی است'),
  date: z.string().min(1, 'تاریخ الزامی است'),
  tenantName: z.string().min(1, 'نام مستاجر الزامی است'),
  shopNumber: z.string().optional(),
  paymentType: z.string().min(1, 'نوع پرداخت الزامی است'),
  amountPaid: z.string().min(1, 'مبلغ پرداخت الزامی است'),
  currency: z.enum(['USD', 'AFN']),
  description: z.string().optional(),
  customerBalanceId: z.string().optional(),
})

type ReceiptFormValues = z.infer<typeof receiptSchema>

export default function Receipts() {
  const [isDialogOpen, setIsDialogOpen] = useState(false)
  const [editingItem, setEditingItem] = useState<Receipts | null>(null)
  const [selectedEmployee, setSelectedEmployee] = useState<string>('all')
  const [selectedCustomer, setSelectedCustomer] = useState<string>('all')
  const [isSubmitting, setIsSubmitting] = useState(false)
  const queryClient = useQueryClient()
  const { toast } = useToast()
  const { selectedCurrency, formatCurrencyDisplay } = useCurrency()

  const form = useForm<ReceiptFormValues>({
    resolver: zodResolver(receiptSchema),
    defaultValues: {
      receiptNumber: '',
      date: new Date().toLocaleDateString('fa-IR'),
      tenantName: '',
      shopNumber: '',
      paymentType: 'rent',
      amountPaid: '',
      currency: selectedCurrency,
      description: '',
      customerBalanceId: '',
    },
  })

  // Watch tenant name to auto-fill customer balance info
  const watchedTenantName = form.watch("tenantName")

  // Fetch receipts
  const { data: receipts = [], isLoading: receiptsLoading } = useQuery<Receipts[]>({
    queryKey: ['receipts'],
    queryFn: async () => {
      const response = await fetch('/api/receipts')
      if (!response.ok) throw new Error('Network response was not ok')
      return response.json()
    },
  })

  // Fetch customer balances
  const { data: customers = [] } = useQuery<CustomerBalance[]>({
    queryKey: ['customer-balances'],
    queryFn: async () => {
      const response = await fetch('/api/customer-balances')
      if (!response.ok) throw new Error('Network response was not ok')
      return response.json()
    },
  })

  // Fetch employees
  const { data: employees = [] } = useQuery<Employee[]>({
    queryKey: ['employees'],
    queryFn: async () => {
      const response = await fetch('/api/employees')
      if (!response.ok) throw new Error('Network response was not ok')
      return response.json()
    },
  })

  // Auto-fill customer balance when tenant name is selected
  useEffect(() => {
    if (watchedTenantName) {
      const customer = customers.find(c => 
        c.tenantName?.toLowerCase() === watchedTenantName.toLowerCase()
      )
      if (customer) {
        form.setValue('customerBalanceId', customer.id)
      }
    }
  }, [watchedTenantName, customers, form])

  // Create receipt mutation
  const createReceiptMutation = useMutation({
    mutationFn: async (data: InsertReceipts): Promise<Receipts> => {
      const response = await fetch('/api/receipts', {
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
      queryClient.invalidateQueries({ queryKey: ['receipts'] })
      queryClient.invalidateQueries({ queryKey: ['customer-balances'] })
      queryClient.invalidateQueries({ queryKey: ['/api/dashboard-stats'] })
      setIsDialogOpen(false)
      setEditingItem(null)
      form.reset({
        receiptNumber: '',
        date: new Date().toLocaleDateString('fa-IR'),
        tenantName: '',
        shopNumber: '',
        paymentType: 'rent',
        amountPaid: '',
        currency: selectedCurrency,
        description: '',
        customerBalanceId: '',
      })
      setIsSubmitting(false)
      toast({
        title: "موفق",
        description: "رسید با موفقیت اضافه شد",
      })
    },
    onError: (error) => {
      setIsSubmitting(false)
      toast({
        title: "خطا",
        description: "خطا در اضافه کردن رسید",
        variant: "destructive",
      })
    },
  })

  // Update receipt mutation
  const updateReceiptMutation = useMutation({
    mutationFn: async ({ id, data }: { id: string; data: Partial<InsertReceipts> }): Promise<Receipts> => {
      const response = await fetch(`/api/receipts/${id}`, {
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
      queryClient.invalidateQueries({ queryKey: ['receipts'] })
      queryClient.invalidateQueries({ queryKey: ['customer-balances'] })
      queryClient.invalidateQueries({ queryKey: ['/api/dashboard-stats'] })
      setIsDialogOpen(false)
      setEditingItem(null)
      form.reset()
      setIsSubmitting(false)
      toast({
        title: "موفق",
        description: "رسید با موفقیت ویرایش شد",
      })
    },
    onError: (error) => {
      setIsSubmitting(false)
      toast({
        title: "خطا",
        description: "خطا در ویرایش رسید",
        variant: "destructive",
      })
    },
  })

  // Delete receipt mutation
  const deleteReceiptMutation = useMutation({
    mutationFn: async (id: string): Promise<void> => {
      const response = await fetch(`/api/receipts/${id}`, {
        method: 'DELETE',
      })
      if (!response.ok) {
        throw new Error('Network response was not ok')
      }
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['receipts'] })
      queryClient.invalidateQueries({ queryKey: ['customer-balances'] })
      queryClient.invalidateQueries({ queryKey: ['/api/dashboard-stats'] })
      toast({
        title: "موفق",
        description: "رسید با موفقیت حذف شد",
      })
    },
    onError: (error) => {
      toast({
        title: "خطا",
        description: "خطا در حذف رسید",
        variant: "destructive",
      })
    },
  })

  // Filter receipts based on employee and customer
  const filteredReceipts = receipts.filter(receipt => {
    const employeeMatch = selectedEmployee === 'all' || employees.find(emp => emp.name === receipt.tenantName)?.id === selectedEmployee
    const customerMatch = selectedCustomer === 'all' || receipt.tenantName?.toLowerCase().includes(selectedCustomer.toLowerCase())
    return employeeMatch && customerMatch
  })

  // Get customers with outstanding balances
  const customersWithBalances = customers.filter(customer => {
    const balance = parseFloat(customer.totalBalance || "0")
    return Math.abs(balance) > 0.01 // Has meaningful balance
  })

  const onSubmit = (data: ReceiptFormValues) => {
    if (isSubmitting) return
    
    setIsSubmitting(true)
    
    if (editingItem) {
      updateReceiptMutation.mutate({ id: editingItem.id, data })
    } else {
      createReceiptMutation.mutate(data)
    }
  }

  const handleEdit = (receipt: Receipts) => {
    setEditingItem(receipt)
    form.reset({
      receiptNumber: receipt.receiptNumber,
      date: receipt.date,
      tenantName: receipt.tenantName,
      shopNumber: receipt.shopNumber || '',
      paymentType: receipt.paymentType,
      amountPaid: receipt.amountPaid.toString(),
      currency: receipt.currency as 'USD' | 'AFN',
      description: receipt.description || '',
      customerBalanceId: receipt.customerBalanceId || '',
    })
    setIsDialogOpen(true)
  }

  const handleDelete = (id: string) => {
    if (confirm('آیا از حذف این رسید مطمئن هستید؟')) {
      deleteReceiptMutation.mutate(id)
    }
  }

  const handleOpenDialog = () => {
    setEditingItem(null)
    form.reset({
      receiptNumber: '',
      date: new Date().toLocaleDateString('fa-IR'),
      tenantName: '',
      shopNumber: '',
      paymentType: 'rent',
      amountPaid: '',
      currency: selectedCurrency,
      description: '',
      customerBalanceId: '',
    })
    setIsDialogOpen(true)
  }

  const handleExport = () => {
    const exportData = filteredReceipts.map((item, index) => ({
      "شماره": index + 1,
      "شماره رسید": item.receiptNumber,
      "تاریخ": item.date,
      "نام مستاجر": item.tenantName,
      "نمبر دکان": item.shopNumber || "-",
      "نوع پرداخت": item.paymentType === 'rent' ? 'کرایه' : 
                      item.paymentType === 'electricity' ? 'برق' :
                      item.paymentType === 'cleaning' ? 'صفایی' : item.paymentType,
      "مبلغ پرداختی": formatCurrency(item.amountPaid.toString(), item.currency as 'USD' | 'AFN'),
      "توضیحات": item.description || "-",
    }))

    exportToExcel(exportData, "receipts", "رسیدات", true)
  }

  const handlePrint = () => {
    const printColumns = [
      { key: "receiptNumber", title: "شماره رسید" },
      { key: "date", title: "تاریخ" },
      { key: "tenantName", title: "نام مستاجر" },
      { key: "shopNumber", title: "نمبر دکان" },
      { key: "paymentType", title: "نوع پرداخت" },
      { 
        key: "amountPaid", 
        title: "مبلغ پرداختی",
        render: (value: string, row: any) => formatCurrency(value, row.currency)
      },
      { key: "description", title: "توضیحات" },
    ]

    printTable(filteredReceipts, "گزارش رسیدات", printColumns, true)
  }

  const columns = [
    {
      key: 'receiptNumber',
      title: 'شماره رسید',
    },
    {
      key: 'date',
      title: 'تاریخ',
    },
    {
      key: 'tenantName',
      title: 'مستاجر',
    },
    {
      key: 'shopNumber',
      title: 'نمبر دکان',
      render: (value: string) => value || '-'
    },
    {
      key: 'paymentType',
      title: 'نوع پرداخت',
      render: (value: string) => {
        switch(value) {
          case 'rent': return 'کرایه'
          case 'electricity': return 'برق'
          case 'cleaning': return 'صفایی'
          default: return value
        }
      }
    },
    {
      key: 'amountPaid',
      title: 'مبلغ',
      render: (value: string, row: any) => (
        <div className="flex items-center gap-1">
          <DollarSign className="h-4 w-4" />
          <span className="font-mono">
            {formatCurrency(value, row.currency)}
          </span>
        </div>
      ),
    },
    {
      key: 'description',
      title: 'توضیحات',
      render: (value: string) => value || '-'
    },
  ]

  return (
    <div className="space-y-0">
      <PageHeader 
        title="مدیریت رسیدات"
        description="ثبت و مدیریت رسیدات دریافتی از مشتریان"
        actions={
          <>
            <Button onClick={handleExport} variant="outline" disabled={filteredReceipts.length === 0}>
              <FileSpreadsheet className="h-4 w-4 mr-2" />
              صادرات اکسل
            </Button>
            <Button onClick={handlePrint} variant="outline" disabled={filteredReceipts.length === 0}>
              <Printer className="h-4 w-4 mr-2" />
              چاپ گزارش
            </Button>
            <Button onClick={handleOpenDialog}>
              <Plus className="h-4 w-4 mr-2" />
              افزودن رسید
            </Button>
          </>
        }
      />

      <div className="p-6 space-y-6">
        {/* Filters */}
        <Card>
          <CardHeader>
            <CardTitle>فیلترها</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div>
                <Label>فیلتر بر اساس کارمند</Label>
                <Select value={selectedEmployee} onValueChange={setSelectedEmployee}>
                  <SelectTrigger>
                    <SelectValue placeholder="همه کارمندان" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">همه کارمندان</SelectItem>
                    {employees.map((employee) => (
                      <SelectItem key={employee.id} value={employee.id}>
                        {employee.name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div>
                <Label>مشتریان با باقیات</Label>
                <Select value={selectedCustomer} onValueChange={setSelectedCustomer}>
                  <SelectTrigger>
                    <SelectValue placeholder="همه مشتریان" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">همه مشتریان</SelectItem>
                    {customersWithBalances.map((customer) => {
                      const balance = parseFloat(customer.totalBalance || "0")
                      return (
                        <SelectItem key={customer.id} value={customer.tenantName}>
                          {customer.tenantName} - باقیات: {formatCurrencyDisplay(Math.abs(balance).toString())}
                          {balance > 0 ? ' (بدهکار)' : balance < 0 ? ' (اعتبار)' : ''}
                        </SelectItem>
                      )
                    })}
                  </SelectContent>
                </Select>
              </div>

              <div>
                <Label>جستجوی مشتری</Label>
                <Input
                  placeholder="نام مشتری..."
                  value={selectedCustomer === 'all' ? '' : selectedCustomer}
                  onChange={(e) => setSelectedCustomer(e.target.value || 'all')}
                />
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Customer Balances Summary */}
        {customersWithBalances.length > 0 && (
          <Card>
            <CardHeader>
              <CardTitle>مشتریان با باقیات معوقه</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {customersWithBalances.slice(0, 6).map((customer) => {
                  const balance = parseFloat(customer.totalBalance || "0")
                  const customerReceipts = receipts.filter(r => 
                    r.tenantName?.toLowerCase() === customer.tenantName?.toLowerCase()
                  )
                  
                  return (
                    <div key={customer.id} className={`p-4 rounded-lg border ${
                      balance > 0 ? 'border-red-200 bg-red-50' :
                      balance < 0 ? 'border-green-200 bg-green-50' :
                      'border-gray-200 bg-gray-50'
                    }`}>
                      <div className="flex justify-between items-start mb-2">
                        <h4 className="font-medium">{customer.tenantName}</h4>
                        <Badge variant={balance > 0 ? "destructive" : balance < 0 ? "secondary" : "outline"}>
                          {balance > 0 ? 'بدهکار' : balance < 0 ? 'اعتبار' : 'تسویه'}
                        </Badge>
                      </div>
                      <div className="space-y-1 text-sm">
                        <div className="flex justify-between">
                          <span>باقیات:</span>
                          <span className={`font-medium ${
                            balance > 0 ? 'text-red-600' :
                            balance < 0 ? 'text-green-600' : ''
                          }`}>
                            {formatCurrencyDisplay(Math.abs(balance).toString())}
                          </span>
                        </div>
                        <div className="flex justify-between">
                          <span>تعداد رسیدات:</span>
                          <span>{customerReceipts.length}</span>
                        </div>
                      </div>
                      <Button 
                        size="sm" 
                        className="w-full mt-2"
                        onClick={() => {
                          form.setValue('tenantName', customer.tenantName)
                          setIsDialogOpen(true)
                        }}
                      >
                        افزودن رسید
                      </Button>
                    </div>
                  )
                })}
              </div>
            </CardContent>
          </Card>
        )}

        <DataTable
          title={`فهرست رسیدات (${filteredReceipts.length})`}
          data={filteredReceipts}
          columns={columns}
          loading={receiptsLoading}
          onAdd={handleOpenDialog}
          onEdit={handleEdit}
          onDelete={(item) => handleDelete(item.id)}
          onExport={handleExport}
          onPrint={handlePrint}
        />

        <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
          <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle>{editingItem ? "ویرایش رسید" : "افزودن رسید جدید"}</DialogTitle>
            </DialogHeader>
            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <FormField
                    control={form.control}
                    name="receiptNumber"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>شماره رسید *</FormLabel>
                        <FormControl>
                          <Input {...field} data-testid="input-receipt-number" />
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
                        <FormLabel>تاریخ *</FormLabel>
                        <FormControl>
                          <Input {...field} placeholder="1404/06/11" data-testid="input-date" />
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
                        <Select onValueChange={field.onChange} value={field.value}>
                          <FormControl>
                            <SelectTrigger data-testid="select-customer">
                              <SelectValue placeholder="انتخاب مستاجر" />
                            </SelectTrigger>
                          </FormControl>
                          <SelectContent>
                            {customers.map((customer) => {
                              const balance = parseFloat(customer.totalBalance || "0")
                              return (
                                <SelectItem key={customer.id} value={customer.tenantName}>
                                  {customer.tenantName} - باقیات: {formatCurrencyDisplay(Math.abs(balance).toString())}
                                  {balance > 0 ? ' (بدهکار)' : balance < 0 ? ' (اعتبار)' : ' (تسویه)'}
                                </SelectItem>
                              )
                            })}
                          </SelectContent>
                        </Select>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="shopNumber"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>نمبر دکان</FormLabel>
                        <FormControl>
                          <Input {...field} placeholder="21" data-testid="input-shop-number" />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="paymentType"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>نوع پرداخت *</FormLabel>
                        <Select onValueChange={field.onChange} value={field.value}>
                          <FormControl>
                            <SelectTrigger data-testid="select-payment-type">
                              <SelectValue placeholder="انتخاب نوع پرداخت" />
                            </SelectTrigger>
                          </FormControl>
                          <SelectContent>
                            <SelectItem value="rent">کرایه</SelectItem>
                            <SelectItem value="electricity">برق</SelectItem>
                            <SelectItem value="cleaning">صفایی</SelectItem>
                            <SelectItem value="other">سایر</SelectItem>
                          </SelectContent>
                        </Select>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="amountPaid"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>مبلغ پرداختی *</FormLabel>
                        <FormControl>
                          <Input
                            type="number"
                            step="0.01"
                            {...field}
                            data-testid="input-amount"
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
                        <Select onValueChange={field.onChange} value={field.value}>
                          <FormControl>
                            <SelectTrigger data-testid="select-currency">
                              <SelectValue placeholder="انتخاب ارز" />
                            </SelectTrigger>
                          </FormControl>
                          <SelectContent>
                            <SelectItem value="USD">دالر آمریکا ($)</SelectItem>
                            <SelectItem value="AFN">افغانی (؋)</SelectItem>
                          </SelectContent>
                        </Select>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="description"
                    render={({ field }) => (
                      <FormItem className="md:col-span-2">
                        <FormLabel>توضیحات</FormLabel>
                        <FormControl>
                          <Textarea {...field} data-testid="textarea-description" />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>

                <div className="flex gap-2 justify-end">
                  <Button 
                    type="button" 
                    variant="outline" 
                    onClick={() => setIsDialogOpen(false)}
                    data-testid="button-cancel-receipt"
                  >
                    لغو
                  </Button>
                  <Button 
                    type="submit" 
                    disabled={isSubmitting}
                    data-testid="button-submit-receipt"
                  >
                    {isSubmitting ? (
                      <div className="flex items-center gap-2">
                        <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                        در حال ذخیره...
                      </div>
                    ) : (
                      editingItem ? "ویرایش" : "افزودن"
                    )}
                  </Button>
                </div>
              </form>
            </Form>
          </DialogContent>
        </Dialog>
      </div>
    </div>
  )
}
