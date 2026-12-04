"use client"

import * as React from "react"
import { Bell, LayoutDashboard, Settings, ShieldCheck, Target, TrendingUp } from "lucide-react"

import "@/registry/naf/ui/naf-app-shell.css"
import { NafLogo } from "@/registry/naf/brand/naf-logo"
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

  React.useEffect(() => {
    const q = new URLSearchParams(window.location.search)
    document.documentElement.classList.toggle("dark", q.get("dark") === "1")
    document.documentElement.setAttribute("dir", q.get("dir") === "ltr" ? "ltr" : "rtl")
    setParams({ many: q.get("many") === "1", bare: q.get("bare") === "1" })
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
            <NavCount>12</NavCount>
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
          <Page>
            <h1 className="text-3xl font-semibold text-foreground">لوحة التحكم</h1>
            <div className="mt-6 grid gap-4 sm:grid-cols-3" aria-hidden="true">
              {[0, 1, 2].map((i) => (
                <div key={i} className="h-32 rounded-lg border border-border bg-card" />
              ))}
            </div>
            {/* ارتفاعٌ يكفي ليتمرّر المحتوى داخل مساحة العمل */}
            {[0, 1, 2].map((i) => (
              <div
                key={i}
                className="mt-6 h-96 rounded-lg border border-border bg-surface-inset"
                aria-hidden="true"
              />
            ))}
          </Page>
        </AppContent>
      </AppMain>

      <ShellBackdrop />
    </AppShell>
  )
}
