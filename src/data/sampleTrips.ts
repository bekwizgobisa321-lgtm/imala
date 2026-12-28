import type { Trip } from "@/types/trip"

const now = Date.now()

// en-CA formats a date as YYYY-MM-DD
const today = new Intl.DateTimeFormat("en-CA", {
  timeZone: "Africa/Addis_Ababa",
}).format(now)

const at = (time: string) => `${today}T${time}:00+03:00`
const minutesAgo = (minutes: number) =>
  new Date(now - minutes * 60_000).toISOString()

type Row = [
  destination: string,
  time: string,
  priceEtb: number,
  vehicleType: Trip["vehicleType"],
  totalSeats: number,
  seatsLeft: number,
  vehicleCode: string,
  gate: string,
  status: Trip["status"],
  updatedMinutesAgo: number,
]

const rows: Row[] = [
  ["Addis Ababa", "06:30", 180, "minibus", 12, 3, "OR-3-12485", "1", "boarding", 8],
  ["Jimma", "07:15", 450, "bus", 60, 0, "OR-3-40712", "3", "scheduled", 12],
  ["Ambo", "08:00", 160, "coaster", 28, 14, "OR-3-22930", "2", "scheduled", 22],
  ["Welkite", "09:30", 150, "minibus", 12, 7, "OR-3-18064", "4", "delayed", 15],
  ["Nekemte", "10:00", 650, "bus", 0, 0, "—", "—", "no_service", 34],
  ["Addis Ababa", "11:45", 200, "coaster", 28, 19, "OR-3-27351", "1", "scheduled", 75],
  ["Jimma", "13:30", 420, "coaster", 28, 9, "OR-3-25588", "3", "cancelled", 48],
  ["Ambo", "16:00", 170, "minibus", 12, 12, "OR-3-19427", "2", "scheduled", 140],
]

export const sampleTrips: Trip[] = rows.map(
  (
    [destination, time, priceEtb, vehicleType, totalSeats, seatsLeft, vehicleCode, gate, status, age],
    index,
  ) => ({
    id: `trip-${index + 1}`,
    origin: "Woliso",
    destination,
    departureTime: at(time),
    priceEtb,
    totalSeats,
    seatsLeft,
    vehicleType,
    vehicleCode,
    gate,
    status,
    updatedAt: minutesAgo(age),
  }),
)