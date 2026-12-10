"use client"

import * as React from "react"
import {
  Bell,
  Briefcase,
  Calendar,
  LayoutDashboard,
  LifeBuoy,
  MessageSquare,
  Pencil,
  Plus,
  Settings,
  ShieldCheck,
  SlidersHorizontal,
  Target,
  TrendingUp,
  Trash2,
  Users,
  Wrench,
} from "lucide-react"

import "@/registry/naf/ui/naf-app-shell.css"
import "@/registry/naf/ui/naf-platform-switch.css"
import { NafLogo } from "@/registry/naf/brand/naf-logo"
import { formatDayHeading, formatNumber, formatPercent, formatTime } from "@/registry/naf/lib/format"
import {
  DEFAULT_APPEARANCE,
  applyAppearance,
  parseAppearance,
  readCachedAppearance,
  type AppearancePrefs,
} from "@/registry/naf/ui/appearance-settings"
import { Button } from "@/registry/naf/ui/button"
import { PageHeader } from "@/registry/naf/ui/page-header"
import { PanelRecord, PanelRecordList } from "@/registry/naf/ui/panel-records"
import { SectionPanel, type SectionPanelProps } from "@/registry/naf/ui/section-panel"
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
  Page,
  PanelToggle,
  Rail,
  RailItem,
  ShellBackdrop,
  type RailPlatform,
} from "@/registry/naf/ui/app-shell"

// معاينة الهيكل بطبقاته الثلاث. الأسماء والأقسام من naf-terms.md، والمنصات
// بيانات كما تعيدها لوحة الإدارة. معاملات العنوان للفحص:
//   ?dark=1   الوضع الداكن     ?dir=ltr   الاتجاه اللاتيني
//   ?many=1   ست عشرة منصة — لفحص تمرير الشريط حين تكثر المنصات
//   ?bare=1   منصاتٌ بلا أيقونة مختارة — لفحص بديل الحروف
//   ?panel=legal   لوحة مستشار ناف — إجراءٌ وبحثٌ وأقسامٌ بلا عنوان وقائمة محادثات
//   ?glass=light|medium|clear   ?backdrop=mint|sunset|violet|neutral   ?motion=off

const PLATFORMS: RailPlatform[] = [
  { id: "manager", name: "إدارة العملاء", href: "#", icon: "briefcase-business" },
  { id: "legal", name: "مستشار ناف", href: "#", icon: "library-big" },
  { id: "marketing", name: "التسويق", href: "#", icon: "radio" },
  { id: "forms", name: "الاستبانات", href: "#", icon: "clipboard-check" },
  { id: "accountant", name: "المحاسب", href: "#", icon: "calculator" },
  { id: "reports", name: "التقارير", href: "#", icon: "file-chart-column" },
  { id: "sheets", name: "أوراق العمل", href: "#", icon: "sheet" },
]

// منصاتٌ افتراضية لفحص التوسّع فقط — ليست أسماءً مسجّلة.
const MORE: RailPlatform[] = Array.from({ length: 10 }, (_, i) => ({
  id: `extra-${i + 7}`,
  name: `منصة تجريبية ${i + 7}`,
  href: "#",
  icon: null,
}))

const MARKETING_PANEL: SectionPanelProps = {
  title: "التسويق",
  home: { key: "home", label: "لوحة التحكم", icon: LayoutDashboard, href: "#", active: true },
  groups: {
    content: [{ key: "campaigns", label: "الحملات", icon: Target, href: "#", count: formatNumber(12) }],
    measurement: [{ key: "analytics", label: "التحليلات", icon: TrendingUp, href: "#" }],
    system: [
      { key: "audit", label: "سجلّ التدقيق", icon: ShieldCheck, href: "#" },
      { key: "settings", label: "الإعدادات", icon: Settings, href: "#" },
    ],
  },
}

// لوحة مستشار ناف كما اعتمدها المالك: أقسامٌ أربعة بلا عنوان، و«النظام»
// للمسؤول، وقائمة المحادثات تحت التنقّل. عناوين المحادثات أمثلة.
const NOW = new Date(2026, 11, 4, 12, 0)
const CONVERSATIONS = [
  { id: "1", title: "صياغة عقد إيجار تجاري", at: new Date(2026, 11, 4, 10, 42) },
  { id: "2", title: "مذكرة رد في دعوى عمالية", at: new Date(2026, 11, 4, 9, 5) },
  { id: "3", title: "لائحة اعتراضية على حكم", at: new Date(2026, 11, 3, 16, 20) },
]

