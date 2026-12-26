import { Navigate, Route, Routes } from "react-router-dom"

import { Footer } from "@/components/layout/Footer"
import { Navbar } from "@/components/layout/Navbar"
import { BoardPage } from "@/pages/BoardPage"
import { BookingPage } from "@/pages/BookingPage"
import { HomePage } from "@/pages/HomePage"
import { WorkerPage } from "@/pages/WorkerPage"

export default function App() {
  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <div className="flex-1">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/departures" element={<BoardPage />} />
          <Route path="/book/:tripId" element={<BookingPage />} />
          <Route path="/worker" element={<WorkerPage />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </div>
      <Footer />
    </div>
  )
}