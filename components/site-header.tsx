"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { cn } from "@/lib/utils"
import { Logo } from "@/components/logo"

export function SiteHeader() {
  const pathname = usePathname()
  const isHome = pathname === "/"

  return (
    <header className="sticky top-0 z-50 bg-white/90 backdrop-blur-md border-b border-slate-100">
      <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2.5">
          <Logo width={32} height={32} />
          <span className="font-semibold text-slate-900">Technologies for Licensing</span>
        </Link>
        
        {!isHome && (
          <Link
            href="/"
            className={cn(
              "px-4 py-2 text-sm rounded-lg transition-colors",
              "text-slate-600 hover:text-slate-900 hover:bg-slate-50"
            )}
          >
            View all technologies
          </Link>
        )}
      </div>
    </header>
  )
}

