export type VehicleType = "minibus" | "coaster" | "bus"

export type TripStatus =
  | "scheduled"
  | "boarding"
  | "delayed"
  | "cancelled"
  | "no_service"

export interface Trip {
  id: string
  origin: string
  destination: string
  /** ISO 8601 date and time */
  departureTime: string
  priceEtb: number
  totalSeats: number
  seatsLeft: number
  vehicleType: VehicleType
  vehicleCode: string
  gate: string
  status: TripStatus
  /** ISO 8601 time of the last station update */
  updatedAt: string
}