"use client"

import * as React from "react"

import "@/registry/naf/ui/naf-platform-card.css"
import "@/registry/naf/ui/naf-app-shell.css"

import {
  AppearanceSettings,
  DEFAULT_APPEARANCE,
  applyAppearance,
  readCachedAppearance,
  type AppearancePrefs,
} from "@/registry/naf/ui/appearance-settings"
import { AccountMenu } from "@/registry/naf/ui/app-shell"
import { PlatformCard, type PlatformCardState } from "@/registry/naf/ui/platform-card"
import {
  PlatformGrid,
  PlatformSearch,
  PlatformSearchEmpty,
  filterPlatforms,
} from "@/registry/naf/ui/platform-grid"

// معاينة شبكة المنصات في المركز. المنصات بيانات كما تعيدها لوحة الإدارة —
// والست الأخيرة افتراضية لفحص «البحث في المنصات» بعد التاسعة.
//   ?dark=1   ?dir=ltr   ?few=1 (ست منصات — الحقل لا يظهر)
//   وتحت الشبكة «المظهر»: الزجاج وألوان الخلفية، وموضعها المركز وحده.

interface HubPlatform {
  id: string
  nameAr: string
  description: string | null
  icon: string | null
  gradToken: string
  state: PlatformCardState
}

const REAL: HubPlatform[] = [
  { id: "manager", nameAr: "إدارة العملاء", description: null, icon: "briefcase-business", gradToken: "grad-1", state: "available" },
  { id: "legal", nameAr: "مستشار ناف", description: null, icon: "library-big", gradToken: "grad-2", state: "available" },
  { id: "marketing", nameAr: "التسويق", description: null, icon: "radio", gradToken: "grad-3", state: "available" },
  { id: "forms", nameAr: "الاستبانات", description: null, icon: "clipboard-check", gradToken: "grad-4", state: "suspended" },
  { id: "accountant", nameAr: "المحاسب", description: null, icon: null, gradToken: "grad-5", state: "no-access" },
  { id: "reports", nameAr: "التقارير", description: null, icon: "file-chart-column", gradToken: "grad-1", state: "expired" },
]

const EXTRA: HubPlatform[] = Array.from({ length: 6 }, (_, i) => ({
  id: `extra-${i + 7}`,
  nameAr: `منصة تجريبية ${i + 7}`,
  description: null,
  icon: null,
  gradToken: `grad-${(i % 5) + 1}`,
  state: "available" as const,
}))

export default function HubPreview() {
  const [few, setFew] = React.useState(false)
  const [query, setQuery] = React.useState("")
  const [prefs, setPrefs] = React.useState<AppearancePrefs>(DEFAULT_APPEARANCE)

  React.useEffect(() => {
    const q = new URLSearchParams(window.location.search)
    // ‎?dark=1‎ للصور فقط: يُرسم داكناً ولا يُحفظ. وبدونه الوضعُ المحفوظ.
    if (q.get("dark") === "1") document.documentElement.classList.add("dark")
    document.documentElement.setAttribute("dir", q.get("dir") === "ltr" ? "ltr" : "rtl")
    setFew(q.get("few") === "1")
    setPrefs(readCachedAppearance())
  }, [])

  const all = few ? REAL : [...REAL, ...EXTRA]
  const shown = filterPlatforms(all, query)

  return (
    <main className="mx-auto flex max-w-6xl flex-col gap-6 px-4 py-10">
      {/* قائمة الحساب في المركز كما في كل منصة: «المظهر» فيها في الموضع نفسه. */}
      <div className="flex justify-end">
        {/* الوضع والإعدادات من سجلٍّ واحد — كما في المنصات من الحساب. نسختان
            تفترقان: تغيير اللون يعيد الوضع القديم. */}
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
      </div>
      <PlatformSearch value={query} onValueChange={setQuery} count={all.length} results={shown.length} />
      {shown.length > 0 ? (
        <PlatformGrid>
          {shown.map((p) => (
            <PlatformCard
              key={p.id}
              nameAr={p.nameAr}
              description={p.description}
              icon={p.icon}
              gradToken={p.gradToken}
              state={p.state}
              href="#"
            />
          ))}
        </PlatformGrid>
      ) : (
        <PlatformSearchEmpty />
      )}

      {/* الإعدادات العامة في المركز — الموضع الوحيد للزجاج وألوان الخلفية.
          في naf-id تُحفظ في الحساب؛ هنا في المتصفّح لأن المعاينة بلا حساب،
          و/shell يقرأ ما اختير هنا. */}
      <section className="flex w-fit max-w-full flex-col gap-4 rounded-lg border border-border bg-card p-6 text-card-foreground">
        <h2 className="text-xl font-semibold">المظهر</h2>
        <AppearanceSettings
          value={prefs}
          onValueChange={(next) => {
            setPrefs(next)
            applyAppearance(next)
          }}
        />
      </section>
    </main>
  )
}
