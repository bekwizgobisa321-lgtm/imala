import mongoose from "mongoose"
// Reuses the website's sample trips, so the data is written in only one place
import { sampleTrips } from "../../client/src/data/sampleTrips.js"
import { connectDatabase } from "../src/db.js"
import { TripModel } from "../src/models/Trip.js"

await connectDatabase()

// Update a trip if its id exists, otherwise add it. Safe to run again.
await TripModel.bulkWrite(
  sampleTrips.map((trip) => ({
    updateOne: { filter: { id: trip.id }, update: { $set: trip }, upsert: true },
  })),
)

console.log(`Saved ${sampleTrips.length} trips to MongoDB`)
await mongoose.disconnect()