import dynamic from "next/dynamic"
import Link from "next/link"
import { ArrowRight } from "lucide-react"
import { InViewRender } from "@/components/in-view-render"
import { Button } from "@/components/ui/button"

const SchoolGallery = dynamic(() => import("@/components/school-gallery"))

/** Home page Our School section displaying the campus photo gallery. */
export function OurSchoolSection() {
  return (
    <div className="mx-auto w-full max-w-[1380px] px-4 sm:px-6 lg:px-8">
      <section id="students" className="w-full py-6 md:py-10">
        <InViewRender
          defer
          minHeight="540px"
          rootMargin="150px 0px"
          fallback={<div className="h-[540px] w-full" aria-hidden="true" />}
        >
          <SchoolGallery />
        </InViewRender>

        {/* View Gallery Button (SSR-rendered for immediate crawlability and zero shift) */}
        <div className="flex items-center justify-center mt-8 sm:mt-10 md:mt-12">
          <Button asChild variant="default" size="md">
            <Link href="/gallery">
              <span>View Gallery</span>
              <ArrowRight className="size-4" />
            </Link>
          </Button>
        </div>
      </section>
    </div>
  )
}
