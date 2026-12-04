"use client"

import * as React from "react"
import { Bell, LayoutDashboard, Settings, ShieldCheck, Target, TrendingUp } from "lucide-react"

import "@/registry/naf/ui/naf-app-shell.css"
import { NafLogo } from "@/registry/naf/brand/naf-logo"
import { formatNumber, formatPercent } from "@/registry/naf/lib/format"
import {
  AppearanceSettings,
  applyAppearance,
  parseAppearance,
  readCachedAppearance,
  type AppearancePrefs,
} from "@/registry/naf/ui/appearance-settings"
import { Button } from "@/registry/naf/ui/button"
import { PageHeader } from "@/registry/naf/ui/page-header"
import { StatCard } from "@/registry/naf/ui/stat-card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/registry/naf/ui/tabs"
import {
  AccountMenu,
  AppContent,
  AppHeader,
  AppMain,
  AppShell,
  Breadcrumbs,
  HeaderEnd,
  HeaderStart,
  MenuButton,
  NavCount,
  Page,
  PanelToggle,
  Rail,
  RailItem,
  ShellBackdrop,
  Sidebar,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarNav,
  navLinkClassName,
  type RailPlatform,
} from "@/registry/naf/ui/app-shell"

// معاينة الهيكل بطبقاته الثلاث. الأسماء والأقسام من naf-terms.md، والمنصات
// بيانات كما تعيدها لوحة الإدارة. معاملات العنوان للفحص:
//   ?dark=1   الوضع الداكن     ?dir=ltr   الاتجاه اللاتيني
//   ?many=1   ست عشرة منصة — لفحص تمرير الشريط حين تكثر المنصات
//   ?bare=1   منصاتٌ بلا أيقونة مختارة — لفحص بديل الحروف
//   ?glass=light|medium|clear   ?backdrop=mint|sunset|violet|neutral   ?motion=off

const PLATFORMS: RailPlatform[] = [
  { id: "manager", name: "إدارة الشركة", href: "#", icon: "briefcase-business" },
  { id: "legal", name: "مستشار ناف", href: "#", icon: "library-big" },
  { id: "marketing", name: "التسويق", href: "#", icon: "radio" },
  { id: "forms", name: "الاستبانات", href: "#", icon: "clipboard-check" },
  { id: "accountant", name: "المحاسب", href: "#", icon: "calculator" },
  { id: "reports", name: "التقارير", href: "#", icon: "file-chart-column" },
]

// منصاتٌ افتراضية لفحص التوسّع فقط — ليست أسماءً مسجّلة.
const MORE: RailPlatform[] = Array.from({ length: 10 }, (_, i) => ({
  id: `extra-${i + 7}`,
  name: `منصة تجريبية ${i + 7}`,
  href: "#",
  icon: null,
}))

