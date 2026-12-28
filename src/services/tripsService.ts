import type { Trip } from "@/types/trip"

// Empty while developing (Vite forwards /api). Set it when the server is hosted elsewhere.
const API_URL = import.meta.env.VITE_API_URL ?? ""

export async function getTrips(): Promise<Trip[]> {
  const response = await fetch(`${API_URL}/api/trips`)
  if (!response.ok) throw new Error("Could not load trips")
  return response.json()
}