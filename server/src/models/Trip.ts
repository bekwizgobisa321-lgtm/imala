import { Schema, model } from "mongoose"

// The same fields as client/src/types/trip.ts
const tripSchema = new Schema(
  {
    id: { type: String, required: true, unique: true },
    origin: { type: String, required: true },
    destination: { type: String, required: true },
    departureTime: { type: String, required: true },
    priceEtb: { type: Number, required: true, min: 0 },
    totalSeats: { type: Number, required: true, min: 0 },
    seatsLeft: { type: Number, required: true, min: 0 },
    vehicleType: { type: String, required: true, enum: ["minibus", "coaster", "bus"] },
    vehicleCode: { type: String, required: true },
    gate: { type: String, required: true },
    status: {
      type: String,
      required: true,
      enum: ["scheduled", "boarding", "delayed", "cancelled", "no_service"],
    },
    updatedAt: { type: String, required: true },
  },
  { versionKey: false },
)

export const TripModel = model("Trip", tripSchema)