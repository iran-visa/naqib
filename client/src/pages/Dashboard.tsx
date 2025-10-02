import { useState, useEffect, useRef, useMemo } from "react"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { Separator } from "@/components/ui/separator"
import { Badge } from "@/components/ui/badge"
import {
  Users,
  DollarSign,
  Building2,
  TrendingUp,
  UserCheck,
  Zap,
  Sparkles,
  Receipt,
  Loader2,
  Search,
  Calendar,
  StickyNote,
  AlertTriangle,
  Eye,
  MapPin,
  Phone,
  FileText,
  Archive,
  Printer,
  Download,
  RefreshCw,
  BookOpen,
} from "lucide-react"
import { useQuery, useQueryClient } from "@tanstack/react-query"
import { formatCurrency } from "@/lib/exportUtils"
import { Link, useLocation } from "wouter"
import { useCurrency } from "@/components/CurrencyProvider"
import { PageHeader } from "@/components/PageHeader"

interface DashboardStats {
  shareholdersCount: number;
  employeesCount: number;
  customerBalancesCount: number;
  totalRevenueUSD: number;
  totalRevenueAFN: number;
  totalExpenses: number;
  receiptsCount: number;
  totalReceiptsAmountUSD: number;
  totalReceiptsAmountAFN: number;
  totalExpensesUSD?: number; // Added
  totalExpensesAFN?: number; // Added
  totalCleaningServicesAFN?: number; // Added
  totalElectricityExpensesAFN?: number; // Added
  totalMiscRevenueUSD?: number; // Added
  totalMiscRevenueAFN?: number; // Added
  totalShopRentalsUSD?: number; // Added
  totalCustomerBalanceUSD?: number; // Added
  totalCustomerBalanceAFN?: number; // Added
}

interface ContractExpiry {
  tenantName: string;
  shopNumber: string;
  endDate: string;
  daysRemaining: number;
}

interface RecentNote {
  id: string;
  date: string;
  subject: string;
  content?: string;
}

