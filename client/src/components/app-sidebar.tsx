import { 
  Building2, 
  Users, 
  DollarSign, 
  UserCheck, 
  Sparkles, 
  Receipt, 
  Zap, 
  Home,
  PieChart,
  Download,
  StickyNote,
  TrendingDown,
  Settings,
  Printer,
  Archive,
  ChevronDown,
  Search,
  FileText,
  ShoppingCart,
  Briefcase,
  FileCheck,
  Wallet,
  ClipboardList,
  BookOpen,
} from "lucide-react"
import { Link, useLocation } from "wouter"
import { useState, useEffect } from "react"
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarHeader,
  SidebarMenuSub,
  SidebarMenuSubItem,
  SidebarMenuSubButton,
} from "@/components/ui/sidebar"
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible"

// آیکون‌های موجود
const availableIcons: Record<string, any> = {
  Home, Users, Receipt, TrendingDown, Zap, Sparkles, FileText, Search,
  Archive, Printer, ClipboardList, PieChart, ShoppingCart, Briefcase,
  FileCheck, Wallet, UserCheck, Building2, DollarSign, StickyNote, Download, Settings, BookOpen
}

// ساختار منوی پیش‌فرض
const defaultMenuStructure = [
  {
    title: "صفحه اصلی",
    url: "/",
    icon: Home,
  },
  {
    title: "عواید",
    icon: TrendingDown,
    submenu: [
      {
        title: "قرارداد دکاکین",
        url: "/shop-rental",
        icon: Building2,
      },
      {
        title: "رسیدات",
        url: "/receipts",
        icon: Receipt,
      },
      {
        title: "عواید متفرقه",
        url: "/miscellaneous-revenue",
        icon: Wallet,
      },
      {
        title: "خدمات صفایی",
        url: "/cleaning-services",
        icon: Sparkles,
      },
      {
        title: "صرفیه برق",
        url: "/electricity-expenses",
        icon: Zap,
      },
    ],
  },
  {
    title: "مصارفات",
    icon: TrendingDown,
    submenu: [
      {
        title: "معاشات کارمندان",
        url: "/employees",
        icon: UserCheck,
      },
      {
        title: "خریداری‌ها",
        url: "/expenses?type=purchase",
        icon: ShoppingCart,
      },
      {
        title: "بل برق",
        url: "/expenses?type=electricity",
        icon: Zap,
      },
      {
        title: "مصارفات متفرقه",
        url: "/expenses?type=misc",
        icon: FileCheck,
      },
      {
        title: "مصارفات دولتی",
        url: "/expenses?type=government",
        icon: Briefcase,
      },
    ],
  },
  {
    title: "باقیات",
    icon: ClipboardList,
    submenu: [
      {
        title: "باقیات کرایه دکاکین",
        url: "/customer-balances?type=rent",
        icon: Building2,
      },
      {
        title: "باقیات صرفیه برق",
        url: "/customer-balances?type=electricity",
        icon: Zap,
      },
      {
        title: "باقیات خدمات صفایی",
        url: "/customer-balances?type=cleaning",
        icon: Sparkles,
      },
      {
        title: "باقیات متفرقه",
        url: "/customer-balances?type=misc",
        icon: DollarSign,
      },
    ],
  },
  {
    title: "توزیع/سهم‌بندی شرکا",
    url: "/revenue-distribution",
    icon: PieChart,
  },
  {
    title: "سهم‌داران",
    url: "/shareholders",
    icon: Users,
  },
  {
    title: "گزارشات",
    url: "/print",
    icon: FileText,
  },
  {
    title: "آرشیف",
    url: "/archived-data",
    icon: Archive,
  },
  {
    title: "چاپ",
    url: "/print",
    icon: Printer,
  },
  {
    title: "جستجوی عمومی",
    url: "/export",
    icon: Search,
  },
  {
    title: "آموزش سیستم",
    url: "/tutorial",
    icon: BookOpen,
  },
  {
    title: "تنظیمات",
    url: "/settings",
    icon: Settings,
  },
]

