"use client"

import * as React from "react"
import Link from "next/link"
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
} from "@/components/ui/navigation-menu"
import { cn } from "@/lib/utils"

interface ListItemProps extends React.ComponentPropsWithoutRef<"a"> {
  title: string
  prefetch?: boolean
}

const EXTERNAL_REDIRECT_PREFIXES = ["/student", "/teacher", "/erp", "/admin", "/login", "/signup"]

const ListItem = React.forwardRef<HTMLAnchorElement, ListItemProps>(
  ({ className, title, children, href, prefetch, ...props }, ref) => {
    const targetHref = href || "/"
    const resolvedPrefetch =
      prefetch !== undefined
        ? prefetch
        : EXTERNAL_REDIRECT_PREFIXES.some((prefix) => targetHref === prefix || targetHref.startsWith(`${prefix}/`))
          ? false
          : undefined

    return (
      <li className="list-none">
        <NavigationMenuLink asChild>
          <Link
            href={targetHref}
            prefetch={resolvedPrefetch}
            ref={ref}
            className={cn(
              "block select-none rounded-md p-3 leading-none no-underline outline-none transition-colors hover:bg-accent hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground",
              className
            )}
            {...props}
          >
            <div className="text-sm font-medium leading-none text-foreground">{title}</div>
            <p className="line-clamp-2 text-xs leading-normal text-muted-foreground mt-1">
              {children}
            </p>
          </Link>
        </NavigationMenuLink>
      </li>
    )
  }
)
ListItem.displayName = "ListItem"

