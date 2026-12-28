import express from "express"
import { connectDatabase, isDatabaseConnected } from "./db.js"
import { bookingsRouter } from "./routes/bookings.js"
import { tripsRouter } from "./routes/trips.js"

const app = express()
const port = Number(process.env.PORT) || 4000

app.use(express.json())

// A quick way to check that the server and database are alive
app.get("/api/health", (_request, response) => {
  response.json({
    ok: true,
    service: "imala-server",
    database: isDatabaseConnected() ? "connected" : "disconnected",
  })
})

app.use("/api/trips", tripsRouter)
app.use("/api/bookings", bookingsRouter)

// Connect to the database first, then accept requests
try {
  await connectDatabase()
  console.log("Connected to MongoDB")
} catch (error) {
  console.error("Could not connect to MongoDB:", error instanceof Error ? error.message : error)
  process.exit(1)
}

app.listen(port, (error) => {
  if (error) throw error
  console.log(`Imala server running on http://localhost:${port}`)
})