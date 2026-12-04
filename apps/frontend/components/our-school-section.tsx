import dynamic from "next/dynamic"
import { InViewRender } from "@/components/in-view-render"
import { Separator } from "@/components/section-separator"

const SchoolGallery = dynamic(() => import("@/components/school-gallery"))

/** Home page Our School section with decorative heading separator and photo gallery. */
export function OurSchoolSection() {
  return (
    <div className="mx-auto w-full max-w-[1380px] px-4 sm:px-6 lg:px-8">
      <Separator
        variant="split"
        design="classic"
        title="Our School"
        textTransform="uppercase"
        className="pt-16 sm:pt-24 pb-6 my-4"
      />

      <InViewRender minHeight="540px" rootMargin="250px 0px">
        <section id="students" className="w-full py-6 md:py-10">
          <SchoolGallery />
        </section>
      </InViewRender>
    </div>
  )
}
