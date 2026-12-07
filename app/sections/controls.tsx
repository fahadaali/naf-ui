"use client"

import * as React from "react"
import { Bell, Bold, Download, Link2Off, Paperclip, Trash2, Upload } from "lucide-react"

import { Badge } from "@/registry/naf/ui/badge"
import { Button } from "@/registry/naf/ui/button"
import { Checkbox } from "@/registry/naf/ui/checkbox"
import { CheckboxGrid } from "@/registry/naf/ui/checkbox-grid"
import { InstagramMark, LinkedInMark, SnapchatMark, TikTokMark, XMark } from "@/registry/naf/brand/brand-marks"
import { Composer } from "@/registry/naf/ui/composer"
import { formatNumber } from "@/registry/naf/lib/format"
import { DatePicker, DateRangePicker, DateTimePicker } from "@/registry/naf/ui/date-picker"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/registry/naf/ui/dropdown-menu"
import { Field, FieldHint, FieldMessage, Label } from "@/registry/naf/ui/field"
import { FilterChip } from "@/registry/naf/ui/filter-chip"
import { Input } from "@/registry/naf/ui/input"
import { SegmentedControl } from "@/registry/naf/ui/segmented-control"
import { Progress } from "@/registry/naf/ui/progress"
import { Radio, RadioGroup } from "@/registry/naf/ui/radio-group"
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/registry/naf/ui/tooltip"
import { Spinner } from "@/registry/naf/ui/spinner"

import { StateColumn, StateGrid } from "./section"

export function FieldBlock() {
  return (
    <StateGrid>
      <StateColumn label="مع شرح">
        <Field className="w-full">
          <Label htmlFor="pv-name">اسم العميل</Label>
          <Input id="pv-name" defaultValue="مؤسسة الأفق" />
          <FieldHint>كما في السجلّ التجاري.</FieldHint>
        </Field>
      </StateColumn>
      <StateColumn label="خطأ">
        <Field className="w-full">
          <Label htmlFor="pv-mail">البريد الإلكتروني</Label>
          <Input id="pv-mail" aria-invalid defaultValue="info@" />
          <FieldMessage tone="error">البريد غير صحيح. اكتبه كاملاً.</FieldMessage>
        </Field>
      </StateColumn>
      <StateColumn label="نجاح">
        <Field className="w-full">
          <Label htmlFor="pv-phone">الجوال</Label>
          <Input id="pv-phone" dir="ltr" defaultValue="+966 55 123 4567" />
          <FieldMessage tone="success">تم الحفظ</FieldMessage>
        </Field>
      </StateColumn>
    </StateGrid>
  )
}

export function CheckboxBlock() {
  return (
    <StateGrid>
      <StateColumn label="عادي">
        <label className="inline-flex items-center gap-2 text-sm">
          <Checkbox /> تحديد الكل
        </label>
      </StateColumn>
      <StateColumn label="محدَّد">
        <label className="inline-flex items-center gap-2 text-sm">
          <Checkbox defaultChecked /> تحديد الكل
        </label>
      </StateColumn>
      <StateColumn label="بعضها">
        <label className="inline-flex items-center gap-2 text-sm">
          <Checkbox indeterminate /> تحديد الكل
        </label>
      </StateColumn>
      <StateColumn label="معطّل">
        <label className="inline-flex items-center gap-2 text-sm">
          <Checkbox disabled /> تحديد الكل
        </label>
      </StateColumn>
    </StateGrid>
  )
}

export function CheckboxGridBlock() {
  const [platforms, setPlatforms] = React.useState<string[]>(["x", "linkedin"])
  return (
    <CheckboxGrid
      legend="المنصات"
      value={platforms}
      onValueChange={setPlatforms}
      options={[
        { value: "x", label: "إكس", icon: <XMark /> },
        { value: "linkedin", label: "لينكدإن", icon: <LinkedInMark /> },
        { value: "instagram", label: "إنستغرام", icon: <InstagramMark /> },
        { value: "tiktok", label: "تيك توك", icon: <TikTokMark /> },
        {
          value: "snapchat",
          label: "سناب شات",
          icon: <SnapchatMark />,
          disabled: true,
          trailing: (
            <Badge>
              <Link2Off aria-hidden />
              غير مربوط
            </Badge>
          ),
        },
      ]}
    />
  )
}

export function RadioBlock() {
  const types = ["استبانة", "اختبار", "تقديم وظيفي"]
  return (
    <div className="grid gap-3">
      <p id="radio-demo-label" className="text-sm font-medium">نوع النموذج</p>
      <RadioGroup aria-labelledby="radio-demo-label">
        {types.map((type, i) => (
          <label key={type} className="inline-flex items-center gap-2 text-sm">
            <Radio name="radio-demo" value={type} defaultChecked={i === 0} /> {type}
          </label>
        ))}
        <label className="inline-flex items-center gap-2 text-sm text-muted-foreground">
          <Radio name="radio-demo-disabled" disabled /> تقديم وظيفي
        </label>
      </RadioGroup>
    </div>
  )
}

export function TooltipBlock() {
  return (
    <TooltipProvider>
      <Tooltip>
        <TooltipTrigger asChild>
          <Button variant="ghost" size="icon-md" aria-label="الإشعارات">
            <Bell aria-hidden />
          </Button>
        </TooltipTrigger>
        <TooltipContent>الإشعارات</TooltipContent>
      </Tooltip>
    </TooltipProvider>
  )
}

