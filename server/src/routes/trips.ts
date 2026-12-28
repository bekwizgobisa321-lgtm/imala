import { Router } from "express"
import { TripModel } from "../models/Trip.js"

export const tripsRouter = Router()

// GET /api/trips: every trip, earliest first
tripsRouter.get("/", async (_request, response) => {
  // "-_id" leaves out MongoDB's own id, so the data matches the React Trip type
  const trips = await TripModel.find().select("-_id").sort({ departureTime: 1 }).lean()
  response.json(trips)
})