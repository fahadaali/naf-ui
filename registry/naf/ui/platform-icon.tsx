import * as React from "react"
import {
  BriefcaseBusiness,
  Calculator,
  ClipboardCheck,
  ContactRound,
  FileChartColumn,
  GraduationCap,
  Headset,
  LibraryBig,
  Network,
  Package,
  PenTool,
  Radio,
  UserRoundSearch,
  Workflow,
  type LucideIcon,
} from "lucide-react"

import { cn } from "@/registry/naf/lib/utils"

// أيقونة المنصة — في شريط المنصات وعلى بطاقتها في شبكة المركز.
//
// المنصات بياناتٌ في لوحة الإدارة لا شيفرة، فالأيقونة حقلٌ يختاره مسؤول
// النظام من المجموعة المغلقة المسجّلة في naf-icons.md «أيقونات منصات ناف».
// المفاتيح هنا هي مفاتيح ذلك الجدول حرفاً بحرف، ويُخزَّن المفتاح لا اسم
// المكوّن: اسم المكوّن يتغيّر بين إصدارات Lucide، والمفتاح عقدٌ مسجَّل.
//
// ومفتاحٌ مجهول — منصةٌ أُنشئت قبل الحقل، أو مفتاحٌ أُزيل من الجدول — لا
// يكسر الشريط: تظهر حروف الاسم مكانه.

export const PLATFORM_ICONS = {
  "briefcase-business": BriefcaseBusiness,
  "library-big": LibraryBig,
  radio: Radio,
  "clipboard-check": ClipboardCheck,
  calculator: Calculator,
  "file-chart-column": FileChartColumn,
  "graduation-cap": GraduationCap,
  headset: Headset,
  "user-round-search": UserRoundSearch,
  workflow: Workflow,
  network: Network,
  package: Package,
  "pen-tool": PenTool,
  "contact-round": ContactRound,
} as const satisfies Record<string, LucideIcon>

export type PlatformIconKey = keyof typeof PLATFORM_ICONS

export function isPlatformIconKey(value: unknown): value is PlatformIconKey {
  return typeof value === "string" && Object.prototype.hasOwnProperty.call(PLATFORM_ICONS, value)
}

/**
 * حرفان من اسم المنصة بعد إسقاط «ال» من أوّله — naf-icons.md.
 * بغير الإسقاط تبدأ ثلاث منصات من الست بـ«ال» فتتطابق حروفها.
 *
 * يُعدّ بالحروف لا بوحدات UTF-16، ويُتخطّى ما ليس حرفاً (مسافة أو شرطة).
 */
export function platformInitials(name: string): string {
  const words = name.trim().split(/\s+/).filter(Boolean)
  if (words.length === 0) return "؟"
  const first = words[0].startsWith("ال") && Array.from(words[0]).length > 3
    ? words[0].slice(2)
    : words[0]
  const letters = Array.from(first).filter((ch) => /\p{L}/u.test(ch))
  return letters.slice(0, 2).join("") || "؟"
}

export interface PlatformIconProps extends React.HTMLAttributes<HTMLSpanElement> {
  /** المفتاح كما خزّنته لوحة الإدارة. فارغٌ أو مجهول يعني الحروف. */
  icon?: string | null
  /** اسم المنصة — مصدر الحروف حين لا أيقونة. */
  name: string
  /** مقاس الأيقونة بالبكسل — 22 في الشريط، 28 على البطاقة. */
  size?: number
}

/**
 * الأيقونة أو الحروف، بلون النصّ المحيط. زخرفية دائماً (`aria-hidden`):
 * الاسم يُقرأ من الرابط الحاضن لا من الرسم.
 */
export const PlatformIcon = React.forwardRef<HTMLSpanElement, PlatformIconProps>(
  ({ icon, name, size = 22, className, ...props }, ref) => {
    const Icon = isPlatformIconKey(icon) ? PLATFORM_ICONS[icon] : null
    return (
      <span
        ref={ref}
        aria-hidden="true"
        className={cn("naf-platform-icon", !Icon && "naf-platform-icon--initials", className)}
        {...props}
      >
        {Icon ? <Icon size={size} /> : platformInitials(name)}
      </span>
    )
  }
)
PlatformIcon.displayName = "PlatformIcon"
