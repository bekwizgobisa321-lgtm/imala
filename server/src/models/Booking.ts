import { Schema, model } from "mongoose"

const bookingSchema = new Schema(
  {
    code: { type: String, required: true, unique: true },
    tripId: { type: String, required: true },
    name: { type: String, required: true },
    phone: { type: String, required: true },
    seats: { type: Number, required: true, min: 1, max: 4 },
    // Mock only: demo_paid is not a real payment
    paymentStatus: { type: String, required: true, enum: ["cash_at_station", "demo_paid"] },
    createdAt: { type: String, required: true },
  },
  { versionKey: false },
)

export const BookingModel = model("Booking", bookingSchema)