import type { Metadata } from "next"

import "./globals.css"
import { APPEARANCE_BOOT_SCRIPT } from "@/registry/naf/ui/appearance-settings"

export const metadata: Metadata = {
  title: "نظام التصميم الموحّد لشركة ناف",
  description: "سجلّ ناف — الثيم والشعار والمكوّنات المعتمدة للمنصات الخمس",
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ar" dir="rtl" suppressHydrationWarning>
      <head>
        {/* الزجاج وألوان الخلفية قبل الرسم الأول — انظر naf-appearance. */}
        <script dangerouslySetInnerHTML={{ __html: APPEARANCE_BOOT_SCRIPT }} />
      </head>
      <body className="font-sans antialiased bg-background text-foreground">{children}</body>
    </html>
  )
}