export default function DesktopNav() {
  return (
    <NavigationMenu>
      <NavigationMenuList className="gap-1">
        {/* About Us Dropdown */}
        <NavigationMenuItem>
          <NavigationMenuTrigger className="rounded-md px-3 py-1.5 text-sm font-medium text-foreground dark:text-white hover:text-foreground dark:hover:text-white hover:bg-muted/70 dark:hover:bg-white/10 transition-colors">
            About
          </NavigationMenuTrigger>
          <NavigationMenuContent>
            <ul className="grid w-[400px] gap-3 p-4 md:w-[500px] md:grid-cols-2 lg:w-[640px]">
              <ListItem href="/p/about-vidyaschool" title="About VidyaSchool">
                Inaugurated in 2009, providing holistic CBSE education to 1000+ students.
              </ListItem>
              <ListItem href="/p/principals-message" title="Principal's Message">
                Educational philosophy and welcoming address from the Principal.
              </ListItem>
              <ListItem href="/p/vision-and-mission" title="Vision & Mission">
                Our core foundational pillars to Educate, Empower, and Transform.
              </ListItem>
              <ListItem href="/p/leadership" title="Leadership & Governance">
                Distinguished educational trustees, directorate, and school leadership.
              </ListItem>
              <ListItem href="/torch-bearers" title="Torch Bearers">
                Meet the visionary mentors and founders guiding VIDYA School.
              </ListItem>
              <ListItem href="/sponsors" title="Sponsors & Partners">
                Corporate and philanthropic partners empowering our digital classrooms.
              </ListItem>
            </ul>
          </NavigationMenuContent>
        </NavigationMenuItem>

        {/* Academics Dropdown */}
        <NavigationMenuItem>
          <NavigationMenuTrigger className="rounded-md px-3 py-1.5 text-sm font-medium text-foreground dark:text-white hover:text-foreground dark:hover:text-white hover:bg-muted/70 dark:hover:bg-white/10 transition-colors">
            Academics
          </NavigationMenuTrigger>
          <NavigationMenuContent>
            <ul className="grid w-[400px] gap-3 p-4 md:w-[500px] md:grid-cols-2 lg:w-[640px]">
              <ListItem href="/docs/academics/curriculum" title="Curriculum Overview">
                Holistic CBSE curriculum framework and continuous evaluations.
              </ListItem>
              <ListItem href="/p/subjects" title="Academic Subjects">
                Core and skill subjects from Primary to Senior Secondary levels.
              </ListItem>
              <ListItem href="/docs/academics/syllabus" title="Curriculum Syllabus">
                Unit-wise competency syllabus aligned with NCERT and NEP.
              </ListItem>
              <ListItem href="/docs/academics/textbooks" title="Prescribed Textbooks">
                Authentic NCERT and CBSE learning materials provided to students.
              </ListItem>
              <ListItem href="/docs/academics/examinations" title="Examinations & Assessments">
                Periodic reviews, term-end exams, and pre-board simulations.
              </ListItem>
              <ListItem href="/docs/academics/academic-calendar" title="Academic Calendar">
                Term schedules, holidays, examinations, and annual milestone dates.
              </ListItem>
              <ListItem href="/docs/academics/results" title="Board Results & Honors">
                100% board pass percentage and academic distinction awards.
              </ListItem>
            </ul>
          </NavigationMenuContent>
        </NavigationMenuItem>

        {/* Campus & Life Dropdown */}
        <NavigationMenuItem>
          <NavigationMenuTrigger className="rounded-md px-3 py-1.5 text-sm font-medium text-foreground dark:text-white hover:text-foreground dark:hover:text-white hover:bg-muted/70 dark:hover:bg-white/10 transition-colors">
            Campus & Life
          </NavigationMenuTrigger>
          <NavigationMenuContent>
            <ul className="grid w-[400px] gap-3 p-4 md:w-[500px] md:grid-cols-2 lg:w-[640px]">
              <ListItem href="/p/infrastructure" title="Campus Infrastructure">
                Digital smart classrooms, athletic fields, and modern school facilities.
              </ListItem>
              <ListItem href="/p/laboratories" title="Science Laboratories">
                Modern Physics, Chemistry, Biology, and Computer Science laboratories.
              </ListItem>
              <ListItem href="/p/library" title="Library Resource Centre">
                Over 10,000 volumes, e-learning stations, and reading circles.
              </ListItem>
              <ListItem href="/p/sports" title="Sports & Physical Ed">
                Football, cricket pitches, basketball courts, and athletics training.
              </ListItem>
              <ListItem href="/p/robotics" title="Robotics & STEM Hub">
                Lego STEM arena, micro-controllers, coding, and annual Tech Fest.
              </ListItem>
              <ListItem href="/p/arts-and-music" title="Arts, Dance & Music">
                Visual arts studio, classical Indian music, and theater drama academy.
              </ListItem>
              <ListItem href="/p/student-life" title="Student Life at VIDYA">
                Four house system, hot meals, health care, and student council.
              </ListItem>
              <ListItem href="/p/clubs" title="Clubs & Activities">
                Robotics, Eco Crusaders, Literary & Debating Society, and excursions.
              </ListItem>
            </ul>
          </NavigationMenuContent>
        </NavigationMenuItem>

        {/* Admissions Dropdown */}
        <NavigationMenuItem>
          <NavigationMenuTrigger className="rounded-md px-3 py-1.5 text-sm font-medium text-foreground dark:text-white hover:text-foreground dark:hover:text-white hover:bg-muted/70 dark:hover:bg-white/10 transition-colors">
            Admissions
          </NavigationMenuTrigger>
          <NavigationMenuContent>
            <ul className="grid w-[400px] gap-3 p-4 md:w-[500px] md:grid-cols-2 lg:w-[600px]">
              <ListItem href="/docs/admissions/process" title="Admission Process">
                Step-by-step registration guidelines and document verification.
              </ListItem>
              <ListItem href="/docs/admissions/eligibility" title="Eligibility Criteria">
                Age requirements and prerequisites across Nursery to Class XI.
              </ListItem>
              <ListItem href="/docs/academics/fee-structure" title="Fee Structure & Scholarships">
                Subsidized community tuition and 100% full sponsorship opportunities.
              </ListItem>
              <ListItem href="/docs/faqs" title="Admissions FAQs">
                Frequently asked questions regarding admissions, timings, and buses.
              </ListItem>
            </ul>
          </NavigationMenuContent>
        </NavigationMenuItem>

        {/* Disclosures Dropdown */}
        <NavigationMenuItem>
          <NavigationMenuTrigger className="rounded-md px-3 py-1.5 text-sm font-medium text-foreground dark:text-white hover:text-foreground dark:hover:text-white hover:bg-muted/70 dark:hover:bg-white/10 transition-colors">
            Disclosures
          </NavigationMenuTrigger>
          <NavigationMenuContent>
            <ul className="grid w-[400px] gap-3 p-4 md:w-[500px] md:grid-cols-2 lg:w-[640px]">
              <ListItem href="/docs/compliance/mandatory-disclosure" title="Mandatory Public Disclosure">
                CBSE Appendix IX compliance, SARAS credentials, and disclosures.
              </ListItem>
              <ListItem href="/docs/compliance/affiliation" title="CBSE Affiliation Status">
                Senior Secondary English-medium CBSE affiliation status details.
              </ListItem>
              <ListItem href="/docs/compliance/certificates" title="Compliance Certificates">
                Building safety, fire safety, water hygiene, and recognition NOCs.
              </ListItem>
              <ListItem href="/docs/compliance/annual-report" title="Annual Reports">
                Annual review of institutional operations, academics, and activities.
              </ListItem>
              <ListItem href="/docs/compliance/smc" title="School Management (SMC)">
                Governing committee composition, executive members, and roles.
              </ListItem>
              <ListItem href="/docs/compliance/pta" title="Parents Teachers Assoc. (PTA)">
                Collaborative parent-teacher engagement, forums, and PTM schedules.
              </ListItem>
              <ListItem href="/p/faculty-details" title="Faculty Details (OASIS)">
                Official teacher count, qualifications, and student-teacher ratios.
              </ListItem>
              <ListItem href="/p/infrastructure-details" title="Infrastructure Details">
                Campus land specs, classroom dimensions, and safety measures.
              </ListItem>
            </ul>
          </NavigationMenuContent>
        </NavigationMenuItem>

        {/* Community & Get Involved Dropdown */}
        <NavigationMenuItem>
          <NavigationMenuTrigger className="rounded-md px-3 py-1.5 text-sm font-medium text-foreground dark:text-white hover:text-foreground dark:hover:text-white hover:bg-muted/70 dark:hover:bg-white/10 transition-colors">
            Community
          </NavigationMenuTrigger>
          <NavigationMenuContent>
            <ul className="grid w-[400px] gap-3 p-4 md:w-[500px] md:grid-cols-2 lg:w-[600px]">
              <ListItem href="/p/get-involved" title="Get Involved & Mentorship">
                Join the VIDYA MITR mentoring program, workshops, and visits.
              </ListItem>
              <ListItem href="/p/events" title="Events & Celebrations">
                Tech Fest, Lit Fest, National Days, and cultural celebrations.
              </ListItem>
              <ListItem href="/p/notices" title="Notices & Bulletins">
                Official notifications, calendar updates, and parent circulars.
              </ListItem>
              <ListItem href="/p/contact" title="Contact Us">
                Campus coordinates, phone lines, visiting hours, and inquiry form.
              </ListItem>
              <ListItem href="/developers" title="Developer Support">
                Connect with the developer team and access technical support.
              </ListItem>
              <ListItem href="/student" title="Student Portal">
                Access homework, attendance, fee desk, and academic notices.
              </ListItem>
              <ListItem href="/teacher" title="Teacher Portal">
                Class management, attendance marking, and grading tools.
              </ListItem>
            </ul>
          </NavigationMenuContent>
        </NavigationMenuItem>
      </NavigationMenuList>
    </NavigationMenu>
  )
}