export function MenuBlock() {
  return (
    <div className="flex flex-wrap gap-3">
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button variant="outline">المزيد</Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent>
          <DropdownMenuItem>
            <Download aria-hidden="true" /> تنزيل
          </DropdownMenuItem>
          <DropdownMenuItem>
            <Upload aria-hidden="true" /> رفع
          </DropdownMenuItem>
          <DropdownMenuSeparator />
          <DropdownMenuItem variant="destructive">
            <Trash2 aria-hidden="true" /> حذف
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
    </div>
  )
}

export function DateBlock() {
  const [day, setDay] = React.useState("2026-07-26")
  const [range, setRange] = React.useState({ from: "", to: "" })
  const [when, setWhen] = React.useState("2026-07-26T14:30")
  return (
    <div className="flex flex-col gap-6">
      <StateGrid>
        <StateColumn label="يوم واحد">
          <DatePicker value={day} onChange={setDay} placeholder="بلا يوم محدّد" />
        </StateColumn>
        <StateColumn label="نطاق">
          <DateRangePicker from={range.from} to={range.to} onChange={(from, to) => setRange({ from, to })} />
        </StateColumn>
        <StateColumn label="يوم ووقت">
          <DateTimePicker value={when} onChange={setWhen} />
        </StateColumn>
        <StateColumn label="معطّل">
          <DatePicker value="" onChange={() => {}} placeholder="بلا يوم محدّد" disabled />
        </StateColumn>
      </StateGrid>
      <StateColumn label="داخل الصفحة">
        <DateTimePicker value={when} onChange={setWhen} inline />
      </StateColumn>
    </div>
  )
}

export function FeedbackBlock() {
  const [status, setStatus] = React.useState("all")
  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-wrap gap-2">
        <FilterChip pressed={status === "all"} onClick={() => setStatus("all")} count="128">
          الكل
        </FilterChip>
        <FilterChip pressed={status === "published"} onClick={() => setStatus("published")} count="96">
          منشور
        </FilterChip>
        <FilterChip pressed={status === "draft"} onClick={() => setStatus("draft")} count="32">
          مسودة
        </FilterChip>
      </div>
      <div className="flex max-w-sm flex-col gap-2">
        <Progress value={64} max={100} aria-label="التقدّم" />
        <span className="text-sm text-muted-foreground">
          التقدّم <bdi>64%</bdi>
        </span>
      </div>
      <div className="flex flex-wrap items-center gap-4">
        <Button disabled>
          <Spinner /> نشر
        </Button>
        <Spinner label="جارٍ التحميل" />
      </div>
    </div>
  )
}

const VIEWS = [
  { value: "table", label: "جدول" },
  { value: "board", label: "كانبان" },
  { value: "timeline", label: "جانت" },
  { value: "workload", label: "حجم العمل" },
] as const

export function SegmentedBlock() {
  const [view, setView] = React.useState<(typeof VIEWS)[number]["value"]>("table")
  const [status, setStatus] = React.useState<"all" | "active" | "unsubscribed">("all")
  return (
    <div className="flex flex-wrap items-center gap-4">
      <SegmentedControl aria-label="طريقة العرض" options={[...VIEWS]} value={view} onValueChange={setView} />
      <SegmentedControl
        aria-label="طريقة العرض"
        size="sm"
        options={[...VIEWS]}
        value={view}
        onValueChange={setView}
      />
      <SegmentedControl
        aria-label="حالة الاشتراك"
        size="sm"
        options={[
          { value: "all", label: "كل الحالات", count: formatNumber(1240) },
          { value: "active", label: "نشط", count: formatNumber(1187) },
          { value: "unsubscribed", label: "ألغى الاشتراك", count: formatNumber(53) },
        ]}
        value={status}
        onValueChange={setStatus}
      />
    </div>
  )
}

export function ComposerBlock() {
  const [text, setText] = React.useState("")
  const [sent, setSent] = React.useState<string[]>([])
  return (
    <div className="flex max-w-xl flex-col gap-3">
      {sent.length > 0 ? (
        <ul className="flex flex-col gap-1 text-sm text-muted-foreground">
          {sent.map((m, i) => (
            <li key={i}>{m}</li>
          ))}
        </ul>
      ) : null}
      <Composer
        value={text}
        onValueChange={setText}
        onSubmit={(v) => {
          setSent((prev) => [...prev, v])
          setText("")
        }}
        placeholder="اكتب رسالتك… (Enter للإرسال، Shift+Enter لسطر جديد)"
        tools={
          <Button variant="ghost" size="icon-sm" aria-label="إرفاق ملف" title="إرفاق ملف">
            <Paperclip aria-hidden="true" />
          </Button>
        }
      />
    </div>
  )
}

export function PressedBlock() {
  const [bold, setBold] = React.useState(true)
  return (
    <div className="flex items-center gap-1">
      <Button
        variant="ghost"
        size="icon-sm"
        aria-pressed={bold}
        aria-label="غامق"
        title="غامق"
        onClick={() => setBold((v) => !v)}
      >
        <Bold aria-hidden="true" />
      </Button>
    </div>
  )
}