export default function ShellPreview() {
  const [params, setParams] = React.useState({ many: false, bare: false })
  const [prefs, setPrefs] = React.useState<AppearancePrefs | null>(null)

  React.useEffect(() => {
    const q = new URLSearchParams(window.location.search)
    document.documentElement.classList.toggle("dark", q.get("dark") === "1")
    document.documentElement.setAttribute("dir", q.get("dir") === "ltr" ? "ltr" : "rtl")
    setParams({ many: q.get("many") === "1", bare: q.get("bare") === "1" })
    const cached = readCachedAppearance()
    const fromUrl = parseAppearance({
      glass: q.get("glass") ?? cached.glass,
      backdrop: q.get("backdrop") ?? cached.backdrop,
      motion: q.has("motion") ? q.get("motion") !== "off" : cached.motion,
    })
    applyAppearance(fromUrl)
    setPrefs(fromUrl)
  }, [])

  let platforms = params.many ? [...PLATFORMS, ...MORE] : PLATFORMS
  if (params.bare) platforms = platforms.map((p) => ({ ...p, icon: null }))

  return (
    <AppShell>
      <Rail
        homeHref="#"
        platforms={platforms}
        currentId="marketing"
        mark={<NafLogo variant="mark" onSurface="deep" className="h-8" />}
      >
        <RailItem
          href="#"
          label="الإشعارات"
          icon={<Bell size={22} aria-hidden="true" />}
          className="naf-only-mobile"
        />
        <RailItem href="#" label="الإعدادات" icon={<Settings size={22} aria-hidden="true" />} />
      </Rail>

      <Sidebar>
        <SidebarHeader>
          <div className="naf-sidebar-brand-name">التسويق</div>
        </SidebarHeader>
        <SidebarNav>
          <a href="#" className={navLinkClassName(true)} aria-current="page">
            <LayoutDashboard size={20} aria-hidden="true" />
            لوحة التحكم
          </a>
          <SidebarGroupLabel>المحتوى</SidebarGroupLabel>
          <a href="#" className={navLinkClassName()}>
            <Target size={20} aria-hidden="true" />
            الحملات
            <NavCount>{formatNumber(12)}</NavCount>
          </a>
          <SidebarGroupLabel>القياس</SidebarGroupLabel>
          <a href="#" className={navLinkClassName()}>
            <TrendingUp size={20} aria-hidden="true" />
            التحليلات
          </a>
          <SidebarGroupLabel>النظام</SidebarGroupLabel>
          <a href="#" className={navLinkClassName()}>
            <ShieldCheck size={20} aria-hidden="true" />
            سجلّ التدقيق
          </a>
          <a href="#" className={navLinkClassName()}>
            <Settings size={20} aria-hidden="true" />
            الإعدادات
          </a>
        </SidebarNav>
      </Sidebar>

      <AppMain>
        <AppHeader>
          <HeaderStart>
            <MenuButton />
            <PanelToggle />
            <Breadcrumbs items={[{ label: "التسويق", href: "#" }, { label: "لوحة التحكم" }]} />
          </HeaderStart>
          <HeaderEnd>
            <AccountMenu name={null} onLogout={() => {}} />
          </HeaderEnd>
        </AppHeader>
        <AppContent>
          <Page className="flex flex-col gap-6">
            <PageHeader title="لوحة التحكم" actions={<Button>إضافة</Button>}>
              <Tabs defaultValue="table">
                <TabsList aria-label="لوحة التحكم">
                  <TabsTrigger value="table">جدول</TabsTrigger>
                  <TabsTrigger value="board">كانبان</TabsTrigger>
                  <TabsTrigger value="timeline">جانت</TabsTrigger>
                  <TabsTrigger value="workload">حجم العمل</TabsTrigger>
                </TabsList>
                {["table", "board", "timeline", "workload"].map((v) => (
                  <TabsContent key={v} value={v}>
                    <div className="grid gap-4 sm:grid-cols-3">
                      <StatCard featured label="إجمالي العمليات" value={formatNumber(340)} change={formatPercent(20.4)} emphasis />
                      <StatCard label="قيد التحليل" value={formatNumber(18)} />
                      <StatCard label="العمليات التي فشلت" value={formatNumber(7)} change={formatPercent(3)} direction="down" target="lower_better" />
                    </div>
                  </TabsContent>
                ))}
              </Tabs>
            </PageHeader>
            {prefs ? (
              <section className="flex flex-col gap-4 rounded-lg border border-border bg-card p-6 text-card-foreground">
                <h2 className="text-xl font-semibold">المظهر</h2>
                <AppearanceSettings
                  value={prefs}
                  onValueChange={(next) => {
                    setPrefs(next)
                    applyAppearance(next)
                  }}
                />
              </section>
            ) : null}
            {/* ارتفاعٌ يكفي ليتمرّر المحتوى داخل مساحة العمل */}
            {[0, 1].map((i) => (
              <div key={i} className="h-96 rounded-lg border border-border bg-surface-inset" aria-hidden="true" />
            ))}
          </Page>
        </AppContent>
      </AppMain>

      <ShellBackdrop />
    </AppShell>
  )
}
