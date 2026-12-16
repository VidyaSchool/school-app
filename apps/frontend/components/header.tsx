"use client"

import * as React from "react"
import Link from "next/link"
import Image from "next/image"
import dynamic from "next/dynamic"
import { useTheme } from "@/components/theme-provider"
import { Sun, Moon, Menu, X, Search, ChevronDown } from "lucide-react"

import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"

const DESKTOP_NAV_LABELS = [
  "About",
  "Academics",
  "Campus & Life",
  "Admissions",
  "Disclosures",
  "Community",
] as const

function DesktopNavPlaceholder() {
  return (
    <nav aria-label="Main" className="relative z-10 flex max-w-max flex-1 items-center justify-center">
      <ul className="group flex flex-1 list-none items-center justify-center gap-1">
        {DESKTOP_NAV_LABELS.map((label) => (
          <li key={label}>
            <span className="inline-flex h-9 w-max items-center justify-center gap-1 rounded-md px-3 py-1.5 text-sm font-medium text-foreground dark:text-white">
              {label}
              <ChevronDown className="relative top-[1px] ml-1 size-3 opacity-70" aria-hidden="true" />
            </span>
          </li>
        ))}
      </ul>
    </nav>
  )
}

const DesktopNav = dynamic(() => import("@/components/desktop-nav"), {
  ssr: false,
  loading: () => <DesktopNavPlaceholder />,
})

// Memoized — does not re-render on header scroll state changes
const ThemeToggle = React.memo(function ThemeToggle() {
  const { theme, resolvedTheme, setTheme } = useTheme()

  const handleToggle = React.useCallback(() => {
    const isDark = (resolvedTheme || theme) === "dark"
    setTheme(isDark ? "light" : "dark")
  }, [resolvedTheme, theme, setTheme])

  return (
    <Button
      variant="ghost"
      size="icon"
      onClick={handleToggle}
      className="cursor-pointer rounded-full text-foreground dark:text-white hover:bg-muted/70 dark:hover:bg-white/15"
      aria-label="Toggle theme"
    >
      <Sun className="h-4.5 w-4.5 rotate-0 scale-100 transition-all dark:-rotate-90 dark:scale-0 text-foreground dark:text-white" />
      <Moon className="absolute h-4.5 w-4.5 rotate-90 scale-0 transition-all dark:rotate-0 dark:scale-100 text-foreground dark:text-white" />
    </Button>
  )
})

const SearchButton = React.memo(function SearchButton({ onSearchClick }: { onSearchClick?: () => void }) {
  const handleOpenSearch = React.useCallback(() => {
    if (typeof window !== "undefined") {
      window.dispatchEvent(new CustomEvent("open-vidya-search"))
    }
    onSearchClick?.()
  }, [onSearchClick])

  return (
    <Button
      variant="ghost"
      size="icon"
      onClick={handleOpenSearch}
      className="cursor-pointer rounded-full text-foreground dark:text-white hover:bg-muted/70 dark:hover:bg-white/15"
      aria-label="Search (Ctrl + K)"
      title="Search (Ctrl + K)"
    >
      <Search className="h-4.5 w-4.5 text-foreground dark:text-white" />
    </Button>
  )
})

const DESKTOP_MQ = "(min-width: 768px)"

function subscribeDesktopMQ(callback: () => void) {
  const mq = window.matchMedia(DESKTOP_MQ)
  mq.addEventListener("change", callback)
  return () => mq.removeEventListener("change", callback)
}

function getDesktopSnapshot() {
  return window.matchMedia(DESKTOP_MQ).matches
}

