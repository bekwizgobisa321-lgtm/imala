import type { Trip, TripStatus } from "@/types/trip"

export type DisplayStatus = TripStatus | "full"

export function getDisplayStatus(trip: Trip): DisplayStatus {
  if (trip.status === "cancelled" || trip.status === "no_service") return trip.status
  if (trip.seatsLeft <= 0) return "full"
  return trip.status
}

export function isRunning(trip: Trip): boolean {
  return trip.status !== "cancelled" && trip.status !== "no_service"
}