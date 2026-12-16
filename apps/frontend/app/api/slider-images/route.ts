import { NextRequest, NextResponse } from "next/server"

const BACKEND_URL = (
  process.env.BACKEND_URL ||
  process.env.NEXT_PUBLIC_BACKEND_URL ||
  (process.env.NODE_ENV === "production" ? "https://api.vidyaschool.com" : "http://localhost:8000")
).replace(/\/+$/, "")

export async function GET(req: NextRequest) {
  const role = req.nextUrl.searchParams.get("role") || "all"

  try {
    const res = await fetch(`${BACKEND_URL}/api/slider/images?role=${encodeURIComponent(role)}`, {
      headers: { Accept: "application/json" },
      next: { revalidate: 60 },
      signal: AbortSignal.timeout(2500),
    })

    if (res.ok) {
      const data = await res.json()
      if (Array.isArray(data)) {
        return NextResponse.json(data, {
          headers: {
            "Cache-Control": "public, s-maxage=60, stale-while-revalidate=300",
          },
        })
      }
    }
  } catch {
    // Backend unavailable — return empty list with 200 so client uses static fallback cleanly with zero console errors
  }

  return NextResponse.json([], {
    status: 200,
    headers: {
      "Cache-Control": "public, s-maxage=30, stale-while-revalidate=120",
    },
  })
}
