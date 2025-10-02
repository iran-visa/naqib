import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Download, FileText, Users, DollarSign, Building2, Zap, Sparkles, Receipt, UserCheck } from "lucide-react"
import { exportToExcel } from "@/lib/exportUtils"

export default function ExportPage() {
  // todo: remove mock functionality - replace with real data from backend
  const exportSections = [
    {
      title: "سهم‌داران",
      description: "صادرات اطلاعات کامل سهم‌داران",
      icon: Users,
      action: () => exportAllShareholders(),
      color: "text-blue-600",
    },
    {
      title: "باقیات مشتریان", 
      description: "صادرات باقیات پولی مستاجرین",
      icon: DollarSign,
      action: () => exportAllCustomerBalances(),
      color: "text-green-600",
    },
    {
      title: "کارمندان",
      description: "صادرات اطلاعات کارمندان و معاشات",
      icon: UserCheck,
      action: () => exportAllEmployees(),
      color: "text-purple-600",
    },
    {
      title: "خدمات صفایی",
      description: "صادرات گزارش خدمات صفایی",
      icon: Sparkles,
      action: () => exportAllCleaningServices(),
      color: "text-pink-600",
    },
    {
      title: "صرفیه برق",
      description: "صادرات مصرف برق مستاجرین",
      icon: Zap,
      action: () => exportAllElectricityExpenses(),
      color: "text-yellow-600",
    },
    {
      title: "کرایه دکاکین",
      description: "صادرات عواید کرایه دکاکین",
      icon: Building2,
      action: () => exportAllShopRental(),
      color: "text-indigo-600",
    },
    {
      title: "عواید متفرقه",
      description: "صادرات عواید متفرقه مرکز تجارتی",
      icon: Receipt,
      action: () => exportAllMiscRevenue(),
      color: "text-orange-600",
    },
  ]

  const exportAllShareholders = () => {
    console.log("صادرات همه سهم‌داران")
    // todo: replace with real data
    const mockData = [
      { "شماره": 1, "نام": "محمد عسکر", "درصد سهم": "20%", "مبلغ": "5000$" }
    ]
    exportToExcel(mockData, "all-shareholders", "همه سهم‌داران")
  }

  const exportAllCustomerBalances = () => {
    console.log("صادرات همه باقیات مشتریان")
    // todo: replace with real data
    const mockData = [
      { "شماره": 1, "نام مستاجر": "احمد حسینی", "باقیات": "100$" }
    ]
    exportToExcel(mockData, "all-customer-balances", "همه باقیات مشتریان")
  }

  const exportAllEmployees = () => {
    console.log("صادرات همه کارمندان")
    // todo: replace with real data
    const mockData = [
      { "شماره": 1, "نام": "علی حسینی", "وظیفه": "مدیر", "معاش": "1000$" }
    ]
    exportToExcel(mockData, "all-employees", "همه کارمندان")
  }

  const exportAllCleaningServices = () => {
    console.log("صادرات همه خدمات صفایی")
    // todo: replace with real data
    const mockData = [
      { "شماره": 1, "مستاجر": "احمد", "دکان": "21", "مبلغ": "300$" }
    ]
    exportToExcel(mockData, "all-cleaning-services", "همه خدمات صفایی")
  }

  const exportAllElectricityExpenses = () => {
    console.log("صادرات همه صرفیه برق")
    // todo: replace with real data
    const mockData = [
      { "شماره": 1, "مستاجر": "احمد", "مصرف": "300 کیلووات", "مبلغ": "600 افغانی" }
    ]
    exportToExcel(mockData, "all-electricity-expenses", "همه صرفیه برق")
  }

  const exportAllShopRental = () => {
    console.log("صادرات همه کرایه دکاکین")
    // todo: replace with real data
    const mockData = [
      { "شماره": 1, "مستاجر": "احمد", "دکان": "21", "کرایه ماهوار": "300$" }
    ]
    exportToExcel(mockData, "all-shop-rental", "همه کرایه دکاکین")
  }

  const exportAllMiscRevenue = () => {
    console.log("صادرات همه عواید متفرقه")
    // todo: replace with real data
    const mockData = [
      { "شماره": 1, "نوع عواید": "متفرقه", "مبلغ": "500$" }
    ]
    exportToExcel(mockData, "all-misc-revenue", "همه عواید متفرقه")
  }

  const exportCompleteReport = () => {
    console.log("صادرات گزارش کامل")
    // todo: replace with comprehensive real data
    const comprehensiveData = [
      {
        "نوع": "سهم‌داران",
        "تعداد": "7",
        "مجموع مبلغ": "35,000$",
        "تاریخ به‌روزرسانی": new Date().toLocaleDateString('fa-IR')
      },
      {
        "نوع": "باقیات مشتریان",
        "تعداد": "25",
        "مجموع مبلغ": "8,500$",
        "تاریخ به‌روزرسانی": new Date().toLocaleDateString('fa-IR')
      },
      {
        "نوع": "کارمندان",
        "تعداد": "12",
        "مجموع معاش": "15,000$",
        "تاریخ به‌روزرسانی": new Date().toLocaleDateString('fa-IR')
      }
    ]
    exportToExcel(comprehensiveData, "complete-business-report", "گزارش کامل مرکز تجارتی")
  }

  return (
    <div className="p-6 space-y-6">
      <div>
        <h1 className="text-3xl font-bold">صادرات داده‌ها</h1>
        <p className="text-muted-foreground">
          صادرات اطلاعات مرکز تجارتی به فرمت اکسل
        </p>
      </div>

      {/* Complete Report Export */}
      <Card className="border-primary/20 bg-primary/5">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <FileText className="h-6 w-6 text-primary" />
            گزارش کامل مرکز تجارتی
          </CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-muted-foreground mb-4">
            صادرات گزارش جامع شامل تمام بخش‌های مرکز تجارتی المدینه
          </p>
          <Button 
            onClick={exportCompleteReport}
            size="lg"
            data-testid="button-export-complete"
          >
            <Download className="h-4 w-4 ml-2" />
            صادرات گزارش کامل
          </Button>
        </CardContent>
      </Card>

      {/* Individual Section Exports */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {exportSections.map((section, index) => (
          <Card key={index} className="hover-elevate">
            <CardHeader className="pb-3">
              <CardTitle className="flex items-center gap-2 text-lg">
                <section.icon className={`h-5 w-5 ${section.color}`} />
                {section.title}
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground mb-4">
                {section.description}
              </p>
              <Button 
                variant="outline" 
                size="sm" 
                onClick={section.action}
                className="w-full"
                data-testid={`button-export-${section.title.replace(/\s+/g, '-').toLowerCase()}`}
              >
                <Download className="h-4 w-4 ml-2" />
                صادرات
              </Button>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Export Instructions */}
      <Card>
        <CardHeader>
          <CardTitle>راهنمای صادرات</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-2 text-sm text-muted-foreground">
            <p>• فایل‌های صادر شده در فرمت Excel (.xlsx) ذخیره می‌شوند</p>
            <p>• نام فایل‌ها شامل تاریخ فعلی به شکل شمسی می‌باشد</p>
            <p>• تمام اطلاعات به زبان فارسی و با قالب‌بندی مناسب صادر می‌شوند</p>
            <p>• برای مشاهده بهتر، فایل‌ها را با نرم‌افزار Excel یا LibreOffice باز کنید</p>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}