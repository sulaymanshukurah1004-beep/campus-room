
"use client";

import Link from "next/link";
import { useBookings } from "@/components/BookingContext";

export default function MyBookingsPage() {
  const { bookings, cancelBooking } = useBookings();

  return (
    <main className="min-h-screen bg-[#f0f8ff]">
      <nav className="border-b border-blue-100 bg-white px-5 py-4">
        <div className="mx-auto flex max-w-5xl items-center justify-between">
          <Link href="/" className="text-2xl font-bold text-blue-700">
            Campus<span className="text-sky-400">Rooms</span>
          </Link>
          <Link href="/" className="text-sm font-semibold text-blue-700">
            ← Back to Rooms
          </Link>
        </div>
      </nav>

      <section className="mx-auto max-w-5xl px-5 py-10">
        <h1 className="text-3xl font-bold text-slate-800">My Bookings</h1>
        <p className="mt-2 text-slate-500">
          View and manage your room reservations.
        </p>

        {bookings.length === 0 ? (
          <div className="mt-8 rounded-2xl border border-blue-100 bg-white p-10 text-center shadow-sm">
            <div className="text-5xl">📅</div>
            <h2 className="mt-4 text-xl font-bold text-slate-800">
              No bookings yet
            </h2>
            <p className="mt-2 text-sm text-slate-500">
              Your room reservations will appear here.
            </p>
            <Link
              href="/"
              className="mt-5 inline-block rounded-lg bg-blue-600 px-5 py-3 text-sm font-bold text-white hover:bg-blue-700"
            >
              Explore Rooms
            </Link>
          </div>
        ) : (
          <div className="mt-7 space-y-4">
            {bookings.map((booking) => (
              <article
                key={booking.id}
                className="rounded-xl border border-blue-100 bg-white p-5 shadow-sm"
              >
                <div className="flex flex-wrap items-start justify-between gap-4">
                  <div>
                    <h2 className="text-lg font-bold text-slate-800">
                      {booking.roomName}
                    </h2>
                    <p className="mt-2 text-sm text-slate-600">
                      Student: {booking.studentName}
                    </p>
                    <p className="mt-1 text-sm text-slate-600">
                      Date: {booking.date}
                    </p>
                    <p className="mt-1 text-sm text-slate-600">
                      Time: {booking.timeSlot}
                    </p>
                    <p className="mt-1 text-sm text-slate-600">
                      Purpose: {booking.purpose}
                    </p>
                  </div>

                  <button
                    onClick={() => {
                      if (window.confirm("Are you sure you want to cancel this booking?")) {
                        cancelBooking(booking.id);
                      }
                    }}
                    className="rounded-lg border border-red-200 px-4 py-2 text-sm font-semibold text-red-600 hover:bg-red-50"
                  >
                    Cancel Booking
                  </button>
                </div>
              </article>
            ))}
          </div>
        )}
      </section>
    </main>
  );
}
