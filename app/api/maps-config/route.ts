import { NextResponse } from "next/server"

export async function GET() {
  // Return the Google Maps API key from server-side
  // This allows us to control access and add rate limiting if needed
  const apiKey = process.env.GOOGLE_MAPS_API_KEY || ""

  return NextResponse.json({ apiKey })
}
