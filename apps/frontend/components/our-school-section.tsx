import dynamic from "next/dynamic"
import { InViewRender } from "@/components/in-view-render"

const SchoolGallery = dynamic(() => import("@/components/school-gallery"))

/** Home page Our School section displaying the campus photo gallery. */
export function OurSchoolSection() {
  return (
    <div className="mx-auto w-full max-w-[1380px] px-4 sm:px-6 lg:px-8">
      <InViewRender minHeight="540px" rootMargin="250px 0px">
        <section id="students" className="w-full py-6 md:py-10">
          <SchoolGallery />
        </section>
      </InViewRender>
    </div>
  )
}
