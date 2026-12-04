import dynamic from "next/dynamic"
import type { Metadata } from "next"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { HeroVideo } from "@/components/hero-video"
import { HeroSection } from "@/components/hero-section"
import { InViewRender } from "@/components/in-view-render"
import { AboutSection } from "@/components/about-section"
import { OurSchoolSection } from "@/components/our-school-section"
import { MobileAppSection } from "@/components/mobile-app-section"

export const metadata: Metadata = {
  title: "VIDYA School | Empowering Minds, Shaping Futures",
  description:
    "Welcome to VIDYA School - academic excellence meets holistic development with modern labs, arts programs, and vibrant student community.",
}

const OurWings = dynamic(() => import("@/components/our-wings"), {
  loading: () => <div className="w-full h-[440px] rounded-3xl bg-muted/20 animate-pulse" />,
})

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen bg-background overflow-x-clip">
      <Header />

      <main className="flex-1 flex flex-col">
        <HeroVideo />

        {/* Our Wings Section (full-bleed clothesline stage) */}
        <InViewRender minHeight="450px" rootMargin="200px 0px" className="w-full">
          <OurWings />
        </InViewRender>

        <HeroSection offsetHeader={false} />

        <AboutSection />

        <OurSchoolSection />

        <MobileAppSection />
      </main>

      <Footer />
    </div>
  )
}
