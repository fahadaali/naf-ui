import * as React from "react"
import { TrendingUp } from "lucide-react"

import { cn } from "@/registry/naf/lib/utils"

// بطاقة المؤشّر — رقمٌ واحد بعنوانه، وتغيّرُه إن وُجد.
//
// العنوان من naf-terms.md «عناوين بطاقات العدّ»، والرقم يصل مُنسَّقاً من
// naf-format (والمبلغ من Money) — البطاقة لا تنسّق شيئاً، وتعزل الاتجاه
// وتجعل الأرقام جدولية فقط (§٨).
//
// التمييز (‎--emphasis‎، النعناعي) لعنصر واحد في الشاشة (§٦). فهو اختيارٌ
// صريح على بطاقة واحدة لا افتراضٌ: بطاقات مؤشّرات أربع كلها مميّزة تعني أن
// لا شيء مميّز. وشارة التغيّر تحمل أيقونتها ونصّها دائماً، فلا يُقرأ المعنى
// باللون وحده.
//
// الارتفاع وحده مسجَّل الآن: `TrendingUp` في naf-icons.md «اتجاه زمني».
// والانخفاض قرارٌ لم يُسجَّل بعد — أيقونته ولونه — فلا تُعرض به هذه الشارة.

export interface StatCardProps extends React.HTMLAttributes<HTMLDivElement> {
  /** عنوان البطاقة من naf-terms.md. */
  label: React.ReactNode
  /** الرقم مُنسَّقاً من naf-format. */
  value: React.ReactNode
  /** مقدار الارتفاع مُنسَّقاً — نسبة أو عدد. */
  rise?: React.ReactNode
  /** سطرٌ تحت الرقم: الفترة أو المرجع. */
  hint?: React.ReactNode
  /** البطاقة الأولى بين أخواتها: سطح البطاقة وظلّه بدل السطح الغائر. */
  featured?: boolean
  /** شارة الارتفاع بلون التمييز. واحدة في الشاشة. */
  emphasis?: boolean
}

export const StatCard = React.forwardRef<HTMLDivElement, StatCardProps>(
  ({ label, value, rise, hint, featured = false, emphasis = false, className, ...props }, ref) => (
    <div
      ref={ref}
      className={cn(
        "flex flex-col gap-2 rounded-lg border border-border p-5 text-start",
        featured ? "bg-card text-card-foreground shadow-sm" : "bg-surface-inset text-foreground",
        className
      )}
      {...props}
    >
      <p className="text-sm font-medium text-muted-foreground">{label}</p>
      <div className="flex flex-wrap items-end gap-3">
        <bdi className="text-4xl font-semibold tabular-nums text-foreground">{value}</bdi>
        {rise ? (
          <span
            className={cn(
              "mb-1 inline-flex items-center gap-1 rounded-sm px-2 py-0.5 text-xs font-semibold",
              emphasis ? "bg-emphasis-soft text-emphasis-strong" : "bg-muted text-muted-foreground"
            )}
          >
            <TrendingUp aria-hidden="true" className="size-4" />
            <bdi className="tabular-nums">{rise}</bdi>
          </span>
        ) : null}
      </div>
      {hint ? <p className="text-sm text-muted-foreground">{hint}</p> : null}
    </div>
  )
)
StatCard.displayName = "StatCard"
