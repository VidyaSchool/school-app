import Image from "next/image"
import Link from "next/link"
import { InViewRender } from "@/components/in-view-render"
import { Button } from "@/components/ui/button"

/** Home page Mobile App section showcasing app mockups and download link. */
export function MobileAppSection() {
  return (
    <div className="mx-auto w-full max-w-[1380px] px-4 sm:px-6 lg:px-8">
      <InViewRender minHeight="450px" rootMargin="250px 0px">
        <section id="mobile-app" className="w-full mt-16 md:mt-24 pt-8 pb-16 md:pb-24 mb-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            {/* Left — mockup cluster */}
            <div className="flex items-center justify-center select-none">
              <div className="relative flex items-end justify-center w-full max-w-[480px] h-[520px]">
                {/* Bottom-left mockup */}
                <Image
                  src="/assets/mockups/bl.webp"
                  alt="App screen – bottom left"
                  width={486}
                  height={1024}
                  quality={85}
                  sizes="(max-width: 640px) 37vw, 178px"
                  className="absolute bottom-0 left-[2%] w-[37%] h-auto drop-shadow-xl rounded-[18px] rotate-[-6deg] translate-y-3 z-10"
                  draggable={false}
                />
                {/* Centre / main mockup */}
                <Image
                  src="/assets/mockups/wc.webp"
                  alt="App screen – centre"
                  width={486}
                  height={1024}
                  quality={85}
                  sizes="(max-width: 640px) 46vw, 221px"
                  className="relative w-[46%] h-auto drop-shadow-2xl rounded-[22px] z-20"
                  draggable={false}
                />
                {/* Bottom-right mockup */}
                <Image
                  src="/assets/mockups/br.webp"
                  alt="App screen – bottom right"
                  width={486}
                  height={1024}
                  quality={85}
                  sizes="(max-width: 640px) 37vw, 178px"
                  className="absolute bottom-0 right-[2%] w-[37%] h-auto drop-shadow-xl rounded-[18px] rotate-[6deg] translate-y-3 z-10"
                  draggable={false}
                />
                {/* Soft glow behind centre screen */}
                <div className="absolute inset-x-[20%] inset-y-[15%] rounded-full bg-rose-500/10 blur-3xl pointer-events-none z-0" />
              </div>
            </div>

            {/* Right — copy + CTA */}
            <div className="flex flex-col justify-center space-y-7">
              <div>
                <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-foreground leading-tight">
                  Now on Mobile
                </h2>
                <p className="mt-4 text-sm sm:text-base text-muted-foreground leading-relaxed max-w-md">
                  Access assignments, timetables, fee updates, library resources, and live announcements — all from your pocket. The VIDYA School app keeps students, parents, and teachers seamlessly connected.
                </p>
              </div>

              <Button asChild variant="default" size="md" className="self-start">
                <Link href="/downloads">
                  <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                    <polyline points="7 10 12 15 17 10" />
                    <line x1="12" y1="15" x2="12" y2="3" />
                  </svg>
                  <span>Download Now</span>
                </Link>
              </Button>

              <p className="text-[11px] text-muted-foreground/50">
                Free to download · Available for Android 8+ &amp; iOS 14+
              </p>
            </div>
          </div>
        </section>
      </InViewRender>
    </div>
  )
}
