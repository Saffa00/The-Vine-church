"use client"

import { useState } from "react"
import Link from "next/link"
import Image from "next/image"
import { Menu, X, ChevronDown } from "lucide-react"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

const ministryItems = [
  { name: "Children Ministry", href: "/ministries/children" },
  { name: "Youth Ministry", href: "/ministries/youth" },
  { name: "Women's Ministry", href: "/ministries/women" },
  { name: "Reformance's Ministry", href: "/ministries/reformance" },
]

const navItems = [
  { name: "Home", href: "/" },
  { name: "About", href: "/about" },
  { name: "Ministries", href: "#", hasDropdown: true },
  { name: "Media", href: "/media" },
  { name: "Events", href: "/events" },
  { name: "Donate", href: "/donate" },
]

export function Navigation() {
  const [isOpen, setIsOpen] = useState(false)
  const [ministriesOpen, setMinistriesOpen] = useState(false)

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto flex h-16 items-center justify-between px-4">
        <Link href="/" className="flex items-center gap-3">
          <div className="relative h-12 w-12 overflow-hidden rounded-full border-2 border-primary">
            <Image
              src="/logo.jpg"
              alt="The Vine Church Logo"
              fill
              className="object-cover"
            />
          </div>
          <span className="hidden font-serif text-lg font-bold text-foreground sm:inline-block">THE VINE</span>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden items-center gap-6 md:flex">
          {navItems.map((item) =>
            item.hasDropdown ? (
              <div
                key={item.name}
                className="relative"
                onMouseEnter={() => setMinistriesOpen(true)}
                onMouseLeave={() => setMinistriesOpen(false)}
              >
                <button
                  className="flex items-center gap-1 text-sm font-medium text-muted-foreground transition-colors hover:text-primary"
                  onClick={() => setMinistriesOpen(!ministriesOpen)}
                >
                  {item.name}
                  <ChevronDown className={cn("h-4 w-4 transition-transform", ministriesOpen && "rotate-180")} />
                </button>
                <div
                  className={cn(
                    "absolute left-0 top-full mt-2 w-48 rounded-md border bg-background shadow-lg transition-all",
                    ministriesOpen ? "visible opacity-100" : "invisible opacity-0",
                  )}
                >
                  <div className="py-2">
                    {ministryItems.map((ministry) => (
                      <Link
                        key={ministry.name}
                        href={ministry.href}
                        className="block px-4 py-2 text-sm text-muted-foreground transition-colors hover:bg-muted hover:text-primary"
                      >
                        {ministry.name}
                      </Link>
                    ))}
                  </div>
                </div>
              </div>
            ) : (
              <Link
                key={item.name}
                href={item.href}
                className="text-sm font-medium text-muted-foreground transition-colors hover:text-primary"
              >
                {item.name}
              </Link>
            ),
          )}
          <Button asChild>
            <Link href="/donate">Give Now</Link>
          </Button>
        </nav>

        {/* Mobile Menu Button */}
        <Button
          variant="ghost"
          size="icon"
          className="md:hidden"
          onClick={() => setIsOpen(!isOpen)}
          aria-label="Toggle menu"
        >
          {isOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </Button>
      </div>

      {/* Mobile Navigation */}
      <div className={cn("overflow-hidden transition-all duration-300 md:hidden", isOpen ? "max-h-96" : "max-h-0")}>
        <nav className="flex flex-col gap-2 border-t bg-background px-4 py-4">
          {navItems.map((item) =>
            item.hasDropdown ? (
              <div key={item.name}>
                <button
                  className="flex w-full items-center justify-between rounded-md px-3 py-2 text-sm font-medium text-muted-foreground transition-colors hover:bg-muted hover:text-primary"
                  onClick={() => setMinistriesOpen(!ministriesOpen)}
                >
                  {item.name}
                  <ChevronDown className={cn("h-4 w-4 transition-transform", ministriesOpen && "rotate-180")} />
                </button>
                <div
                  className={cn("overflow-hidden transition-all duration-200", ministriesOpen ? "max-h-48" : "max-h-0")}
                >
                  <div className="ml-4 flex flex-col gap-1 border-l-2 border-primary/30 pl-3 pt-2">
                    {ministryItems.map((ministry) => (
                      <Link
                        key={ministry.name}
                        href={ministry.href}
                        className="rounded-md px-3 py-2 text-sm text-muted-foreground transition-colors hover:bg-muted hover:text-primary"
                        onClick={() => setIsOpen(false)}
                      >
                        {ministry.name}
                      </Link>
                    ))}
                  </div>
                </div>
              </div>
            ) : (
              <Link
                key={item.name}
                href={item.href}
                className="rounded-md px-3 py-2 text-sm font-medium text-muted-foreground transition-colors hover:bg-muted hover:text-primary"
                onClick={() => setIsOpen(false)}
              >
                {item.name}
              </Link>
            ),
          )}
          <Button asChild className="mt-2">
            <Link href="/donate" onClick={() => setIsOpen(false)}>
              Give Now
            </Link>
          </Button>
        </nav>
      </div>
    </header>
  )
}
