"use client"

import type React from "react"

import { useEffect, useState } from "react"
import { cn } from "@/lib/utils"

const subNavItems = [
  { name: "Founder", href: "#founder" },
  { name: "Pastors", href: "#pastors" },
  { name: "12 Pillars", href: "#pillars" },
]

export function SubNavigation() {
  const [activeSection, setActiveSection] = useState("")
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      // Handle visibility based on scroll position
      const heroSection = document.getElementById("hero")
      const heroHeight = heroSection?.offsetHeight ?? 600 // Fallback height
      
      if (window.scrollY > heroHeight - 100) {
        setIsVisible(true)
      } else {
        setIsVisible(false)
      }

      // Handle active section highlighting
      const sections = subNavItems.map((item) => ({
        id: item.href.replace("#", ""),
        element: document.getElementById(item.href.replace("#", "")),
      }))

      for (const section of sections) {
        if (section.element) {
          const rect = section.element.getBoundingClientRect()
          if (rect.top <= 150 && rect.bottom >= 150) {
            setActiveSection(section.id)
            break
          }
        }
      }
    }

    window.addEventListener("scroll", handleScroll)
    handleScroll() // Initial check

    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  const handleClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault()
    const element = document.querySelector(href)
    if (element) {
      const offsetTop = element.getBoundingClientRect().top + window.scrollY - 120
      window.scrollTo({ top: offsetTop, behavior: "smooth" })
    }
  }

  return (
    <div
      className={cn(
        "sticky top-16 z-40 flex w-full justify-center py-2 transition-all duration-300 ease-in-out",
        isVisible
          ? "opacity-100 translate-y-0"
          : "opacity-0 -translate-y-4 pointer-events-none"
      )}
    >
      <nav className="flex items-center gap-1 rounded-full border bg-background/95 px-2 py-1.5 shadow-lg backdrop-blur">
        {subNavItems.map((item) => (
          <a
            key={item.name}
            href={item.href}
            onClick={(e) => handleClick(e, item.href)}
            className={cn(
              "rounded-full px-4 py-1.5 text-sm font-medium transition-colors",
              activeSection === item.href.replace("#", "")
                ? "bg-primary text-primary-foreground"
                : "text-muted-foreground hover:bg-muted hover:text-foreground",
            )}
          >
            {item.name}
          </a>
        ))}
      </nav>
    </div>
  )
}
