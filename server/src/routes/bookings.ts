import { randomInt } from "node:crypto"
import { Router } from "express"
import { BookingModel } from "../models/Booking.js"
import { TripModel } from "../models/Trip.js"

export const bookingsRouter = Router()

// No 0/O or 1/I, so a code is easy to read aloud
const LETTERS = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789"
const makeCode = () => "IM-" + Array.from({ length: 6 }, () => LETTERS[randomInt(LETTERS.length)]).join("")

// Returns the cleaned details, or an error message. Never trust what a browser sends.
function readDetails(body: Record<string, unknown>) {
  const { tripId, seats, paymentStatus } = body
  const name = typeof body.name === "string" ? body.name.trim() : ""
  const phone = typeof body.phone === "string" ? body.phone.replace(/[\s-]/g, "") : ""

  if (typeof tripId !== "string" || !tripId) return "Choose a trip."
  if (name.length < 2 || name.length > 80) return "Enter your full name."
  if (!/^(\+251|0)[79]\d{8}$/.test(phone)) return "Enter a phone number like 0912345678."
  if (typeof seats !== "number" || !Number.isInteger(seats) || seats < 1 || seats > 4) {
    return "Choose 1 to 4 seats."
  }
  if (paymentStatus !== "cash_at_station" && paymentStatus !== "demo_paid") {
    return "Choose how you will pay."
  }
  return { tripId, name, phone, seats, paymentStatus: paymentStatus as "cash_at_station" | "demo_paid" }
}

// POST /api/bookings
bookingsRouter.post("/", async (request, response) => {
  const details = readDetails(request.body ?? {})
  if (typeof details === "string") {
    response.status(400).json({ error: details })
    return
  }

  // Check and take the seats in one step, so two people can't get the same last seat
  const trip = await TripModel.findOneAndUpdate(
    {
      id: details.tripId,
      status: { $nin: ["cancelled", "no_service"] },
      seatsLeft: { $gte: details.seats },
    },
    { $inc: { seatsLeft: -details.seats }, $set: { updatedAt: new Date().toISOString() } },
    { returnDocument: "after" },
  )
  if (!trip) {
    response.status(409).json({ error: "Not enough seats left on this trip." })
    return
  }

  try {
    const saved = await BookingModel.create({
      ...details,
      code: makeCode(),
      createdAt: new Date().toISOString(),
    })
    const { _id, ...booking } = saved.toObject()
    response.status(201).json(booking)
  } catch (error) {
    // Saving failed, so give the seats back
    await TripModel.updateOne({ id: details.tripId }, { $inc: { seatsLeft: details.seats } })
    throw error
  }
})