export function AppSidebar() {
  const [location] = useLocation()
  const [openMenus, setOpenMenus] = useState<string[]>([])
  const [isHovered, setIsHovered] = useState(false)
  const [menuStructure, setMenuStructure] = useState<any[]>(defaultMenuStructure)

  // بارگذاری پیکربندی منو از localStorage
  useEffect(() => {
    const savedMenu = localStorage.getItem('menuConfiguration')
    if (savedMenu) {
      try {
        const parsedMenu = JSON.parse(savedMenu)
        // تبدیل نام آیکون به کامپوننت واقعی
        const menuWithIcons = parsedMenu.map((item: any) => ({
          ...item,
          icon: availableIcons[item.icon] || Home
        }))
        setMenuStructure([...menuWithIcons, ...defaultMenuStructure.slice(-1)]) // همیشه تنظیمات را در انتها نگه دار
      } catch (error) {
        console.error('Error loading menu configuration:', error)
        setMenuStructure(defaultMenuStructure)
      }
    }
  }, [])

  const toggleMenu = (title: string) => {
    setOpenMenus(prev => 
      prev.includes(title) 
        ? prev.filter(t => t !== title)
        : [...prev, title]
    )
  }

  const isSubmenuActive = (submenu: any[]) => {
    return submenu.some(item => {
      const baseUrl = item.url.split('?')[0]
      return location === baseUrl || location.startsWith(baseUrl + '/')
    })
  }

  return (
    <Sidebar 
      side="right" 
      collapsible="offcanvas"
      className="transition-all duration-300"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      style={{
        width: isHovered ? 'var(--sidebar-width)' : 'var(--sidebar-width-icon)'
      }}
    >
      <SidebarHeader className="p-6">
        <div className="flex items-center gap-2">
          <Building2 className="h-8 w-8 text-primary" />
          {isHovered && (
            <div>
              <h2 className="text-lg font-bold">مرکز تجارتی المدینه</h2>
              <p className="text-sm text-muted-foreground">سیستم مدیریت</p>
            </div>
          )}
        </div>
      </SidebarHeader>
      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupLabel>منوی اصلی</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu className="space-y-1">
              {menuStructure.map((item) => {
                if (item.submenu) {
                  return (
                    <Collapsible
                      key={item.title}
                      open={openMenus.includes(item.title)}
                      onOpenChange={() => toggleMenu(item.title)}
                      className="mb-1"
                    >
                      <SidebarMenuItem>
                        <CollapsibleTrigger asChild>
                          <SidebarMenuButton
                            data-testid={`button-${item.title.replace(/\s+/g, '-').toLowerCase()}`}
                            isActive={isSubmenuActive(item.submenu)}
                            className="w-full"
                          >
                            <item.icon />
                            {isHovered && <span>{item.title}</span>}
                            {isHovered && <ChevronDown className={`mr-auto transition-transform ${openMenus.includes(item.title) ? 'rotate-180' : ''}`} />}
                          </SidebarMenuButton>
                        </CollapsibleTrigger>
                        <CollapsibleContent className="mt-1">
                          <SidebarMenuSub className="mr-4 space-y-1 border-r pr-2">
                            {item.submenu.map((subItem) => (
                              <SidebarMenuSubItem key={subItem.title}>
                                <SidebarMenuSubButton
                                  asChild
                                  isActive={location === subItem.url || location.startsWith(subItem.url.split('?')[0] + '/')}
                                  data-testid={`link-${subItem.title.replace(/\s+/g, '-').toLowerCase()}`}
                                >
                                  <Link href={subItem.url}>
                                    <subItem.icon className="h-4 w-4" />
                                    <span>{subItem.title}</span>
                                  </Link>
                                </SidebarMenuSubButton>
                              </SidebarMenuSubItem>
                            ))}
                          </SidebarMenuSub>
                        </CollapsibleContent>
                      </SidebarMenuItem>
                    </Collapsible>
                  )
                }

                return (
                  <SidebarMenuItem key={item.title}>
                    <SidebarMenuButton
                      asChild
                      isActive={location === item.url}
                      data-testid={`link-${item.title.replace(/\s+/g, '-').toLowerCase()}`}
                    >
                      <Link href={item.url}>
                        <item.icon />
                        {isHovered && <span>{item.title}</span>}
                      </Link>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                )
              })}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>
    </Sidebar>
  )
}
