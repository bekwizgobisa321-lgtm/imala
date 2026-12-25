import { sampleTrips } from "@/data/sampleTrips"
import type { Trip } from "@/types/trip"

const FAKE_DELAY_MS = 600

export async function getTrips(): Promise<Trip[]> {
  // Later: fetch(`${import.meta.env.VITE_API_URL}/api/trips`),
  // throw if the response is not ok, then return the JSON.
  await new Promise((resolve) => setTimeout(resolve, FAKE_DELAY_MS))
  return sampleTrips.map((trip) => ({ ...trip }))
}