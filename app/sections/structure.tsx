"use client"

import * as React from "react"

import { formatNumber, formatPercent } from "@/registry/naf/lib/format"
import {
  AppearanceSettings,
  DEFAULT_APPEARANCE,
  applyAppearance,
  readCachedAppearance,
  type AppearancePrefs,
} from "@/registry/naf/ui/appearance-settings"
import { Button } from "@/registry/naf/ui/button"
import { PageHeader } from "@/registry/naf/ui/page-header"
import { PLATFORM_ICONS, PlatformIcon } from "@/registry/naf/ui/platform-icon"
import { StatCard } from "@/registry/naf/ui/stat-card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/registry/naf/ui/tabs"

import { Section } from "./section"

// مكوّنات الهيكل 2.0 في صفحة المعاينة. والهيكل كاملاً — الشريط واللوحة ومساحة
// العمل — في /shell، وشبكة المنصات في /hub: الهيكل يملأ الشاشة ولا يُعرض
// داخل قسمٍ من صفحة.

function IconBlock() {
  return (
    <div className="flex flex-col gap-3">
      <p className="max-w-prose text-sm text-muted-foreground">
        المجموعة المغلقة التي يختار منها مسؤول النظام أيقونة المنصة، على سطح الشريط. وآخرها
        البديل حين لا أيقونة: حرفان بعد إسقاط «ال».
      </p>
      <div className="flex flex-wrap gap-2 rounded-xl bg-surface-deep p-3 text-surface-deep-foreground">
        {Object.keys(PLATFORM_ICONS).map((key) => (
          <span key={key} className="flex size-12 items-center justify-center rounded-md" title={key}>
            <PlatformIcon icon={key} name={key} />
          </span>
        ))}
        <span className="flex size-12 items-center justify-center rounded-md bg-surface-deep-foreground text-surface-deep">
          <PlatformIcon icon={null} name="التسويق" />
        </span>
      </div>
    </div>
  )
}

function PageHeaderBlock() {
  return (
    <div className="glass-text rounded-2xl border border-glass-border bg-glass p-6 shadow-glass backdrop-blur-glass">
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
              <div className="h-24 rounded-lg border border-border bg-surface-inset" aria-hidden="true" />
            </TabsContent>
          ))}
        </Tabs>
      </PageHeader>
    </div>
  )
}

function StatBlock() {
  return (
    <div className="flex flex-col gap-3">
      <p className="max-w-prose text-sm text-muted-foreground">
        اللون من اتجاه المستهدف لا من السهم: التراجع بلون الخطأ، والتحسّن محايد أو بلون التمييز
        لبطاقة واحدة، والثبات محايد. والزمن الأقل أفضل، فانخفاضه تحسّن.
      </p>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard featured label="إجمالي العمليات" value={formatNumber(340)} change={formatPercent(20.4)} emphasis />
        <StatCard label="العمليات التي فشلت" value={formatNumber(7)} change={formatPercent(3)} direction="down" />
        <StatCard
          label="زمن الاستجابة الأول"
          value={formatNumber(42)}
          change={formatPercent(8)}
          direction="down"
          target="lower_better"
        />
        <StatCard label="قيد التحليل" value={formatNumber(18)} change={formatPercent(0)} direction="flat" />
      </div>
    </div>
  )
}

// يُطبَّق على الصفحة كلها حيّاً. في المنصات يأتي الاختيار من الحساب؛ هنا من
// المتصفّح وحده لأن المعاينة بلا حساب.
function AppearanceBlock() {
  const [prefs, setPrefs] = React.useState<AppearancePrefs>(DEFAULT_APPEARANCE)
  React.useEffect(() => setPrefs(readCachedAppearance()), [])
  return (
    <div className="flex flex-col gap-3">
      <p className="max-w-prose text-sm text-muted-foreground">
        يختاره القارئ مرّة في الإعدادات العامة لمركز الهوية فيسري في المنصات كلها. والحركة تتوقف
        وحدها لمن طلب من جهازه تقليل الحركة، والزجاج يصير معتماً لمن طلب تقليل الشفافية.
      </p>
      <div className="glass-text w-fit max-w-full rounded-2xl border border-glass-border bg-glass p-6 shadow-glass backdrop-blur-glass">
        <AppearanceSettings
          value={prefs}
          onValueChange={(next) => {
            setPrefs(next)
            applyAppearance(next)
          }}
        />
      </div>
    </div>
  )
}

const BLOCKS = [
  { title: "المظهر", node: <AppearanceBlock /> },
  { title: "أيقونة المنصة", node: <IconBlock /> },
  { title: "ترويسة الصفحة والتبويبات", node: <PageHeaderBlock /> },
  { title: "بطاقة المؤشّر", node: <StatBlock /> },
]

export function LayoutSection() {
  return (
    <Section
      title="الهيكل"
      description="ثلاث طبقات: شريط المنصات، ولوحة الأقسام، ومساحة العمل. هنا مكوّنات مساحة العمل؛ والهيكل كاملاً وشبكة المنصات في الصفحتين التاليتين."
    >
      <div className="flex flex-wrap gap-2">
        <Button asChild variant="outline">
          <a href="/shell">
            <bdi>/shell</bdi>
          </a>
        </Button>
        <Button asChild variant="outline">
          <a href="/hub">
            <bdi>/hub</bdi>
          </a>
        </Button>
      </div>
      <div className="flex flex-col gap-12">
        {BLOCKS.map((block) => (
          <div key={block.title} className="flex flex-col gap-4">
            <h3 className="text-xl font-semibold">{block.title}</h3>
            {block.node}
          </div>
        ))}
      </div>
    </Section>
  )
}
