
import { useState, useEffect } from "react"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import {
  PlayCircle,
  CheckCircle,
  Circle,
  BookOpen,
  Video,
  Map,
  Settings,
  Users,
  DollarSign,
  Building2,
  TrendingUp,
  Receipt,
  FileText,
  Archive,
  Sparkles,
  ChevronRight,
  ChevronLeft,
  Home,
  AlertCircle
} from "lucide-react"
import { useLocation } from "wouter"
import { motion, AnimatePresence } from "framer-motion"

interface TutorialStep {
  id: string
  title: string
  description: string
  videoUrl?: string
  steps: string[]
  route?: string
  icon: any
  completed: boolean
}

export default function Tutorial() {
  const [, setLocation] = useLocation()
  const [currentStep, setCurrentStep] = useState(0)
  const [completedSteps, setCompletedSteps] = useState<Set<string>>(new Set())
  const [activeTab, setActiveTab] = useState("roadmap")

  const tutorialSteps: TutorialStep[] = [
    {
      id: "intro",
      title: "معرفی سیستم",
      description: "آشنایی با محیط کاربری و قابلیت‌های اصلی سیستم مدیریت مرکز تجارتی المدینه",
      icon: Home,
      steps: [
        "سیستم شامل مدیریت سهم‌داران، کارمندان و عواید می‌باشد",
        "رابط کاربری با زبان فارسی و طراحی RTL",
        "پشتیبانی از دو ارز: دالر آمریکا و افغانی",
        "قابلیت صادرات اکسل و چاپ گزارشات"
      ],
      route: "/",
      completed: false
    },
    {
      id: "shareholders",
      title: "مدیریت سهم‌داران",
      description: "نحوه ثبت و مدیریت اطلاعات سهم‌داران شرکت",
      icon: Users,
      steps: [
        "برای افزودن سهم‌دار جدید روی دکمه 'افزودن سهم‌دار' کلیک کنید",
        "نام کامل، درصد سهام و شماره تماس را وارد کنید",
        "می‌توانید آدرس سهم‌دار را نیز ثبت کنید",
        "برای ویرایش یا حذف از دکمه‌های مربوطه استفاده کنید"
      ],
      route: "/shareholders",
      completed: false
    },
    {
      id: "employees",
      title: "مدیریت کارمندان",
      description: "ثبت معاشات و اطلاعات کارمندان",
      icon: Users,
      steps: [
        "وارد بخش 'مصارفات > معاشات کارمندان' شوید",
        "نام کامل، سمت و معاش کارمند را وارد کنید",
        "می‌توانید شماره تماس را نیز اضافه کنید",
        "سیستم به صورت خودکار مجموع معاشات را محاسبه می‌کند"
      ],
      route: "/employees",
      completed: false
    },
    {
      id: "shop-rental",
      title: "قرارداد دکاکین",
      description: "ثبت قراردادهای اجاره دکان‌ها",
      icon: Building2,
      steps: [
        "وارد بخش 'عواید > قرارداد دکاکین' شوید",
        "نام مشتری، شماره دکان و مبلغ اجاره ماهانه را وارد کنید",
        "تاریخ شروع و پایان قرارداد را مشخص کنید",
        "قرائت کنتور برق قبلی و جدید را ثبت کنید",
        "سیستم به صورت خودکار مصرف برق را محاسبه می‌کند"
      ],
      route: "/shop-rental",
      completed: false
    },
    {
      id: "receipts",
      title: "مدیریت رسیدات",
      description: "ثبت پرداخت‌های مشتریان",
      icon: Receipt,
      steps: [
        "وارد بخش 'عواید > رسیدات' شوید",
        "نام مشتری، مبلغ و نوع پرداخت را انتخاب کنید",
        "انواع پرداخت: کرایه دکان، برق، صفایی، متفرقه",
        "تاریخ پرداخت به صورت خودکار ثبت می‌شود",
        "می‌توانید توضیحات اضافی بنویسید"
      ],
      route: "/receipts",
      completed: false
    },
    {
      id: "balances",
      title: "باقیات مشتریان",
      description: "پیگیری بدهی‌های مشتریان",
      icon: DollarSign,
      steps: [
        "وارد بخش 'باقیات' شوید",
        "نام مشتری و نوع باقیات را انتخاب کنید",
        "مبلغ باقیمانده را وارد کنید",
        "سیستم تاریخ ثبت را خودکار اضافه می‌کند",
        "می‌توانید فیلتر بر اساس نوع باقیات اعمال کنید"
      ],
      route: "/customer-balances",
      completed: false
    },
    {
      id: "expenses",
      title: "مدیریت مصارفات",
      description: "ثبت مصارفات عمومی و انفرادی",
      icon: TrendingUp,
      steps: [
        "وارد بخش 'مصارفات' شوید",
        "نوع مصرف را انتخاب کنید (عمومی یا انفرادی)",
        "برای مصارفات انفرادی، سهم‌دار مربوطه را انتخاب کنید",
        "عنوان، مبلغ و توضیحات را وارد کنید",
        "سیستم جمع خودکار مصارفات را نمایش می‌دهد"
      ],
      route: "/expenses",
      completed: false
    },
    {
      id: "distribution",
      title: "توزیع سهام",
      description: "محاسبه و توزیع سود بین سهم‌داران",
      icon: TrendingUp,
      steps: [
        "وارد بخش 'توزیع/سهم‌بندی شرکا' شوید",
        "سیستم به صورت خودکار عواید و مصارفات را محاسبه می‌کند",
        "سود خالص بر اساس درصد سهام توزیع می‌شود",
        "می‌توانید عنوان دوره توزیع را مشخص کنید",
        "برای ذخیره و پاک کردن داده‌ها دکمه مربوطه را بزنید"
      ],
      route: "/revenue-distribution",
      completed: false
    },
    {
      id: "reports",
      title: "گزارش‌گیری و چاپ",
      description: "تهیه گزارشات و چاپ اسناد",
      icon: FileText,
      steps: [
        "وارد بخش 'گزارشات' یا 'چاپ' شوید",
        "نوع گزارش مورد نظر را انتخاب کنید",
        "می‌توانید گزارش را پرینت بگیرید",
        "یا آن را به صورت Excel دانلود کنید",
        "گزارش‌ها شامل فیلترهای مختلف هستند"
      ],
      route: "/print",
      completed: false
    },
    {
      id: "archive",
      title: "آرشیو داده‌ها",
      description: "انتقال داده‌ها به آرشیو",
      icon: Archive,
      steps: [
        "وارد بخش 'آرشیف' شوید",
        "عنوان دوره آرشیو را مشخص کنید (مثلاً 'سال 1403')",
        "روی 'انتقال به آرشیو' کلیک کنید",
        "تمام داده‌ها به آرشیو منتقل می‌شوند",
        "جداول اصلی پاک می‌شوند برای شروع دوره جدید"
      ],
      route: "/archived-data",
      completed: false
    },
    {
      id: "settings",
      title: "تنظیمات سیستم",
      description: "سفارشی‌سازی سیستم و مدیریت منوها",
      icon: Settings,
      steps: [
        "وارد بخش 'تنظیمات' شوید",
        "می‌توانید تم روشن/تیره را تغییر دهید",
        "ارز پیش‌فرض (دالر/افغانی) را انتخاب کنید",
        "منوهای سیستم را مدیریت کنید",
        "می‌توانید منوهای جدید اضافه یا حذف کنید"
      ],
      route: "/settings",
      completed: false
    }
  ]

  const markStepCompleted = (stepId: string) => {
    setCompletedSteps(prev => new Set(prev).add(stepId))
    localStorage.setItem('tutorial-progress', JSON.stringify(Array.from(new Set(prev).add(stepId))))
  }

  useEffect(() => {
    const saved = localStorage.getItem('tutorial-progress')
    if (saved) {
      setCompletedSteps(new Set(JSON.parse(saved)))
    }
  }, [])

  const progress = (completedSteps.size / tutorialSteps.length) * 100

  const goToStep = (index: number) => {
    setCurrentStep(index)
    setActiveTab("interactive")
  }

  const nextStep = () => {
    if (currentStep < tutorialSteps.length - 1) {
      setCurrentStep(currentStep + 1)
    }
  }

  const prevStep = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1)
    }
  }

  const startTutorial = (step: TutorialStep, index: number) => {
    markStepCompleted(step.id)
    if (step.route) {
      setLocation(step.route)
    }
    setCurrentStep(index)
    setActiveTab("interactive")
  }

  const currentTutorial = tutorialSteps[currentStep]

  return (
    <div className="p-6 space-y-6">
      <div>
        <h1 className="text-3xl font-bold flex items-center gap-3">
          <BookOpen className="h-8 w-8" />
          آموزش تعاملی سیستم
        </h1>
        <p className="text-muted-foreground mt-2">
          راهنمای کامل استفاده از سیستم مدیریت مرکز تجارتی المدینه
        </p>
      </div>

      {/* Progress Bar */}
      <Card>
        <CardContent className="pt-6">
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-sm font-medium">پیشرفت آموزش</span>
              <span className="text-sm text-muted-foreground">
                {completedSteps.size} از {tutorialSteps.length}
              </span>
            </div>
            <Progress value={progress} className="h-3" />
          </div>
        </CardContent>
      </Card>

      <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="roadmap">
            <Map className="h-4 w-4 ml-2" />
            نقشه راه
          </TabsTrigger>
          <TabsTrigger value="interactive">
            <PlayCircle className="h-4 w-4 ml-2" />
            آموزش تعاملی
          </TabsTrigger>
          <TabsTrigger value="videos">
            <Video className="h-4 w-4 ml-2" />
            ویدیوهای آموزشی
          </TabsTrigger>
        </TabsList>

        {/* Roadmap Tab */}
        <TabsContent value="roadmap" className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {tutorialSteps.map((step, index) => {
              const Icon = step.icon
              const isCompleted = completedSteps.has(step.id)
              
              return (
                <motion.div
                  key={step.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                >
                  <Card className={`cursor-pointer transition-all hover:shadow-lg ${isCompleted ? 'border-green-500' : ''}`}>
                    <CardHeader>
                      <div className="flex items-start justify-between">
                        <div className="flex items-center gap-3">
                          <div className={`p-2 rounded-lg ${isCompleted ? 'bg-green-100 text-green-600' : 'bg-primary/10 text-primary'}`}>
                            <Icon className="h-5 w-5" />
                          </div>
                          <div>
                            <CardTitle className="text-base">{step.title}</CardTitle>
                            <CardDescription className="text-sm mt-1">
                              {step.description}
                            </CardDescription>
                          </div>
                        </div>
                        {isCompleted && <CheckCircle className="h-5 w-5 text-green-600" />}
                      </div>
                    </CardHeader>
                    <CardContent>
                      <Button 
                        onClick={() => startTutorial(step, index)}
                        className="w-full"
                        variant={isCompleted ? "outline" : "default"}
                      >
                        <PlayCircle className="h-4 w-4 ml-2" />
                        {isCompleted ? 'مرور مجدد' : 'شروع آموزش'}
                      </Button>
                    </CardContent>
                  </Card>
                </motion.div>
              )
            })}
          </div>
        </TabsContent>

        {/* Interactive Tutorial Tab */}
        <TabsContent value="interactive" className="space-y-6">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentStep}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.3 }}
            >
              <Card>
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      {(() => {
                        const Icon = currentTutorial.icon
                        return <Icon className="h-6 w-6 text-primary" />
                      })()}
                      <div>
                        <CardTitle>{currentTutorial.title}</CardTitle>
                        <CardDescription>{currentTutorial.description}</CardDescription>
                      </div>
                    </div>
                    <Badge variant="outline">
                      مرحله {currentStep + 1} از {tutorialSteps.length}
                    </Badge>
                  </div>
                </CardHeader>
                <CardContent className="space-y-6">
                  {/* Steps List */}
                  <div className="space-y-3">
                    {currentTutorial.steps.map((step, index) => (
                      <motion.div
                        key={index}
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: index * 0.1 }}
                        className="flex items-start gap-3 p-3 rounded-lg bg-muted/50"
                      >
                        <div className="mt-0.5">
                          <div className="h-6 w-6 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-sm font-medium">
                            {index + 1}
                          </div>
                        </div>
                        <p className="flex-1 text-sm leading-relaxed">{step}</p>
                      </motion.div>
                    ))}
                  </div>

                  {/* Video Placeholder */}
                  <div className="aspect-video rounded-lg bg-gradient-to-br from-primary/20 to-primary/5 flex items-center justify-center border-2 border-dashed border-primary/20">
                    <div className="text-center space-y-2">
                      <Video className="h-12 w-12 mx-auto text-primary/50" />
                      <p className="text-sm text-muted-foreground">ویدیوی آموزشی این بخش</p>
                    </div>
                  </div>

                  {/* Action Buttons */}
                  <div className="flex items-center justify-between pt-4 border-t">
                    <Button
                      variant="outline"
                      onClick={prevStep}
                      disabled={currentStep === 0}
                    >
                      <ChevronRight className="h-4 w-4 ml-2" />
                      مرحله قبل
                    </Button>

                    <div className="flex gap-2">
                      {currentTutorial.route && (
                        <Button
                          variant="outline"
                          onClick={() => {
                            markStepCompleted(currentTutorial.id)
                            setLocation(currentTutorial.route!)
                          }}
                        >
                          <AlertCircle className="h-4 w-4 ml-2" />
                          رفتن به صفحه
                        </Button>
                      )}
                      <Button
                        onClick={() => {
                          markStepCompleted(currentTutorial.id)
                          nextStep()
                        }}
                        disabled={currentStep === tutorialSteps.length - 1}
                      >
                        مرحله بعد
                        <ChevronLeft className="h-4 w-4 mr-2" />
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          </AnimatePresence>
        </TabsContent>

        {/* Videos Tab */}
        <TabsContent value="videos" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>ویدیوهای آموزشی</CardTitle>
              <CardDescription>
                آموزش کامل تصویری تمام قابلیت‌های سیستم
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {tutorialSteps.map((step, index) => {
                  const Icon = step.icon
                  return (
                    <div
                      key={step.id}
                      className="group relative aspect-video rounded-lg bg-gradient-to-br from-primary/20 to-primary/5 flex items-center justify-center border-2 border-dashed border-primary/20 cursor-pointer hover:border-primary/50 transition-all"
                      onClick={() => goToStep(index)}
                    >
                      <div className="text-center space-y-2">
                        <Icon className="h-8 w-8 mx-auto text-primary/70 group-hover:text-primary transition-colors" />
                        <p className="text-sm font-medium">{step.title}</p>
                        <PlayCircle className="h-6 w-6 mx-auto text-primary/50 group-hover:text-primary transition-colors" />
                      </div>
                    </div>
                  )
                })}
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      {/* Quick Tips */}
      <Card className="border-blue-200 bg-blue-50/50">
        <CardHeader>
          <CardTitle className="text-blue-900 flex items-center gap-2">
            <Sparkles className="h-5 w-5" />
            نکات مهم
          </CardTitle>
        </CardHeader>
        <CardContent>
          <ul className="space-y-2 text-sm text-blue-800">
            <li className="flex items-start gap-2">
              <CheckCircle className="h-4 w-4 mt-0.5 text-blue-600" />
              <span>برای شروع، ابتدا سهم‌داران و کارمندان را ثبت کنید</span>
            </li>
            <li className="flex items-start gap-2">
              <CheckCircle className="h-4 w-4 mt-0.5 text-blue-600" />
              <span>قبل از توزیع سود، حتماً تمام عواید و مصارفات را ثبت کنید</span>
            </li>
            <li className="flex items-start gap-2">
              <CheckCircle className="h-4 w-4 mt-0.5 text-blue-600" />
              <span>برای شروع دوره جدید، از قابلیت آرشیو استفاده کنید</span>
            </li>
            <li className="flex items-start gap-2">
              <CheckCircle className="h-4 w-4 mt-0.5 text-blue-600" />
              <span>می‌توانید گزارش‌ها را به Excel صادر کرده یا پرینت بگیرید</span>
            </li>
          </ul>
        </CardContent>
      </Card>
    </div>
  )
}
