
import { useState } from "react"
import { useForm } from "react-hook-form"
import { useMutation, useQueryClient } from "@tanstack/react-query"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Badge } from "@/components/ui/badge"
import { useToast } from "@/hooks/use-toast"
import { 
  CheckCircle, 
  Circle, 
  Users, 
  UserCheck, 
  Building2, 
  Receipt,
  FileText,
  ArrowRight 
} from "lucide-react"
import { useLocation } from "wouter"

interface SetupStep {
  id: string
  title: string
  description: string
  completed: boolean
}

export default function Setup() {
  const { toast } = useToast()
  const queryClient = useQueryClient()
  const [, setLocation] = useLocation()
  
  const [currentStep, setCurrentStep] = useState(0)
  const [setupSteps, setSetupSteps] = useState<SetupStep[]>([
    { id: "shareholders", title: "سهم‌داران", description: "اضافه کردن سهم‌داران شرکت", completed: false },
    { id: "employees", title: "کارمندان", description: "اضافه کردن کارمندان", completed: false },
    { id: "shops", title: "دکاکین", description: "تعریف دکاکین و قراردادهای کرایه", completed: false },
    { id: "customers", title: "باقیات مشتریان", description: "وارد کردن باقیات اولیه", completed: false },
    { id: "complete", title: "تکمیل", description: "راه‌اندازی کامل سیستم", completed: false }
  ])

  // Forms for each step
  const shareholderForm = useForm({
    defaultValues: {
      name: "",
      sharePercentage: "",
      investmentAmount: "",
      phone: "",
      address: ""
    }
  })

  const employeeForm = useForm({
    defaultValues: {
      name: "",
      position: "",
      monthlySalaryAfghani: "",
      phone: "",
      address: ""
    }
  })

  const shopForm = useForm({
    defaultValues: {
      tenantName: "",
      shopNumber: "",
      monthlyRentDollar: "",
      contractMonths: "",
      startDate: "",
      endDate: "",
      advancePayment: "",
      phone: "",
      details: ""
    }
  })

  const customerForm = useForm({
    defaultValues: {
      tenantName: "",
      dollarBalance: "",
      afghaniBalance: "",
      details: ""
    }
  })

  // Mutations for creating data
  const createShareholderMutation = useMutation({
    mutationFn: async (data: any) => {
      const response = await fetch('/api/shareholders', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data)
      })
      if (!response.ok) throw new Error('Failed to create')
      return response.json()
    },
    onSuccess: () => {
      toast({ title: "سهم‌دار با موفقیت اضافه شد" })
      shareholderForm.reset()
    }
  })

  const createEmployeeMutation = useMutation({
    mutationFn: async (data: any) => {
      const response = await fetch('/api/employees', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data)
      })
      if (!response.ok) throw new Error('Failed to create')
      return response.json()
    },
    onSuccess: () => {
      toast({ title: "کارمند با موفقیت اضافه شد" })
      employeeForm.reset()
    }
  })

  const createShopMutation = useMutation({
    mutationFn: async (data: any) => {
      // Calculate total contract amount
      const monthlyRent = parseFloat(data.monthlyRentDollar || "0")
      const months = parseInt(data.contractMonths || "1")
      const totalContract = monthlyRent * months

      const shopData = {
        ...data,
        totalContractAmount: totalContract.toString(),
        remaining: (totalContract - parseFloat(data.advancePayment || "0")).toString()
      }

      const response = await fetch('/api/shop-rental-revenues', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(shopData)
      })
      if (!response.ok) throw new Error('Failed to create')
      return response.json()
    },
    onSuccess: () => {
      toast({ title: "دکان با موفقیت اضافه شد" })
      shopForm.reset()
    }
  })

  const createCustomerMutation = useMutation({
    mutationFn: async (data: any) => {
      const dollarBal = parseFloat(data.dollarBalance || "0")
      const afghaniBal = parseFloat(data.afghaniBalance || "0")
      const total = dollarBal + (afghaniBal / 85)

      const customerData = {
        ...data,
        totalBalance: total.toString()
      }

      const response = await fetch('/api/customer-balances', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(customerData)
      })
      if (!response.ok) throw new Error('Failed to create')
      return response.json()
    },
    onSuccess: () => {
      toast({ title: "باقیات مشتری با موفقیت اضافه شد" })
      customerForm.reset()
    }
  })

  const markStepCompleted = (stepId: string) => {
    setSetupSteps(prev => prev.map(step => 
      step.id === stepId ? { ...step, completed: true } : step
    ))
  }

  const handleFinishSetup = () => {
    queryClient.invalidateQueries()
    toast({ 
      title: "راه‌اندازی کامل شد", 
      description: "سیستم آماده استفاده است" 
    })
    setLocation('/')
  }

  const steps = [
    // Shareholders Step
    <Card key="shareholders" className="w-full max-w-2xl">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Users className="h-5 w-5" />
          اضافه کردن سهم‌داران
        </CardTitle>
        <CardDescription>
          سهم‌داران شرکت را وارد کنید
        </CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={shareholderForm.handleSubmit((data) => {
          createShareholderMutation.mutate(data, {
            onSuccess: () => markStepCompleted('shareholders')
          })
        })} className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="text-sm font-medium">نام کامل *</label>
              <Input
                {...shareholderForm.register('name', { required: true })}
                placeholder="احمد حسینی"
              />
            </div>
            <div>
              <label className="text-sm font-medium">درصد سهام *</label>
              <Input
                {...shareholderForm.register('sharePercentage', { required: true })}
                type="number"
                placeholder="50"
              />
            </div>
            <div>
              <label className="text-sm font-medium">مقدار سرمایه گذاری (دالر)</label>
              <Input
                {...shareholderForm.register('investmentAmount')}
                type="number"
                placeholder="10000"
              />
            </div>
            <div>
              <label className="text-sm font-medium">شماره تلفن</label>
              <Input
                {...shareholderForm.register('phone')}
                placeholder="0799123456"
              />
            </div>
          </div>
          <div>
            <label className="text-sm font-medium">آدرس</label>
            <Textarea
              {...shareholderForm.register('address')}
              placeholder="آدرس کامل..."
            />
          </div>
          <Button type="submit" disabled={createShareholderMutation.isPending}>
            {createShareholderMutation.isPending ? "در حال ذخیره..." : "افزودن سهم‌دار"}
          </Button>
        </form>
      </CardContent>
    </Card>,

    // Employees Step
    <Card key="employees" className="w-full max-w-2xl">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <UserCheck className="h-5 w-5" />
          اضافه کردن کارمندان
        </CardTitle>
        <CardDescription>
          کارمندان مرکز تجارتی را وارد کنید
        </CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={employeeForm.handleSubmit((data) => {
          createEmployeeMutation.mutate(data, {
            onSuccess: () => markStepCompleted('employees')
          })
        })} className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="text-sm font-medium">نام کامل *</label>
              <Input
                {...employeeForm.register('name', { required: true })}
                placeholder="محمد احمدی"
              />
            </div>
            <div>
              <label className="text-sm font-medium">سمت *</label>
              <Input
                {...employeeForm.register('position', { required: true })}
                placeholder="نگهبان، تمیزکار، مدیر"
              />
            </div>
            <div>
              <label className="text-sm font-medium">معاش ماهوار (افغانی) *</label>
              <Input
                {...employeeForm.register('monthlySalaryAfghani', { required: true })}
                type="number"
                placeholder="15000"
              />
            </div>
            <div>
              <label className="text-sm font-medium">شماره تلفن</label>
              <Input
                {...employeeForm.register('phone')}
                placeholder="0799123456"
              />
            </div>
          </div>
          <div>
            <label className="text-sm font-medium">آدرس</label>
            <Textarea
              {...employeeForm.register('address')}
              placeholder="آدرس کامل..."
            />
          </div>
          <Button type="submit" disabled={createEmployeeMutation.isPending}>
            {createEmployeeMutation.isPending ? "در حال ذخیره..." : "افزودن کارمند"}
          </Button>
        </form>
      </CardContent>
    </Card>,

    // Shops Step
    <Card key="shops" className="w-full max-w-2xl">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Building2 className="h-5 w-5" />
          اضافه کردن دکاکین
        </CardTitle>
        <CardDescription>
          دکاکین و قراردادهای کرایه را وارد کنید
        </CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={shopForm.handleSubmit((data) => {
          createShopMutation.mutate(data, {
            onSuccess: () => markStepCompleted('shops')
          })
        })} className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="text-sm font-medium">نام مستاجر *</label>
              <Input
                {...shopForm.register('tenantName', { required: true })}
                placeholder="علی رضایی"
              />
            </div>
            <div>
              <label className="text-sm font-medium">نمبر دکان *</label>
              <Input
                {...shopForm.register('shopNumber', { required: true })}
                placeholder="21"
              />
            </div>
            <div>
              <label className="text-sm font-medium">کرایه ماهوار (دالر) *</label>
              <Input
                {...shopForm.register('monthlyRentDollar', { required: true })}
                type="number"
                placeholder="300"
              />
            </div>
            <div>
              <label className="text-sm font-medium">مدت قرارداد (ماه) *</label>
              <Input
                {...shopForm.register('contractMonths', { required: true })}
                type="number"
                placeholder="12"
              />
            </div>
            <div>
              <label className="text-sm font-medium">تاریخ شروع</label>
              <Input
                {...shopForm.register('startDate')}
                placeholder="1404/01/01"
              />
            </div>
            <div>
              <label className="text-sm font-medium">تاریخ پایان</label>
              <Input
                {...shopForm.register('endDate')}
                placeholder="1404/12/29"
              />
            </div>
            <div>
              <label className="text-sm font-medium">پیش پرداخت (دالر)</label>
              <Input
                {...shopForm.register('advancePayment')}
                type="number"
                placeholder="1000"
              />
            </div>
            <div>
              <label className="text-sm font-medium">شماره تلفن</label>
              <Input
                {...shopForm.register('phone')}
                placeholder="0799123456"
              />
            </div>
          </div>
          <div>
            <label className="text-sm font-medium">جزئیات قرارداد</label>
            <Textarea
              {...shopForm.register('details')}
              placeholder="جزئیات اضافی قرارداد..."
            />
          </div>
          <Button type="submit" disabled={createShopMutation.isPending}>
            {createShopMutation.isPending ? "در حال ذخیره..." : "افزودن دکان"}
          </Button>
        </form>
      </CardContent>
    </Card>,

    // Customers Step
    <Card key="customers" className="w-full max-w-2xl">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Receipt className="h-5 w-5" />
          اضافه کردن باقیات مشتریان
        </CardTitle>
        <CardDescription>
          باقیات مالی مستاجرین را وارد کنید
        </CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={customerForm.handleSubmit((data) => {
          createCustomerMutation.mutate(data, {
            onSuccess: () => markStepCompleted('customers')
          })
        })} className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="text-sm font-medium">نام مستاجر *</label>
              <Input
                {...customerForm.register('tenantName', { required: true })}
                placeholder="حسن کریمی"
              />
            </div>
            <div>
              <label className="text-sm font-medium">باقیات دالری</label>
              <Input
                {...customerForm.register('dollarBalance')}
                type="number"
                placeholder="500"
              />
            </div>
            <div>
              <label className="text-sm font-medium">باقیات افغانی</label>
              <Input
                {...customerForm.register('afghaniBalance')}
                type="number"
                placeholder="25000"
              />
            </div>
          </div>
          <div>
            <label className="text-sm font-medium">جزئیات</label>
            <Textarea
              {...customerForm.register('details')}
              placeholder="توضیحات باقیات..."
            />
          </div>
          <Button type="submit" disabled={createCustomerMutation.isPending}>
            {createCustomerMutation.isPending ? "در حال ذخیره..." : "افزودن باقیات"}
          </Button>
        </form>
      </CardContent>
    </Card>,

    // Complete Step
    <Card key="complete" className="w-full max-w-2xl">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <CheckCircle className="h-5 w-5 text-green-600" />
          راه‌اندازی کامل
        </CardTitle>
        <CardDescription>
          سیستم آماده استفاده است
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="text-center">
          <CheckCircle className="h-16 w-16 text-green-600 mx-auto mb-4" />
          <h3 className="text-lg font-semibold mb-2">تبریک!</h3>
          <p className="text-muted-foreground mb-4">
            سیستم مدیریت مرکز تجارتی المدینه با موفقیت راه‌اندازی شد
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {setupSteps.slice(0, -1).map((step, index) => (
            <div key={step.id} className="flex items-center gap-2">
              {step.completed ? (
                <CheckCircle className="h-4 w-4 text-green-600" />
              ) : (
                <Circle className="h-4 w-4 text-muted-foreground" />
              )}
              <span className={step.completed ? 'text-green-600' : 'text-muted-foreground'}>
                {step.title}
              </span>
            </div>
          ))}
        </div>

        <Button 
          onClick={handleFinishSetup} 
          className="w-full"
          size="lg"
        >
          <ArrowRight className="h-4 w-4 mr-2" />
          شروع استفاده از سیستم
        </Button>
      </CardContent>
    </Card>
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-purple-50 p-6">
      <div className="max-w-4xl mx-auto space-y-8">
        {/* Header */}
        <div className="text-center">
          <h1 className="text-4xl font-bold mb-2">راه‌اندازی اولیه سیستم</h1>
          <p className="text-lg text-muted-foreground">
            برای شروع کار، لطفاً اطلاعات پایه را وارد کنید
          </p>
        </div>

        {/* Progress Steps */}
        <div className="flex justify-center">
          <div className="flex items-center space-x-4 space-x-reverse">
            {setupSteps.map((step, index) => (
              <div key={step.id} className="flex items-center">
                <div className={`flex items-center justify-center w-10 h-10 rounded-full border-2 ${
                  step.completed 
                    ? 'bg-green-600 border-green-600 text-white' 
                    : currentStep === index 
                      ? 'border-blue-600 text-blue-600' 
                      : 'border-gray-300 text-gray-400'
                }`}>
                  {step.completed ? (
                    <CheckCircle className="h-5 w-5" />
                  ) : (
                    <span>{index + 1}</span>
                  )}
                </div>
                <div className="mr-2 hidden md:block">
                  <Badge variant={step.completed ? "default" : "outline"}>
                    {step.title}
                  </Badge>
                </div>
                {index < setupSteps.length - 1 && (
                  <div className="w-8 h-0.5 bg-gray-300 mx-4" />
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Current Step Content */}
        <div className="flex justify-center">
          {steps[currentStep]}
        </div>

        {/* Navigation Buttons */}
        <div className="flex justify-center gap-4">
          <Button 
            variant="outline" 
            onClick={() => setCurrentStep(Math.max(0, currentStep - 1))}
            disabled={currentStep === 0}
          >
            قبلی
          </Button>
          <Button 
            onClick={() => setCurrentStep(Math.min(steps.length - 1, currentStep + 1))}
            disabled={currentStep === steps.length - 1}
          >
            بعدی
          </Button>
        </div>
      </div>
    </div>
  )
}
