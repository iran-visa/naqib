
import { useState, useEffect } from "react"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Separator } from "@/components/ui/separator"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import {
  Settings as SettingsIcon,
  Moon,
  Sun,
  DollarSign,
  Database,
  Info,
  Shield,
  Palette,
  Globe,
  CheckCircle,
  AlertCircle,
  RefreshCw,
  Building2,
  User,
  Calendar,
  Loader2,
  Plus,
  Trash2,
  Edit2,
  Menu,
  Home,
  Users,
  Receipt,
  TrendingDown,
  Zap,
  Sparkles,
  FileText,
  Search,
  Archive,
  Printer,
  ClipboardList,
  PieChart,
  ShoppingCart,
  Briefcase,
  FileCheck,
  Wallet,
  UserCheck,
  StickyNote,
  Download
} from "lucide-react"
import { useTheme } from "@/components/ThemeProvider"
import { useCurrency } from "@/components/CurrencyProvider"
import { useQuery } from "@tanstack/react-query"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { useToast } from "@/hooks/use-toast"

interface DatabaseStatus {
  isConnected: boolean;
  lastChecked: string;
  responseTime?: number;
}

interface SystemInfo {
  version: string;
  environment: string;
  uptime: string;
  lastUpdate: string;
}

interface MenuItem {
  id: string;
  title: string;
  url: string;
  icon: string;
  order: number;
  submenu?: MenuItem[];
  parentId?: string;
  apiEndpoint?: string; // API مربوط به این منو
  dataType?: string; // نوع داده (shareholders, employees, etc.)
}

// نقشه‌برداری پیش‌فرض منوها به APIها
const defaultApiMapping: Record<string, { endpoint: string, dataType: string }> = {
  '/shareholders': { endpoint: '/api/shareholders', dataType: 'shareholders' },
  '/employees': { endpoint: '/api/employees', dataType: 'employees' },
  '/receipts': { endpoint: '/api/receipts', dataType: 'receipts' },
  '/shop-rental': { endpoint: '/api/shop-rental-revenues', dataType: 'shopRentals' },
  '/customer-balances': { endpoint: '/api/customer-balances', dataType: 'customerBalances' },
  '/cleaning-services': { endpoint: '/api/cleaning-services', dataType: 'cleaningServices' },
  '/electricity-expenses': { endpoint: '/api/electricity-expenses', dataType: 'electricityExpenses' },
  '/miscellaneous-revenue': { endpoint: '/api/miscellaneous-revenues', dataType: 'miscellaneousRevenue' },
  '/expenses': { endpoint: '/api/expenses', dataType: 'expenses' },
  '/notes': { endpoint: '/api/notes', dataType: 'notes' },
}

// آیکون‌های موجود
const availableIcons = {
  Home, Users, Receipt, TrendingDown, Zap, Sparkles, FileText, Search,
  Archive, Printer, ClipboardList, PieChart, ShoppingCart, Briefcase,
  FileCheck, Wallet, UserCheck, Building2, DollarSign, StickyNote, Download
}