function LEGAL_PANEL(query: string, setQuery: (v: string) => void): SectionPanelProps {
  return {
    title: "مستشار ناف",
    subtitle: "الاستشارات القانونية الذكية",
    primaryAction: { label: "محادثة جديدة", icon: Plus, onClick: () => {} },
    search: {
      value: query,
      onValueChange: setQuery,
      placeholder: "البحث في المحادثات",
      onSubmit: () => {},
      submitLabel: "البحث في المنصة",
    },
    sections: [
      { key: "tools", label: "الأدوات القانونية", icon: Wrench, onSelect: () => {}, active: true },
      { key: "deadlines", label: "المواعيد النظامية", icon: Calendar, onSelect: () => {} },
      { key: "case", label: "ملف القضية", icon: Briefcase, onSelect: () => {} },
      { key: "support", label: "الدعم", icon: LifeBuoy, onSelect: () => {} },
    ],
    groups: {
      system: [
        { key: "admin", label: "لوحة الإدارة", icon: SlidersHorizontal, onSelect: () => {} },
        { key: "members", label: "المستخدمون والصلاحيات", icon: Users, onSelect: () => {} },
        { key: "settings", label: "الإعدادات", icon: Settings, onSelect: () => {} },
      ],
    },
    records: {
      label: "المحادثات",
      children: (
        <PanelRecordList
          filters={[
            { key: "all", label: "الكل" },
            { key: "c1", label: "قضية الإيجار", count: formatNumber(2) },
          ]}
          activeFilter="all"
          groups={[...new Set(CONVERSATIONS.map((c) => formatDayHeading(c.at, NOW)))].map((heading) => ({
            heading,
            items: CONVERSATIONS.filter(
              (c) => formatDayHeading(c.at, NOW) === heading && c.title.includes(query.trim())
            ).map((c) => (
              <PanelRecord
                key={c.id}
                icon={MessageSquare}
                title={c.title}
                meta={formatTime(c.at)}
                active={c.id === "1"}
                href="#"
                busyLabel={c.id === "2" ? "جارٍ التوليد" : undefined}
                actions={[
                  { key: "rename", label: "إعادة تسمية", icon: Pencil, onSelect: () => {} },
                  { key: "delete", label: "حذف", icon: Trash2, destructive: true, onSelect: () => {} },
                ]}
              />
            )),
          }))}
        />
      ),
    },
  }
}

export default function ShellPreview() {
  const [params, setParams] = React.useState({ many: false, bare: false, legal: false })
  const [query, setQuery] = React.useState("")
  // لوحة الإشعارات المنسدلة من الترويسة — تبقى في الشجرة وتتبدّل `data-state`
  // (naf-app-shell.css «طبقاتٌ عابرة»): الإشعارات في الشريط السفلي على الجوال.
  const [notificationsOpen, setNotificationsOpen] = React.useState(false)
  // في المنصة هذا سجلّ المظهر من حساب القارئ؛ في المعاينة من المتصفّح.
  const [prefs, setPrefs] = React.useState<AppearancePrefs>(DEFAULT_APPEARANCE)

  React.useEffect(() => {
    const q = new URLSearchParams(window.location.search)
    document.documentElement.setAttribute("dir", q.get("dir") === "ltr" ? "ltr" : "rtl")
    setParams({ many: q.get("many") === "1", bare: q.get("bare") === "1", legal: q.get("panel") === "legal" })
    const cached = readCachedAppearance()
    const fromUrl = parseAppearance({
      glass: q.get("glass") ?? cached.glass,
      backdrop: q.get("backdrop") ?? cached.backdrop,
      motion: q.has("motion") ? q.get("motion") !== "off" : cached.motion,
    })
    // المنصة تطبّق ولا تعرض الإعدادات: موضعها المركز وحده (/hub في المعاينة).
    // والوضع من اختيار القارئ المحفوظ — يغيّره هنا فيجده في /hub والعكس.
    applyAppearance(fromUrl)
    setPrefs(fromUrl)
    // ‎?dark=1‎ للصور فقط: يُرسم داكناً ولا يُحفظ.
    if (q.get("dark") === "1") document.documentElement.classList.add("dark")
  }, [])

  let platforms = params.many ? [...PLATFORMS, ...MORE] : PLATFORMS
  if (params.bare) platforms = platforms.map((p) => ({ ...p, icon: null }))

  return (
    <AppShell>
      <Rail
        homeHref="#"
        platforms={platforms}
        currentId={params.legal ? "legal" : "marketing"}
        mark={<NafLogo variant="mark" onSurface="deep" className="h-8" />}
      >
        <RailItem
          href="#"
          label="الإشعارات"
          icon={<Bell size={24} aria-hidden="true" />}
          className="naf-only-mobile"
          aria-expanded={notificationsOpen}
          onClick={(event) => {
            event.preventDefault()
            setNotificationsOpen((open) => !open)
          }}
        />
        <RailItem href="#" label="الإعدادات" icon={<Settings size={24} aria-hidden="true" />} />
      </Rail>

      <SectionPanel {...(params.legal ? LEGAL_PANEL(query, setQuery) : MARKETING_PANEL)} />

      <AppMain>
        <AppHeader>
          <HeaderStart>
            <MenuButton />
            <PanelToggle />
            <Breadcrumbs items={[{ label: params.legal ? "مستشار ناف" : "التسويق", href: "#" }, { label: "لوحة التحكم" }]} />
          </HeaderStart>
          <HeaderEnd>
            {/* الإشعارات في الترويسة على الشاشة الواسعة، وفي الشريط السفلي على الجوال — موضعٌ واحد في كل عرض. */}
            <Button
              variant="ghost"
              size="icon-md"
              className="naf-only-desktop"
              aria-label="الإشعارات"
              title="الإشعارات"
              aria-expanded={notificationsOpen}
              onClick={() => setNotificationsOpen((open) => !open)}
            >
              <Bell aria-hidden="true" />
            </Button>
            <AccountMenu
              name={null}
              onLogout={() => {}}
              theme={prefs.theme}
              onThemeChange={(theme) => {
                const next = { ...prefs, theme }
                setPrefs(next)
                applyAppearance(next)
              }}
            />
          </HeaderEnd>
          <div
            className="naf-header-panel"
            data-state={notificationsOpen ? "open" : "closed"}
            role="region"
            aria-label="الإشعارات"
          >
            <p className="p-4 text-sm text-muted-foreground">لا إشعارات جديدة.</p>
          </div>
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
