"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { cn } from "@/lib/utils"
import { Glyph } from "@/components/glyph"

const routes = [
  { href: "/", label: "Home" },
  { href: "/core", label: "Core" },
  { href: "/labs", label: "Labs" },
  { href: "/systems", label: "Systems" },
  { href: "/interfaces", label: "Interfaces" },
  { href: "/journal", label: "Journal" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
]

export function Navigation() {
  const pathname = usePathname()

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-md border-b border-border/50">
      <nav className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <Link href="/" className="flex items-center gap-3">
            <Glyph size={24} animate={false} />
            <span className="font-mono text-sm tracking-wider">AIKRA</span>
          </Link>

          <div className="hidden md:flex items-center gap-8">
            {routes.slice(1).map((route) => (
              <Link
                key={route.href}
                href={route.href}
                className={cn(
                  "text-sm font-mono tracking-wide transition-colors hover:text-foreground",
                  pathname === route.href ? "text-foreground" : "text-muted-foreground",
                )}
              >
                {route.label}
              </Link>
            ))}
          </div>

          <MobileNav pathname={pathname} />
        </div>
      </nav>
    </header>
  )
}

function MobileNav({ pathname }: { pathname: string }) {
  return (
    <div className="md:hidden">
      <input type="checkbox" id="mobile-nav" className="peer hidden" />
      <label
        htmlFor="mobile-nav"
        className="cursor-pointer p-2 -mr-2 peer-checked:[&>span:first-child]:rotate-45 peer-checked:[&>span:first-child]:translate-y-1.5 peer-checked:[&>span:last-child]:-rotate-45 peer-checked:[&>span:last-child]:-translate-y-1.5 peer-checked:[&>span:nth-child(2)]:opacity-0"
      >
        <span className="block w-5 h-0.5 bg-foreground transition-all duration-300 mb-1" />
        <span className="block w-5 h-0.5 bg-foreground transition-all duration-300 mb-1" />
        <span className="block w-5 h-0.5 bg-foreground transition-all duration-300" />
      </label>

      <div className="fixed inset-0 top-16 bg-background z-40 opacity-0 pointer-events-none peer-checked:opacity-100 peer-checked:pointer-events-auto transition-opacity duration-300">
        <div className="flex flex-col items-center justify-center h-full gap-8">
          {routes.map((route) => (
            <label key={route.href} htmlFor="mobile-nav">
              <Link
                href={route.href}
                className={cn(
                  "text-2xl font-mono tracking-wide transition-colors hover:text-foreground",
                  pathname === route.href ? "text-foreground" : "text-muted-foreground",
                )}
              >
                {route.label}
              </Link>
            </label>
          ))}
        </div>
      </div>
    </div>
  )
}