function getServerDesktopSnapshot() {
  return false
}

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = React.useState(false)
  const isDesktop = React.useSyncExternalStore(
    subscribeDesktopMQ,
    getDesktopSnapshot,
    getServerDesktopSnapshot
  )

  // Prevent background scrolling when mobile menu is open
  React.useEffect(() => {
    if (!mobileMenuOpen) return
    const originalOverflow = document.body.style.overflow
    document.body.style.overflow = "hidden"
    return () => {
      document.body.style.overflow = originalOverflow
    }
  }, [mobileMenuOpen])

  // Auto close mobile menu on desktop resize
  React.useEffect(() => {
    if (!mobileMenuOpen) return
    const handleResize = () => {
      if (window.innerWidth >= 768) {
        setMobileMenuOpen(false)
      }
    }
    window.addEventListener("resize", handleResize, { passive: true })
    return () => window.removeEventListener("resize", handleResize)
  }, [mobileMenuOpen])

  // Close on Escape key
  React.useEffect(() => {
    if (!mobileMenuOpen) return
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setMobileMenuOpen(false)
      }
    }
    window.addEventListener("keydown", handleKeyDown)
    return () => window.removeEventListener("keydown", handleKeyDown)
  }, [mobileMenuOpen])

  return (
    <header
      className={cn(
        "z-50 w-full transition-colors",
        mobileMenuOpen
          ? "fixed inset-0 h-screen h-[100dvh] flex flex-col bg-background"
          : "sticky top-0"
      )}
    >
      {/* Progressive Solid-to-Gradient Color + Progressive Blur Background */}
      <div
        className={cn(
          "pointer-events-none absolute inset-x-0 top-0 h-full -z-10 overflow-hidden select-none",
          mobileMenuOpen && "hidden"
        )}
        aria-hidden="true"
      >
        {/* Progressive blur layer */}
        <div
          className="absolute inset-0 backdrop-blur-[16px]"
          style={{
            maskImage: "linear-gradient(to bottom, black 0%, rgba(0,0,0,0.92) 35%, transparent 92%)",
            WebkitMaskImage: "linear-gradient(to bottom, black 0%, rgba(0,0,0,0.92) 35%, transparent 92%)",
          }}
        />
        {/* Color gradient — solid at top edge, smoothly transitioning down as a translucent gradient so blur shines through */}
        <div
          className="absolute inset-0 bg-gradient-to-b from-background from-15% via-background/60 via-55% to-transparent"
        />
      </div>

      <div
        className={cn(
          "mx-auto flex w-full max-w-[1380px] items-center justify-between px-4 sm:px-6 lg:px-8 shrink-0",
          mobileMenuOpen ? "pt-2.5 pb-2.5 md:pt-3 md:pb-6" : "pt-2.5 pb-5 md:pt-3 md:pb-6"
        )}
      >
        
        {/* Brand/Logo */}
        <div className="flex items-center gap-6">
          <Link
            id="header-brand-logo"
            href="/"
            onClick={() => setMobileMenuOpen(false)}
            className="flex items-center gap-2.5 font-semibold text-sm tracking-tight text-foreground dark:text-white hover:opacity-90 transition-opacity"
          >
            <Image
              src="/assets/vidyaschool/Logo/vidyaSG_header.webp"
              alt="VIDYA School Logo"
              width={28}
              height={28}
              className="h-7 w-7 object-contain"
              priority
            />
            <span className="font-semibold text-sm">VIDYA School</span>
          </Link>
        </div>

        {/* Desktop Navigation — Radix NavigationMenu only hydrates on desktop viewports */}
        <div className="hidden md:flex items-center justify-center flex-1 px-8">
          {isDesktop ? <DesktopNav /> : <DesktopNavPlaceholder />}
        </div>

        {/* Right Controls */}
        <div className="hidden md:flex items-center gap-2">
          {/* <SearchButton /> */}
          <ThemeToggle />
          {/* <Button variant="ghost" size="sm" asChild className="text-foreground dark:text-white hover:bg-muted/70 dark:hover:bg-white/10">
            <Link id="header-student-portal-btn" href={`${AUTH_URL}/login`}>
              Login
            </Link>
          </Button>
          <Button variant="default" size="sm" asChild>
            <Link id="header-teacher-portal-btn" href={`${AUTH_URL}/signup`}>
              Signup
            </Link>
          </Button> */}
        </div>

        {/* Mobile Hamburg Trigger & Controls */}
        <div className="flex md:hidden items-center gap-1.5">
          <SearchButton onSearchClick={() => setMobileMenuOpen(false)} />
          <ThemeToggle />
          <Button
            variant="ghost"
            size="icon"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="cursor-pointer rounded-full text-foreground dark:text-white hover:bg-muted/70 dark:hover:bg-white/10"
            aria-label="Toggle mobile menu"
          >
            {mobileMenuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </Button>
        </div>

      </div>

      {/* Mobile Drawer Panel */}
      {mobileMenuOpen && (
        <div className="md:hidden flex-1 border-t border-border bg-background px-4 py-4 space-y-4 overflow-y-auto min-h-0 overscroll-contain pb-10">
          
          {/* About Us Panel */}
          <div>
            <div className="px-2 text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-2">About</div>
            <div className="grid gap-1">
              <Link href="/p/about-vidyaschool" onClick={() => setMobileMenuOpen(false)} className="block px-2 py-1.5 text-sm font-medium text-foreground/80 hover:text-foreground hover:bg-accent rounded-md">
                About VIDYA School
              </Link>
              <Link href="/p/principals-message" onClick={() => setMobileMenuOpen(false)} className="block px-2 py-1.5 text-sm font-medium text-foreground/80 hover:text-foreground hover:bg-accent rounded-md">
                Principal&apos;s Message
              </Link>
              <Link href="/p/vision-and-mission" onClick={() => setMobileMenuOpen(false)} className="block px-2 py-1.5 text-sm font-medium text-foreground/80 hover:text-foreground hover:bg-accent rounded-md">
                Vision &amp; Mission
              </Link>
              <Link href="/p/leadership" onClick={() => setMobileMenuOpen(false)} className="block px-2 py-1.5 text-sm font-medium text-foreground/80 hover:text-foreground hover:bg-accent rounded-md">
                Leadership &amp; Governance
              </Link>
              <Link href="/torch-bearers" onClick={() => setMobileMenuOpen(false)} className="block px-2 py-1.5 text-sm font-medium text-foreground/80 hover:text-foreground hover:bg-accent rounded-md">
                Torch Bearers
              </Link>
            </div>
          </div>

          {/* Academics Panel */}
          <div>
            <div className="px-2 text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-2">Academics</div>
            <div className="grid gap-1">
              <Link href="/docs/academics/curriculum" onClick={() => setMobileMenuOpen(false)} className="block px-2 py-1.5 text-sm font-medium text-foreground/80 hover:text-foreground hover:bg-accent rounded-md">
                Curriculum Overview
              </Link>
              <Link href="/p/subjects" onClick={() => setMobileMenuOpen(false)} className="block px-2 py-1.5 text-sm font-medium text-foreground/80 hover:text-foreground hover:bg-accent rounded-md">
                Academic Subjects
              </Link>
              <Link href="/docs/academics/syllabus" onClick={() => setMobileMenuOpen(false)} className="block px-2 py-1.5 text-sm font-medium text-foreground/80 hover:text-foreground hover:bg-accent rounded-md">
                Curriculum Syllabus
              </Link>
              <Link href="/docs/academics/textbooks" onClick={() => setMobileMenuOpen(false)} className="block px-2 py-1.5 text-sm font-medium text-foreground/80 hover:text-foreground hover:bg-accent rounded-md">
                Prescribed Textbooks
              </Link>
              <Link href="/docs/academics/examinations" onClick={() => setMobileMenuOpen(false)} className="block px-2 py-1.5 text-sm font-medium text-foreground/80 hover:text-foreground hover:bg-accent rounded-md">
                Examinations &amp; Evaluations
              </Link>
              <Link href="/docs/academics/academic-calendar" onClick={() => setMobileMenuOpen(false)} className="block px-2 py-1.5 text-sm font-medium text-foreground/80 hover:text-foreground hover:bg-accent rounded-md">
                Academic Calendar
              </Link>
              <Link href="/docs/academics/results" onClick={() => setMobileMenuOpen(false)} className="block px-2 py-1.5 text-sm font-medium text-foreground/80 hover:text-foreground hover:bg-accent rounded-md">
                Board Exam Results
              </Link>
            </div>
          </div>

          {/* Campus & Life Panel */}
          <div>
            <div className="px-2 text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-2">Campus &amp; Life</div>
            <div className="grid gap-1">
              <Link href="/p/infrastructure" onClick={() => setMobileMenuOpen(false)} className="block px-2 py-1.5 text-sm font-medium text-foreground/80 hover:text-foreground hover:bg-accent rounded-md">
                Campus Infrastructure
              </Link>
              <Link href="/p/laboratories" onClick={() => setMobileMenuOpen(false)} className="block px-2 py-1.5 text-sm font-medium text-foreground/80 hover:text-foreground hover:bg-accent rounded-md">
                Science Laboratories
              </Link>
              <Link href="/p/library" onClick={() => setMobileMenuOpen(false)} className="block px-2 py-1.5 text-sm font-medium text-foreground/80 hover:text-foreground hover:bg-accent rounded-md">
                Library Resource Centre
              </Link>
              <Link href="/p/sports" onClick={() => setMobileMenuOpen(false)} className="block px-2 py-1.5 text-sm font-medium text-foreground/80 hover:text-foreground hover:bg-accent rounded-md">
                Sports &amp; Athletics
              </Link>
              <Link href="/p/robotics" onClick={() => setMobileMenuOpen(false)} className="block px-2 py-1.5 text-sm font-medium text-foreground/80 hover:text-foreground hover:bg-accent rounded-md">
                Robotics &amp; STEM Hub
              </Link>
              <Link href="/p/arts-and-music" onClick={() => setMobileMenuOpen(false)} className="block px-2 py-1.5 text-sm font-medium text-foreground/80 hover:text-foreground hover:bg-accent rounded-md">
                Arts, Dance &amp; Music
              </Link>
              <Link href="/p/student-life" onClick={() => setMobileMenuOpen(false)} className="block px-2 py-1.5 text-sm font-medium text-foreground/80 hover:text-foreground hover:bg-accent rounded-md">
                Student Life at VIDYA
              </Link>
              <Link href="/p/clubs" onClick={() => setMobileMenuOpen(false)} className="block px-2 py-1.5 text-sm font-medium text-foreground/80 hover:text-foreground hover:bg-accent rounded-md">
                Clubs &amp; Activities
              </Link>
              <Link href="/gallery" onClick={() => setMobileMenuOpen(false)} className="block px-2 py-1.5 text-sm font-medium text-foreground/80 hover:text-foreground hover:bg-accent rounded-md">
                Photo Gallery
              </Link>
            </div>
          </div>

          {/* Admissions Panel */}
          <div>
            <div className="px-2 text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-2">Admissions</div>
            <div className="grid gap-1">
              <Link href="/docs/admissions/process" onClick={() => setMobileMenuOpen(false)} className="block px-2 py-1.5 text-sm font-medium text-foreground/80 hover:text-foreground hover:bg-accent rounded-md">
                Admission Process
              </Link>
              <Link href="/docs/admissions/eligibility" onClick={() => setMobileMenuOpen(false)} className="block px-2 py-1.5 text-sm font-medium text-foreground/80 hover:text-foreground hover:bg-accent rounded-md">
                Eligibility Criteria
              </Link>
              <Link href="/docs/academics/fee-structure" onClick={() => setMobileMenuOpen(false)} className="block px-2 py-1.5 text-sm font-medium text-foreground/80 hover:text-foreground hover:bg-accent rounded-md">
                Fee Structure &amp; Scholarships
              </Link>
              <Link href="/docs/faqs" onClick={() => setMobileMenuOpen(false)} className="block px-2 py-1.5 text-sm font-medium text-foreground/80 hover:text-foreground hover:bg-accent rounded-md">
                Admissions FAQs
              </Link>
            </div>
          </div>

          {/* Disclosures Panel */}
          <div>
            <div className="px-2 text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-2">Disclosures</div>
            <div className="grid gap-1">
              <Link href="/docs/compliance/mandatory-disclosure" onClick={() => setMobileMenuOpen(false)} className="block px-2 py-1.5 text-sm font-medium text-foreground/80 hover:text-foreground hover:bg-accent rounded-md">
                Mandatory Public Disclosure
              </Link>
              <Link href="/docs/compliance/affiliation" onClick={() => setMobileMenuOpen(false)} className="block px-2 py-1.5 text-sm font-medium text-foreground/80 hover:text-foreground hover:bg-accent rounded-md">
                CBSE Affiliation Status
              </Link>
              <Link href="/docs/compliance/certificates" onClick={() => setMobileMenuOpen(false)} className="block px-2 py-1.5 text-sm font-medium text-foreground/80 hover:text-foreground hover:bg-accent rounded-md">
                Compliance Certificates
              </Link>
              <Link href="/docs/compliance/annual-report" onClick={() => setMobileMenuOpen(false)} className="block px-2 py-1.5 text-sm font-medium text-foreground/80 hover:text-foreground hover:bg-accent rounded-md">
                Annual Reports
              </Link>
              <Link href="/docs/compliance/smc" onClick={() => setMobileMenuOpen(false)} className="block px-2 py-1.5 text-sm font-medium text-foreground/80 hover:text-foreground hover:bg-accent rounded-md">
                School Management (SMC)
              </Link>
              <Link href="/docs/compliance/pta" onClick={() => setMobileMenuOpen(false)} className="block px-2 py-1.5 text-sm font-medium text-foreground/80 hover:text-foreground hover:bg-accent rounded-md">
                Parents Teachers Assoc. (PTA)
              </Link>
              <Link href="/p/faculty-details" onClick={() => setMobileMenuOpen(false)} className="block px-2 py-1.5 text-sm font-medium text-foreground/80 hover:text-foreground hover:bg-accent rounded-md">
                Faculty Details (OASIS)
              </Link>
              <Link href="/p/infrastructure-details" onClick={() => setMobileMenuOpen(false)} className="block px-2 py-1.5 text-sm font-medium text-foreground/80 hover:text-foreground hover:bg-accent rounded-md">
                Infrastructure Details
              </Link>
            </div>
          </div>

          {/* Community & Contact Panel */}
          <div>
            <div className="px-2 text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-2">Community &amp; Portals</div>
            <div className="grid gap-1">
              <Link href="/p/get-involved" onClick={() => setMobileMenuOpen(false)} className="block px-2 py-1.5 text-sm font-medium text-foreground/80 hover:text-foreground hover:bg-accent rounded-md">
                Get Involved &amp; Mentorship
              </Link>
              <Link href="/p/notices" onClick={() => setMobileMenuOpen(false)} className="block px-2 py-1.5 text-sm font-medium text-foreground/80 hover:text-foreground hover:bg-accent rounded-md">
                Notices &amp; Bulletins
              </Link>
              <Link href="/p/events" onClick={() => setMobileMenuOpen(false)} className="block px-2 py-1.5 text-sm font-medium text-foreground/80 hover:text-foreground hover:bg-accent rounded-md">
                Events &amp; Celebrations
              </Link>
              <Link href="/p/contact" onClick={() => setMobileMenuOpen(false)} className="block px-2 py-1.5 text-sm font-medium text-foreground/80 hover:text-foreground hover:bg-accent rounded-md">
                Contact Us
              </Link>
              <Link href="/developers" onClick={() => setMobileMenuOpen(false)} className="block px-2 py-1.5 text-sm font-medium text-foreground/80 hover:text-foreground hover:bg-accent rounded-md">
                Developer Support
              </Link>
              <Link href="/student" prefetch={false} onClick={() => setMobileMenuOpen(false)} className="block px-2 py-1.5 text-sm font-medium text-foreground/80 hover:text-foreground hover:bg-accent rounded-md">
                Student Portal
              </Link>
              <Link href="/teacher" prefetch={false} onClick={() => setMobileMenuOpen(false)} className="block px-2 py-1.5 text-sm font-medium text-foreground/80 hover:text-foreground hover:bg-accent rounded-md">
                Teacher Portal
              </Link>
            </div>
          </div>

          {/* Action Buttons Panel */}
          {/* <div className="border-t border-border pt-3 grid grid-cols-2 gap-2">
            <Button variant="outline" asChild className="w-full">
              <Link id="mobile-login-btn" href={`${AUTH_URL}/login`} onClick={() => setMobileMenuOpen(false)}>
                Login
              </Link>
            </Button>
            <Button variant="default" asChild className="w-full">
              <Link id="mobile-signup-btn" href={`${AUTH_URL}/signup`} onClick={() => setMobileMenuOpen(false)}>
                Signup
              </Link>
            </Button>
          </div> */}

        </div>
      )}
    </header>
  )
}