export default function Dashboard() {
  const [globalSearch, setGlobalSearch] = useState("")
  const [searchResults, setSearchResults] = useState<any[]>([])
  const [isSearchOpen, setIsSearchOpen] = useState(false)
  const [isSearching, setIsSearching] = useState(false)
  const [selectedIndex, setSelectedIndex] = useState(0)
  const searchRef = useRef<HTMLInputElement>(null)
  const [, setLocation] = useLocation()
  const { selectedCurrency, formatCurrencyDisplay, convertCurrency } = useCurrency()
  const queryClient = useQueryClient()

  // Define currentExchangeRate state
  const [currentExchangeRate, setCurrentExchangeRate] = useState(85) // Default AFN to USD rate

  const { data: stats, isLoading: statsLoading, error } = useQuery<DashboardStats>({
    queryKey: ['/api/dashboard-stats'],
    queryFn: async () => {
      const response = await fetch('/api/dashboard-stats')
      if (!response.ok) throw new Error('Failed to fetch stats')
      return response.json()
    }
  })

  const { data: employees = [] } = useQuery({
    queryKey: ['employees'],
    queryFn: async () => {
      const response = await fetch('/api/employees')
      if (!response.ok) throw new Error('Failed to fetch employees')
      return response.json()
    }
  })

  const { data: expenses = [] } = useQuery({
    queryKey: ['expenses'],
    queryFn: async () => {
      const response = await fetch('/api/expenses')
      if (!response.ok) throw new Error('Failed to fetch expenses')
      return response.json()
    }
  })

  // Fetch all data for search functionality
  const { data: shopRentals = [] } = useQuery({
    queryKey: ['/api/shop-rental-revenues'],
    queryFn: async () => {
      const response = await fetch('/api/shop-rental-revenues')
      if (!response.ok) throw new Error('Failed to fetch')
      return response.json()
    }
  });

  const { data: receipts = [] } = useQuery({
    queryKey: ['/api/receipts'],
    queryFn: async () => {
      const response = await fetch('/api/receipts')
      if (!response.ok) throw new Error('Failed to fetch')
      return response.json()
    }
  });

  const { data: customers = [] } = useQuery({
    queryKey: ['/api/customer-balances'],
    queryFn: async () => {
      const response = await fetch('/api/customer-balances')
      if (!response.ok) throw new Error('Failed to fetch')
      return response.json()
    }
  });

  const { data: shareholders = [] } = useQuery({
    queryKey: ['/api/shareholders'],
    queryFn: async () => {
      const response = await fetch('/api/shareholders')
      if (!response.ok) throw new Error('Failed to fetch')
      return response.json()
    }
  });

  // Fetch contract expiry data
  const { data: expiringContracts = [] } = useQuery<ContractExpiry[]>({
    queryKey: ['/api/expiring-contracts'],
    queryFn: async () => {
      const response = await fetch('/api/expiring-contracts')
      if (!response.ok) throw new Error('Failed to fetch')
      return response.json()
    }
  });

  // Fetch recent notes
  const { data: recentNotes = [] } = useQuery({
    queryKey: ['recent-notes'],
    queryFn: async () => {
      const response = await fetch('/api/recent-notes')
      if (!response.ok) {
        throw new Error('Network response was not ok')
      }
      return response.json()
    }
  })

  // Fetch archived electricity expenses for dashboard
  const { data: archivedElectricityData = [] } = useQuery({
    queryKey: ['archived-electricity-dashboard'],
    queryFn: async () => {
      const response = await fetch('/api/archived-electricity-expenses')
      if (!response.ok) {
        throw new Error('Network response was not ok')
      }
      return response.json()
    }
  })

  // Update exchange rate
  useEffect(() => {
    // Exchange rate functionality implementation
    setCurrentExchangeRate(85) // Set default rate
  }, [])

  // Enhanced search functionality with auto-complete
  useEffect(() => {
    const searchTerm = globalSearch.trim().toLowerCase()

    if (searchTerm.length < 1) {
      setSearchResults([])
      setIsSearchOpen(false)
      setIsSearching(false)
      return
    }

    setIsSearching(true)

    // Debounce search to avoid too many updates
    const timeoutId = setTimeout(() => {
      const results: any[] = []

      // Helper function for safe string conversion and lowercasing
      const low = (v: any) => String(v ?? "").toLowerCase()

      // Search in shop rentals (tenants and shop numbers)
      if (shopRentals && shopRentals.length > 0) {
        shopRentals.forEach((rental: any) => {
          const tenantMatch = low(rental.tenantName).includes(searchTerm)
          const shopMatch = low(rental.shopNumber).includes(searchTerm)
          const phoneMatch = low(rental.phone).includes(searchTerm)

          if (tenantMatch || shopMatch || phoneMatch) {
            const baseAmount = parseFloat(rental.monthlyRentDollar || "0")
            const rentAmount = selectedCurrency === 'USD' ?
              baseAmount :
              convertCurrency(baseAmount, 'USD', 'AFN')

            results.push({
              type: 'rental',
              title: `دکان ${rental.shopNumber} - ${rental.tenantName}`,
              subtitle: `کرایه: ${formatCurrencyDisplay(rentAmount.toString())}`,
              icon: Building2,
              href: `/customer-account/${encodeURIComponent(rental.tenantName)}`,
              data: rental
            })
          }
        })
      }

      // Search in customers
      if (customers && customers.length > 0) {
        customers.forEach((customer: any) => {
          const nameMatch = customer.tenantName?.toLowerCase().includes(searchTerm)

          if (nameMatch) {
            const baseBalance = parseFloat(customer.totalBalance || "0")
            const balanceAmount = selectedCurrency === 'USD' ?
              baseBalance :
              convertCurrency(baseBalance, 'USD', 'AFN')

            results.push({
              type: 'customer',
              title: customer.tenantName,
              subtitle: `باقیات: ${formatCurrencyDisplay(balanceAmount.toString())}`,
              icon: Users,
              href: `/customer-account/${encodeURIComponent(customer.tenantName)}`,
              data: customer
            })
          }
        })
      }

      // Search in receipts
      if (receipts && receipts.length > 0) {
        receipts.forEach((receipt: any) => {
          const receiptMatch = receipt.receiptNumber?.toLowerCase().includes(searchTerm)
          const tenantMatch = receipt.tenantName?.toLowerCase().includes(searchTerm)

          if (receiptMatch || tenantMatch) {
            const receiptAmount = parseFloat(receipt.amountPaid || '0')
            const convertedAmount = convertCurrency(receiptAmount, receipt.currency as 'USD' | 'AFN', selectedCurrency)

            results.push({
              type: 'receipt',
              title: `رسید ${receipt.receiptNumber}`,
              subtitle: `${receipt.tenantName} - ${formatCurrencyDisplay(convertedAmount.toString())}`,
              icon: Receipt,
              href: '/receipts',
              data: receipt
            })
          }
        })
      }

      // Search in employees
      if (employees && employees.length > 0) {
        employees.forEach((employee: any) => {
          const nameMatch = employee.name?.toLowerCase().includes(searchTerm)
          const positionMatch = employee.position?.toLowerCase().includes(searchTerm)

          if (nameMatch || positionMatch) {
            const baseSalary = parseFloat(employee.monthlySalaryAfghani || "0")
            const salaryAmount = selectedCurrency === 'AFN' ?
              baseSalary :
              convertCurrency(baseSalary, 'AFN', 'USD')

            results.push({
              type: 'employee',
              title: employee.name,
              subtitle: `${employee.position} - ${formatCurrencyDisplay(salaryAmount.toString())}`,
              icon: UserCheck,
              href: '/employees',
              data: employee
            })
          }
        })
      }

      // Search in shareholders
      if (shareholders && shareholders.length > 0) {
        shareholders.forEach((shareholder: any) => {
          const nameMatch = shareholder.name?.toLowerCase().includes(searchTerm)

          if (nameMatch) {
            results.push({
              type: 'shareholder',
              title: shareholder.name,
              subtitle: `سهام: ${shareholder.sharePercentage}%`,
              icon: Users,
              href: '/shareholders',
              data: shareholder
            })
          }
        })
      }

      // Limit results and set them
      setSearchResults(results.slice(0, 15))
      setIsSearchOpen(globalSearch.length > 0)
      setIsSearching(false)
    }, 300)

    return () => clearTimeout(timeoutId)
  }, [globalSearch, shopRentals, customers, receipts, employees, shareholders])

  const handleGlobalSearch = () => {
    if (!globalSearch.trim()) return
    // Focus will trigger search results to show
    searchRef.current?.focus()
  }

  const handleSearchResultClick = (result: any) => {
    setIsSearchOpen(false)
    setGlobalSearch("")
  }

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (!isSearchOpen || searchResults.length === 0) return

    switch (e.key) {
      case 'ArrowDown':
        e.preventDefault()
        setSelectedIndex(prev => Math.min(prev + 1, searchResults.length - 1))
        break
      case 'ArrowUp':
        e.preventDefault()
        setSelectedIndex(prev => Math.max(prev - 1, 0))
        break
      case 'Enter':
        e.preventDefault()
        if (searchResults[selectedIndex]) {
          setLocation(searchResults[selectedIndex].href)
          handleSearchResultClick(searchResults[selectedIndex])
        }
        break
      case 'Escape':
        e.preventDefault()
        setIsSearchOpen(false)
        setGlobalSearch("")
        searchRef.current?.blur()
        break
    }
  }

  // Reset selected index when search results change
  useEffect(() => {
    setSelectedIndex(0)
  }, [searchResults])

  // Auto-refresh dashboard stats every 30 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      queryClient.invalidateQueries({ queryKey: ['/api/dashboard-stats'] })
    }, 30000)

    return () => clearInterval(interval)
  }, [queryClient])

  // Combined calculation for customer balances with advance payments
  const { data: balances = [] } = useQuery({
    queryKey: ['/api/customer-balances'],
    queryFn: async () => {
      const response = await fetch('/api/customer-balances')
      if (!response.ok) throw new Error('Failed to fetch')
      return response.json()
    }
  });

  // New section to display customer balances with advance payment details
  const CustomerBalancesSection = () => (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <DollarSign className="h-5 w-5" />
          باقیات و پیش‌پرداخت مشتریان
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {balances.map((balance: any) => {
            // Find all receipts for this customer, including those without customerBalanceId
            const customerReceipts = receipts.filter((receipt: any) =>
              receipt.tenantName?.toLowerCase() === balance.tenantName?.toLowerCase()
            )

            // Find related shop rentals for this customer
            const customerRentals = shopRentals.filter((rental: any) =>
              rental.tenantName?.toLowerCase() === balance.tenantName?.toLowerCase()
            )

            const totalPaid = customerReceipts.reduce((sum: number, receipt: any) => {
              const amount = parseFloat(receipt.amountPaid || "0")
              const convertedAmount = receipt.currency === "AFN" ?
                convertCurrency(amount, 'AFN', 'USD') : amount
              return sum + convertedAmount
            }, 0)

            // Calculate advance payments from receipts (more accurate)
            const totalAdvancePayments = customerReceipts
              .filter((receipt: any) => receipt.description?.includes('پیش پرداخت') || receipt.description?.includes('advance'))
              .reduce((sum: number, receipt: any) => {
                const amount = parseFloat(receipt.amountPaid || "0")
                const convertedAmount = receipt.currency === "AFN" ?
                  convertCurrency(amount, 'AFN', 'USD') : amount
                return sum + convertedAmount
              }, 0)

            const remainingBalance = parseFloat(balance.totalBalance || "0")

            return (
              <div key={balance.id} className="border rounded-lg p-4">
                <div className="flex justify-between items-center mb-3">
                  <div>
                    <h3 className="font-semibold text-lg">{balance.tenantName}</h3>
                    <div className="text-sm text-muted-foreground space-y-1">
                      <div>
                        باقیات: <span className={remainingBalance > 0 ? 'text-red-600 font-medium' : remainingBalance < 0 ? 'text-green-600 font-medium' : ''}>{formatCurrencyDisplay(
                          (selectedCurrency === 'USD' ?
                            Math.abs(remainingBalance) :
                            convertCurrency(Math.abs(remainingBalance), 'USD', 'AFN')
                          ).toString()
                        )}</span>
                      </div>
                      <div>
                        مجموع پرداختی: <span className="text-green-600 font-medium">{formatCurrencyDisplay(
                          (selectedCurrency === 'USD' ?
                            totalPaid :
                            convertCurrency(totalPaid, 'USD', 'AFN')
                          ).toString()
                        )}</span>
                      </div>
                      {totalAdvancePayments > 0 && (
                        <div>
                          پیش پرداخت: <span className="text-blue-600 font-medium">{formatCurrencyDisplay(
                            (selectedCurrency === 'USD' ?
                              totalAdvancePayments :
                              convertCurrency(totalAdvancePayments, 'USD', 'AFN')
                            ).toString()
                          )}</span>
                        </div>
                      )}
                    </div>
                  </div>
                  <div className="text-sm text-muted-foreground">
                    {customerReceipts.length} رسید
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      </CardContent>
    </Card>
  )


  if (statsLoading) {
    return (
      <div className="p-6 space-y-6">
        <PageHeader title="داشبورد مرکز تجارتی المدینه" description="خوش آمدید به سیستم مدیریت مرکز تجارتی" />
        <div className="flex items-center justify-center h-40">
          <Loader2 className="h-8 w-8 animate-spin" />
          <span className="mr-2">در حال بارگذاری...</span>
        </div>
      </div>
    );
  }

  // Error handling should be more specific if needed, but for now, a general message.
  if (error) {
     return (
      <div className="p-6 space-y-6">
        <PageHeader title="داشبورد مرکز تجارتی المدینه" description="خوش آمدید به سیستم مدیریت مرکز تجارتی" />
        <div className="flex items-center justify-center h-40">
          <p className="text-red-600">خطا در بارگذاری اطلاعات</p>
        </div>
      </div>
    );
  }

  const dashboardCards = [
    {
      title: "تعداد سهم‌داران",
      value: stats?.shareholdersCount || 0,
      icon: Users,
      color: "text-blue-600",
    },
    {
      title: "عواید دلاری ($)",
      value: formatCurrencyDisplay((stats?.totalRevenueUSD || 0).toString(), 'USD'),
      icon: TrendingUp,
      color: "text-green-600",
    },
    {
      title: "عواید افغانی (؋)",
      value: formatCurrencyDisplay((stats?.totalRevenueAFN || 0).toString(), 'AFN'),
      icon: TrendingUp,
      color: "text-green-700",
    },
    {
      title: "تعداد باقیات مشتریان",
      value: stats?.customerBalancesCount || 0,
      icon: DollarSign,
      color: "text-orange-600",
    },
    {
      title: "تعداد رسیدات",
      value: stats?.receiptsCount || 0,
      icon: Receipt,
      color: "text-purple-600",
    },
    {
      title: "رسیدات دلاری ($)",
      value: formatCurrencyDisplay((stats?.totalReceiptsAmountUSD || 0).toString(), 'USD'),
      icon: FileText,
      color: "text-teal-600",
    },
    {
      title: "رسیدات افغانی (؋)",
      value: formatCurrencyDisplay((stats?.totalReceiptsAmountAFN || 0).toString(), 'AFN'),
      icon: FileText,
      color: "text-teal-700",
    },
  ]

  const recentActivities = [
    { type: "پرداخت کرایه", tenant: "احمد حسینی", amount: "300$", date: "1404/06/25" },
    { type: "ثبت صرفیه برق", tenant: "محمد رضایی", amount: "150 کیلووات", date: "1404/06/24" },
    { type: "خدمات صفایی", tenant: "علی احمدی", amount: "50$", date: "1404/06/23" },
    { type: "پرداخت معاش", employee: "حسن کریمی", amount: "25000؋", date: "1404/06/22" },
  ]

  return (
    <div className="p-6 space-y-6">
      <PageHeader title="داشبورد مرکز تجارتی المدینه" description="خوش آمدید به سیستم مدیریت مرکز تجارتی" />

      {/* Enhanced Global Search with Auto-complete */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Search className="h-5 w-5" />
            جستجوی عمومی
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="relative">
            <Popover open={isSearchOpen} onOpenChange={setIsSearchOpen}>
              <PopoverTrigger asChild>
                <div className="flex gap-2">
                  <div className="relative flex-1">
                    <Input
                      ref={searchRef}
                      placeholder="جستجو در تمام بخش‌ها... (حداقل 1 حرف برای نتایج)"
                      value={globalSearch}
                      onChange={(e) => setGlobalSearch(e.target.value)}
                      onFocus={() => setIsSearchOpen(globalSearch.length > 0)}
                      onKeyDown={handleKeyDown}
                      className="flex-1"
                      data-testid="input-global-search"
                    />
                    {isSearching && (
                      <Loader2 className="h-4 w-4 animate-spin absolute left-3 top-1/2 transform -translate-y-1/2" />
                    )}
                  </div>
                  <Button onClick={handleGlobalSearch} data-testid="button-global-search">
                    <Search className="h-4 w-4 ml-2" />
                    جستجو
                  </Button>
                </div>
              </PopoverTrigger>

              <PopoverContent className="w-[400px] p-0" align="start" data-testid="popover-search-results">
                <div className="max-h-96 overflow-y-auto">
                  {searchResults.length > 0 ? (
                    <div className="space-y-1 p-2">
                      <div className="px-2 py-1 text-xs font-medium text-muted-foreground">
                        نتایج جستجو ({searchResults.length})
                      </div>

                      {searchResults.map((result, index) => (
                        <Link key={index} href={result.href}>
                          <div
                            onClick={() => handleSearchResultClick(result)}
                            className={`flex items-center gap-3 p-3 rounded-md hover-elevate cursor-pointer ${
                              index === selectedIndex ? 'bg-accent' : ''
                            }`}
                            data-testid={`search-result-${index}`}
                          >
                            <result.icon className="h-4 w-4 text-muted-foreground flex-shrink-0" />
                            <div className="flex-1 min-w-0">
                              <div className="font-medium text-sm truncate">
                                {result.title}
                              </div>
                              <div className="text-xs text-muted-foreground truncate">
                                {result.subtitle}
                              </div>
                            </div>
                            <Badge variant="outline" className="text-xs">
                              {result.type === 'rental' && 'کرایه'}
                              {result.type === 'customer' && 'مشتری'}
                              {result.type === 'receipt' && 'رسید'}
                              {result.type === 'employee' && 'کارمند'}
                              {result.type === 'shareholder' && 'سهم‌دار'}
                            </Badge>
                          </div>
                        </Link>
                      ))}

                      {searchResults.length === 15 && (
                        <div className="px-2 py-1 text-xs text-muted-foreground text-center border-t">
                          نتایج بیشتری موجود است...
                        </div>
                      )}
                    </div>
                  ) : globalSearch.length > 0 && !isSearching ? (
                    <div className="p-4 text-center text-muted-foreground">
                      نتیجه‌ای برای "{globalSearch}" یافت نشد
                    </div>
                  ) : null}
                </div>
              </PopoverContent>
            </Popover>
          </div>

          {globalSearch.length > 0 && (
            <div className="mt-2 text-xs text-muted-foreground">
              جستجو در: مستاجرین، شماره دکان‌ها، رسیدات، کارمندان، سهم‌داران
            </div>
          )}
        </CardContent>
      </Card>

      {/* Tutorial Quick Access */}
      <Card className="border-blue-200 bg-gradient-to-br from-blue-50 to-blue-100/50">
        <CardContent className="pt-6">
          <div className="flex items-center justify-between">
            <div className="space-y-2">
              <h3 className="text-lg font-bold text-blue-900">آموزش سیستم</h3>
              <p className="text-sm text-blue-700">راهنمای گام‌به‌گام استفاده از سیستم</p>
            </div>
            <Link href="/tutorial">
              <Button className="bg-blue-600 hover:bg-blue-700">
                <BookOpen className="h-4 w-4 ml-2" />
                شروع آموزش
              </Button>
            </Link>
          </div>
        </CardContent>
      </Card>

      {/* Main Dashboard Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {dashboardCards.map((card, index) => (
          <Card key={index}>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">{card.title}</CardTitle>
              <card.icon className={`h-4 w-4 text-muted-foreground ${card.color}`} />
            </CardHeader>
            <CardContent>
              <div className={`text-2xl font-bold ${card.color}`}>{card.value}</div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Financial Summary */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <Card>
          <CardHeader>
            <CardTitle className="text-lg">عواید رسیدات</CardTitle>
          </CardHeader>
          <CardContent className="space-y-2">
            <div className="flex justify-between">
              <span>دالری:</span>
              <span className="font-bold text-green-600">${stats.totalReceiptsAmountUSD?.toFixed(2) || '0.00'}</span>
            </div>
            <div className="flex justify-between">
              <span>افغانی:</span>
              <span className="font-bold text-green-600">{stats.totalReceiptsAmountAFN?.toLocaleString() || '0'} ؋</span>
            </div>
            <div className="flex justify-between text-sm text-muted-foreground">
              <span>تعداد رسیدات:</span>
              <span>{stats.receiptsCount}</span>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-lg">مصارفات</CardTitle>
          </CardHeader>
          <CardContent className="space-y-2">
            <div className="flex justify-between">
              <span>دالری:</span>
              <span className="font-bold text-red-600">${stats.totalExpensesUSD?.toFixed(2) || '0.00'}</span>
            </div>
            <div className="flex justify-between">
              <span>افغانی:</span>
              <span className="font-bold text-red-600">{stats.totalExpensesAFN?.toLocaleString() || '0'} ؋</span>
            </div>
            <div className="flex justify-between">
              <span>صفایی:</span>
              <span className="font-bold text-blue-600">{stats.totalCleaningServicesAFN?.toLocaleString() || '0'} ؋</span>
            </div>
            <div className="flex justify-between">
              <span>برق:</span>
              <span className="font-bold text-orange-600">{stats.totalElectricityExpensesAFN?.toLocaleString() || '0'} ؋</span>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-lg">عواید متفرقه</CardTitle>
          </CardHeader>
          <CardContent className="space-y-2">
            <div className="flex justify-between">
              <span>دالری:</span>
              <span className="font-bold text-purple-600">${stats.totalMiscRevenueUSD?.toFixed(2) || '0.00'}</span>
            </div>
            <div className="flex justify-between">
              <span>افغانی:</span>
              <span className="font-bold text-purple-600">{stats.totalMiscRevenueAFN?.toLocaleString() || '0'} ؋</span>
            </div>
            <div className="flex justify-between text-sm text-muted-foreground">
              <span>کرایه دکاکین:</span>
              <span>${stats.totalShopRentalsUSD?.toFixed(2) || '0.00'}</span>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Customer Balances Summary */}
      <Card>
        <CardHeader>
          <CardTitle className="text-lg">خلاصه باقیات مشتریان</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="text-center">
              <div className="text-2xl font-bold text-blue-600">${stats.totalCustomerBalanceUSD?.toFixed(2) || '0.00'}</div>
              <div className="text-sm text-muted-foreground">باقیات دالری</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-green-600">{stats.totalCustomerBalanceAFN?.toLocaleString() || '0'} ؋</div>
              <div className="text-sm text-muted-foreground">باقیات افغانی</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-orange-600">{stats.customerBalancesCount}</div>
              <div className="text-sm text-muted-foreground">تعداد مشتریان</div>
            </div>
          </div>
        </CardContent>
      </Card>


      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Contract Expiry */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <AlertTriangle className="h-5 w-5 text-orange-500" />
              انقضای قراردادها
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {expiringContracts.length === 0 ? (
                <p className="text-muted-foreground text-center py-4">
                  هیچ قرار داد منقضی شده‌ای یافت نشد
                </p>
              ) : (
                expiringContracts.slice(0, 5).map((contract, index) => (
                  <div
                    key={index}
                    className={`flex items-center justify-between p-3 rounded-lg ${
                      contract.daysRemaining <= 7 ? 'bg-red-50 border border-red-200' :
                      contract.daysRemaining <= 30 ? 'bg-orange-50 border border-orange-200' :
                      'bg-muted/50'
                    }`}
                  >
                    <div>
                      <p className="font-medium">{contract.tenantName}</p>
                      <p className="text-sm text-muted-foreground">
                        دکان شماره {contract.shopNumber}
                      </p>
                    </div>
                    <div className="text-sm">
                      <div className={`font-medium ${
                        contract.daysRemaining <= 7 ? 'text-red-600' :
                        contract.daysRemaining <= 30 ? 'text-orange-600' :
                        'text-muted-foreground'
                      }`}>
                        {contract.daysRemaining} روز باقی مانده
                      </div>
                      <div className="text-muted-foreground">
                        {contract.endDate}
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>
          </CardContent>
        </Card>

        {/* Electricity Archive Periods Section */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Archive className="h-5 w-5" />
              دوره‌های آرشیو صرفیه برق
            </CardTitle>
            <CardDescription>
              مشاهده و مدیریت دوره‌های آرشیو شده صرفیه برق
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="flex justify-center">
              <Button
                onClick={() => window.location.href = "/archived-data"}
                variant="outline"
                className="flex items-center gap-2"
              >
                <Archive className="h-4 w-4" />
                مشاهده تمام داده‌های آرشیو
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Recent Activity Section */}
        <div className="grid gap-6 md:grid-cols-2">
          {/* Recent Notes */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <StickyNote className="h-5 w-5" />
                آخرین یادداشت‌ها
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {recentNotes.length === 0 ? (
                  <p className="text-muted-foreground text-center py-4">
                    هیچ یادداشتی یافت نشد
                  </p>
                ) : (
                  recentNotes.slice(0, 5).map((note, index) => (
                    <div
                      key={index}
                      className="flex items-center justify-between p-3 rounded-lg bg-muted/50"
                    >
                      <div className="flex-1">
                        <p className="font-medium">{note.subject}</p>
                        {note.content && (
                          <p className="text-sm text-muted-foreground truncate max-w-xs">
                            {note.content}
                          </p>
                        )}
                      </div>
                      <div className="text-sm text-muted-foreground">
                        {note.date}
                      </div>
                    </div>
                  ))
                )}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Activities and Financial Summary */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Receipt className="h-5 w-5" />
              فعالیت‌های اخیر
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {recentActivities.map((activity, index) => (
                <div
                  key={index}
                  className="flex items-center justify-between p-3 rounded-lg bg-muted/50"
                >
                  <div>
                    <p className="font-medium">{activity.type}</p>
                    <p className="text-sm text-muted-foreground">
                      {activity.tenant || activity.employee} - {activity.amount}
                    </p>
                  </div>
                  <div className="text-sm text-muted-foreground">
                    {activity.date}
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Sparkles className="h-5 w-5" />
              خلاصه مالی ماهانه
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <span>کل عواید:</span>
                <span className="font-bold text-green-600">
                  {formatCurrencyDisplay(
                    (selectedCurrency === 'USD' ?
                      ((stats?.totalRevenueUSD || 0) + convertCurrency(stats?.totalRevenueAFN || 0, 'AFN', 'USD')) :
                      (convertCurrency(stats?.totalRevenueUSD || 0, 'USD', 'AFN') + (stats?.totalRevenueAFN || 0))
                    ).toString()
                  )}
                </span>
              </div>
              <div className="flex justify-between items-center">
                <span>کل مصارف:</span>
                <span className="font-bold text-red-600">
                  {formatCurrencyDisplay(
                    (selectedCurrency === 'USD' ?
                      (stats?.totalExpenses || 0) :
                      convertCurrency(stats?.totalExpenses || 0, 'USD', 'AFN'))
                    .toString()
                  )}
                </span>
              </div>
              <div className="border-t pt-2">
                <div className="flex justify-between items-center">
                  <span className="font-medium">سود خالص:</span>
                  <span className="font-bold text-primary">
                    {formatCurrencyDisplay(
                      (selectedCurrency === 'USD' ?
                        (((stats?.totalRevenueUSD || 0) + convertCurrency(stats?.totalRevenueAFN || 0, 'AFN', 'USD')) - (stats?.totalExpenses || 0)) :
                        ((convertCurrency(stats?.totalRevenueUSD || 0, 'USD', 'AFN') + (stats?.totalRevenueAFN || 0)) - convertCurrency(stats?.totalExpenses || 0, 'USD', 'AFN'))
                      ).toString()
                    )}
                  </span>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Render the new Customer Balances Section */}
      <CustomerBalancesSection />
    </div>
  )
}