import type { Metadata } from "next"
import { DevelopersClient } from "./developers-client"

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://vidyaschool.com"
const ankitImage = "https://avatars.githubusercontent.com/u/167751294?v=4"
const surajImage = "https://avatars.githubusercontent.com/u/142398597?v=4"

export const metadata: Metadata = {
  title: "Developers & Creators | VidyaSchool",
  description:
    "Meet the developers and creators of VidyaSchool (vidyaschool.com): Ankit K. Mandal (Lead Full-Stack Architect) and Suraj Gola (Lead UI/UX Developer).",
  alternates: {
    canonical: "/developers",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  openGraph: {
    title: "Developers & Creators of VidyaSchool",
    description:
      "Meet Ankit K. Mandal and Suraj Gola, the developers and architects behind VidyaSchool (vidyaschool.com).",
    url: `${siteUrl}/developers`,
    type: "profile",
    images: [
      {
        url: ankitImage,
        width: 460,
        height: 460,
        alt: "Ankit K. Mandal - Lead Full-Stack Architect & Creator of VidyaSchool",
      },
      {
        url: surajImage,
        width: 460,
        height: 460,
        alt: "Suraj Gola - Lead UI/UX Developer & Co-Creator of VidyaSchool",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Developers & Creators of VidyaSchool",
    description:
      "Meet Ankit K. Mandal and Suraj Gola, the developers and architects behind VidyaSchool (vidyaschool.com).",
    images: [ankitImage, surajImage],
  },
}

const structuredData = {
  "@context": "https://schema.org",
  "@type": "ProfilePage",
  name: "Developers & Creators of VidyaSchool",
  url: `${siteUrl}/developers`,
  primaryImageOfPage: {
    "@type": "ImageObject",
    url: ankitImage,
  },
  mainEntity: [
    {
      "@type": "Person",
      name: "Ankit K. Mandal",
      jobTitle: "Lead Full-Stack Architect & Creator of VidyaSchool",
      description:
        "Full-stack software architect specializing in Next.js 16, React 19, TypeScript, and interactive web animation systems.",
      image: ankitImage,
      url: `${siteUrl}/developers`,
      email: "mailto:work.ankit.mail@gmail.com",
      homeLocation: {
        "@type": "Place",
        name: "Gurgaon, India",
      },
      worksFor: {
        "@type": "EducationalOrganization",
        name: "VIDYA School",
        url: siteUrl,
      },
      sameAs: [
        "https://github.com/ankit-blazeneuro",
        "https://www.linkedin.com/in/iamankitkm",
        "https://ankit.blazeneuro.com",
      ],
    },
    {
      "@type": "Person",
      name: "Suraj Gola",
      jobTitle: "Lead UI/UX Developer & Co-Creator of VidyaSchool",
      description:
        "Full-stack developer and UI/UX engineer specializing in Next.js, React, Tailwind CSS, and responsive digital portal experiences.",
      image: surajImage,
      url: `${siteUrl}/developers`,
      email: "mailto:ask.surajgola@gmail.com",
      homeLocation: {
        "@type": "Place",
        name: "Gurgaon, India",
      },
      worksFor: {
        "@type": "EducationalOrganization",
        name: "VIDYA School",
        url: siteUrl,
      },
      sameAs: [
        "https://github.com/surajgola00",
        "https://www.linkedin.com/in/surajgola/",
        "https://todfodcoders.vercel.app/surajgola",
      ],
    },
  ],
}

export default function DevelopersPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />
      <DevelopersClient />
    </>
  )
}