export default function Settings() {
  const { theme, setTheme } = useTheme()
  const { selectedCurrency, setSelectedCurrency } = useCurrency()
  const [isRefreshing, setIsRefreshing] = useState(false)
  const { toast } = useToast()
  
  // Menu management state
  const [menuItems, setMenuItems] = useState<MenuItem[]>([])
  const [isMenuDialogOpen, setIsMenuDialogOpen] = useState(false)
  const [editingMenu, setEditingMenu] = useState<MenuItem | null>(null)
  const [newMenu, setNewMenu] = useState<Partial<MenuItem>>({
    title: '',
    url: '',
    icon: 'Home',
    order: 0
  })

  // Load menu configuration from localStorage
  useEffect(() => {
    const savedMenu = localStorage.getItem('menuConfiguration')
    if (savedMenu) {
      setMenuItems(JSON.parse(savedMenu))
    } else {
      // Default menu structure
      const defaultMenu: MenuItem[] = [
        { id: '1', title: 'صفحه اصلی', url: '/', icon: 'Home', order: 1 },
        { id: '2', title: 'سهم‌داران', url: '/shareholders', icon: 'Users', order: 2 },
        { id: '3', title: 'رسیدات', url: '/receipts', icon: 'Receipt', order: 3 },
        { id: '4', title: 'گزارشات', url: '/print', icon: 'FileText', order: 4 },
      ]
      setMenuItems(defaultMenu)
    }
  }, [])

  // Save menu configuration
  const saveMenuConfiguration = (items: MenuItem[]) => {
    localStorage.setItem('menuConfiguration', JSON.stringify(items))
    setMenuItems(items)
    toast({
      title: "تنظیمات ذخیره شد",
      description: "پیکربندی منو با موفقیت ذخیره شد",
    })
  }

  // Add new menu item
  const handleAddMenu = () => {
    if (!newMenu.title || !newMenu.url) {
      toast({
        title: "خطا",
        description: "عنوان و آدرس منو الزامی است",
        variant: "destructive"
      })
      return
    }

    const newItem: MenuItem = {
      id: Date.now().toString(),
      title: newMenu.title,
      url: newMenu.url,
      icon: newMenu.icon || 'Home',
      order: newMenu.order || menuItems.length + 1,
      parentId: newMenu.parentId
    }

    const updatedItems = [...menuItems, newItem].sort((a, b) => a.order - b.order)
    saveMenuConfiguration(updatedItems)
    setIsMenuDialogOpen(false)
    setNewMenu({ title: '', url: '', icon: 'Home', order: 0 })
  }

  // Edit menu item
  const handleEditMenu = (item: MenuItem) => {
    setEditingMenu(item)
    setNewMenu(item)
    setIsMenuDialogOpen(true)
  }

  // Update menu item
  const handleUpdateMenu = () => {
    if (!editingMenu) return

    const updatedItems = menuItems.map(item =>
      item.id === editingMenu.id
        ? { ...item, ...newMenu }
        : item
    ).sort((a, b) => a.order - b.order)

    saveMenuConfiguration(updatedItems)
    setIsMenuDialogOpen(false)
    setEditingMenu(null)
    setNewMenu({ title: '', url: '', icon: 'Home', order: 0 })
  }

  // Delete menu item
  const handleDeleteMenu = (id: string) => {
    const updatedItems = menuItems.filter(item => item.id !== id)
    saveMenuConfiguration(updatedItems)
  }

  // Check database connection status
  const { data: dbStatus, isLoading: dbLoading, refetch: refetchDbStatus } = useQuery<DatabaseStatus>({
    queryKey: ['/api/database-status'],
    queryFn: async () => {
      const startTime = Date.now()
      try {
        const response = await fetch('/api/database-status')
        const responseTime = Date.now() - startTime
        if (response.ok) {
          return {
            isConnected: true,
            lastChecked: new Date().toLocaleString('fa-IR'),
            responseTime
          }
        }
        return {
          isConnected: false,
          lastChecked: new Date().toLocaleString('fa-IR')
        }
      } catch (error) {
        return {
          isConnected: false,
          lastChecked: new Date().toLocaleString('fa-IR')
        }
      }
    }
  })

  const systemInfo: SystemInfo = {
    version: "1.0.0",
    environment: "Production",
    uptime: "15 روز",
    lastUpdate: "1404/06/25"
  }

  const handleRefreshStatus = async () => {
    setIsRefreshing(true)
    await refetchDbStatus()
    setTimeout(() => setIsRefreshing(false), 1000)
  }

  const handleThemeToggle = () => {
    setTheme(theme === "light" ? "dark" : "light")
  }

  const handleCurrencyToggle = () => {
    setSelectedCurrency(selectedCurrency === "USD" ? "AFN" : "USD")
  }

  const getIconComponent = (iconName: string) => {
    return availableIcons[iconName as keyof typeof availableIcons] || Home
  }

  return (
    <div className="p-6 space-y-6">
      <div>
        <h1 className="text-3xl font-bold flex items-center gap-3">
          <SettingsIcon className="h-8 w-8" />
          تنظیمات
        </h1>
        <p className="text-muted-foreground mt-2">
          مدیریت تنظیمات سیستم و پیکربندی‌های کاربری
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Theme Settings */}
        <Card data-testid="card-theme-settings">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Palette className="h-5 w-5" />
              تنظیمات ظاهری
            </CardTitle>
            <CardDescription>
              مدیریت تم و ظاهر سیستم
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                {theme === "light" ? (
                  <Sun className="h-5 w-5 text-yellow-500" />
                ) : (
                  <Moon className="h-5 w-5 text-blue-500" />
                )}
                <div>
                  <p className="font-medium">تم فعلی</p>
                  <p className="text-sm text-muted-foreground">
                    {theme === "light" ? "روشن" : "تیره"}
                  </p>
                </div>
              </div>
              <Badge variant={theme === "light" ? "default" : "secondary"} data-testid="badge-current-theme">
                {theme === "light" ? "روشن" : "تیره"}
              </Badge>
            </div>
            <Button 
              onClick={handleThemeToggle} 
              variant="outline" 
              className="w-full"
              data-testid="button-toggle-theme"
            >
              تغییر به تم {theme === "light" ? "تیره" : "روشن"}
            </Button>
          </CardContent>
        </Card>

        {/* Currency Settings */}
        <Card data-testid="card-currency-settings">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <DollarSign className="h-5 w-5" />
              تنظیمات ارز
            </CardTitle>
            <CardDescription>
              مدیریت واحد پولی و نمایش مبالغ
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <DollarSign className="h-5 w-5 text-green-500" />
                <div>
                  <p className="font-medium">ارز فعلی</p>
                  <p className="text-sm text-muted-foreground">
                    {selectedCurrency === "USD" ? "دالر آمریکا" : "افغانی افغانستان"}
                  </p>
                </div>
              </div>
              <Badge variant="outline" data-testid="badge-current-currency">
                {selectedCurrency}
              </Badge>
            </div>
            <Button 
              onClick={handleCurrencyToggle} 
              variant="outline" 
              className="w-full"
              data-testid="button-toggle-currency"
            >
              تغییر به {selectedCurrency === "USD" ? "افغانی" : "دالر"}
            </Button>
          </CardContent>
        </Card>

        {/* Database Status */}
        <Card data-testid="card-database-status">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Database className="h-5 w-5" />
              وضعیت دیتابیس
            </CardTitle>
            <CardDescription>
              مشاهده وضعیت اتصال به دیتابیس
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                {dbLoading ? (
                  <Loader2 className="h-5 w-5 animate-spin" />
                ) : dbStatus?.isConnected ? (
                  <CheckCircle className="h-5 w-5 text-green-500" />
                ) : (
                  <AlertCircle className="h-5 w-5 text-red-500" />
                )}
                <div>
                  <p className="font-medium">
                    {dbLoading ? "در حال بررسی..." : dbStatus?.isConnected ? "متصل" : "قطع شده"}
                  </p>
                  <p className="text-sm text-muted-foreground">
                    آخرین بررسی: {dbStatus?.lastChecked || "نامعلوم"}
                  </p>
                  {dbStatus?.responseTime && (
                    <p className="text-xs text-muted-foreground">
                      زمان پاسخ: {dbStatus.responseTime}ms
                    </p>
                  )}
                </div>
              </div>
              <Badge 
                variant={dbStatus?.isConnected ? "default" : "destructive"} 
                data-testid="badge-database-status"
              >
                {dbLoading ? "بررسی..." : dbStatus?.isConnected ? "متصل" : "قطع"}
              </Badge>
            </div>
            <Button 
              onClick={handleRefreshStatus} 
              variant="outline" 
              className="w-full"
              disabled={isRefreshing}
              data-testid="button-refresh-database-status"
            >
              {isRefreshing ? (
                <Loader2 className="h-4 w-4 animate-spin ml-2" />
              ) : (
                <RefreshCw className="h-4 w-4 ml-2" />
              )}
              بررسی مجدد
            </Button>
          </CardContent>
        </Card>

        {/* System Information */}
        <Card data-testid="card-system-info">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Info className="h-5 w-5" />
              اطلاعات سیستم
            </CardTitle>
            <CardDescription>
              اطلاعات نسخه و وضعیت سیستم
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium">نسخه سیستم:</span>
                <Badge variant="outline" data-testid="badge-system-version">
                  {systemInfo.version}
                </Badge>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium">محیط:</span>
                <Badge variant="secondary" data-testid="badge-environment">
                  {systemInfo.environment}
                </Badge>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium">مدت فعالیت:</span>
                <span className="text-sm text-muted-foreground" data-testid="text-uptime">
                  {systemInfo.uptime}
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium">آخرین بروزرسانی:</span>
                <span className="text-sm text-muted-foreground" data-testid="text-last-update">
                  {systemInfo.lastUpdate}
                </span>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Menu Management Section */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle className="flex items-center gap-2">
                <Menu className="h-5 w-5" />
                مدیریت منوها
              </CardTitle>
              <CardDescription>
                اضافه کردن، ویرایش و حذف منوهای سیستم
              </CardDescription>
            </div>
            <Button onClick={() => {
              setEditingMenu(null)
              setNewMenu({ title: '', url: '', icon: 'Home', order: menuItems.length + 1 })
              setIsMenuDialogOpen(true)
            }}>
              <Plus className="h-4 w-4 ml-2" />
              افزودن منو
            </Button>
          </div>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {menuItems.map((item) => {
              const IconComponent = getIconComponent(item.icon)
              return (
                <div
                  key={item.id}
                  className="flex items-center justify-between p-3 border rounded-lg hover:bg-muted/50 transition-colors"
                >
                  <div className="flex items-center gap-3">
                    <IconComponent className="h-5 w-5" />
                    <div>
                      <p className="font-medium">{item.title}</p>
                      <p className="text-sm text-muted-foreground">{item.url}</p>
                      {item.apiEndpoint && (
                        <p className="text-xs text-muted-foreground">
                          API: {item.apiEndpoint}
                        </p>
                      )}
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <Badge variant="outline">ترتیب: {item.order}</Badge>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => handleEditMenu(item)}
                    >
                      <Edit2 className="h-4 w-4" />
                    </Button>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => handleDeleteMenu(item.id)}
                    >
                      <Trash2 className="h-4 w-4 text-red-500" />
                    </Button>
                  </div>
                </div>
              )
            })}
          </div>
        </CardContent>
      </Card>

      {/* Menu Dialog */}
      <Dialog open={isMenuDialogOpen} onOpenChange={setIsMenuDialogOpen}>
        <DialogContent className="sm:max-w-[500px]">
          <DialogHeader>
            <DialogTitle>
              {editingMenu ? 'ویرایش منو' : 'افزودن منوی جدید'}
            </DialogTitle>
            <DialogDescription>
              اطلاعات منو را وارد کنید
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4 py-4">
            <div className="space-y-2">
              <Label htmlFor="menu-title">عنوان منو *</Label>
              <Input
                id="menu-title"
                value={newMenu.title}
                onChange={(e) => setNewMenu({ ...newMenu, title: e.target.value })}
                placeholder="مثال: گزارشات"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="menu-url">آدرس صفحه *</Label>
              <Input
                id="menu-url"
                value={newMenu.url}
                onChange={(e) => setNewMenu({ ...newMenu, url: e.target.value })}
                placeholder="مثال: /reports"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="menu-icon">آیکون</Label>
              <Select
                value={newMenu.icon}
                onValueChange={(value) => setNewMenu({ ...newMenu, icon: value })}
              >
                <SelectTrigger>
                  <SelectValue placeholder="انتخاب آیکون" />
                </SelectTrigger>
                <SelectContent>
                  {Object.keys(availableIcons).map((iconName) => {
                    const IconComponent = availableIcons[iconName as keyof typeof availableIcons]
                    return (
                      <SelectItem key={iconName} value={iconName}>
                        <div className="flex items-center gap-2">
                          <IconComponent className="h-4 w-4" />
                          {iconName}
                        </div>
                      </SelectItem>
                    )
                  })}
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label htmlFor="menu-order">ترتیب نمایش</Label>
              <Input
                id="menu-order"
                type="number"
                value={newMenu.order}
                onChange={(e) => setNewMenu({ ...newMenu, order: parseInt(e.target.value) || 0 })}
                placeholder="1"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="menu-api">API مربوطه</Label>
              <Select
                value={newMenu.apiEndpoint || ''}
                onValueChange={(value) => {
                  const mapping = Object.entries(defaultApiMapping).find(([_, v]) => v.endpoint === value)
                  setNewMenu({ 
                    ...newMenu, 
                    apiEndpoint: value,
                    dataType: mapping ? mapping[1].dataType : undefined
                  })
                }}
              >
                <SelectTrigger>
                  <SelectValue placeholder="انتخاب API" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="">بدون API</SelectItem>
                  {Object.entries(defaultApiMapping).map(([url, config]) => (
                    <SelectItem key={config.endpoint} value={config.endpoint}>
                      {config.endpoint} ({config.dataType})
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              <p className="text-xs text-muted-foreground">
                API که این منو به آن متصل است
              </p>
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setIsMenuDialogOpen(false)}>
              انصراف
            </Button>
            <Button onClick={editingMenu ? handleUpdateMenu : handleAddMenu}>
              {editingMenu ? 'بروزرسانی' : 'افزودن'}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Application Information */}
      <Card data-testid="card-app-info">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Building2 className="h-5 w-5" />
            درباره سیستم مدیریت مرکز تجارتی المدینه
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-3">
              <h3 className="font-semibold text-lg">ویژگی‌های سیستم</h3>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li className="flex items-center gap-2">
                  <CheckCircle className="h-4 w-4 text-green-500" />
                  مدیریت سهم‌داران و کارمندان
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle className="h-4 w-4 text-green-500" />
                  ثبت و پیگیری باقیات مشتریان
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle className="h-4 w-4 text-green-500" />
                  مدیریت رسیدات و عواید
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle className="h-4 w-4 text-green-500" />
                  گزارش‌گیری و تحلیل مالی
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle className="h-4 w-4 text-green-500" />
                  صادرات داده‌ها و چاپ گزارشات
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle className="h-4 w-4 text-green-500" />
                  مدیریت منوی پویا
                </li>
              </ul>
            </div>
            <div className="space-y-3">
              <h3 className="font-semibold text-lg">پشتیبانی از ارزهای مختلف</h3>
              <div className="flex flex-wrap gap-2">
                <Badge variant="outline">دالر آمریکا (USD)</Badge>
                <Badge variant="outline">افغانی افغانستان (AFN)</Badge>
              </div>
              <Separator className="my-4" />
              <div className="text-sm text-muted-foreground">
                <p className="mb-2">
                  <strong>توسعه‌یافته برای:</strong> مرکز تجارتی المدینه
                </p>
                <p>
                  <strong>هدف:</strong> مدیریت جامع عملیات تجاری و مالی
                </p>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
