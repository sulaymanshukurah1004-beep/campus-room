
"use client";

import { Suspense, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import Link from "next/link";
import { rooms } from "../../data/data";
import { useBookings } from "@/components/BookingContext";

function RoomDetailsContent() {
  const params = useParams();
  const router = useRouter();
  const { getBookedCount } = useBookings();

  const room = rooms.find((item) => String(item.id) === String(params.id));

  const [date, setDate] = useState("");
  const [timeSlot, setTimeSlot] = useState("9:00 AM - 11:00 AM");

  const timeSlots = [
    "9:00 AM - 11:00 AM",
    "11:00 AM - 1:00 PM",
    "1:00 PM - 3:00 PM",
    "3:00 PM - 5:00 PM",
  ];

  if (!room) {
    return (
      <main className="min-h-screen bg-[#f0f8ff] p-10 text-center">
        <h1 className="text-2xl font-bold text-slate-800">Room not found</h1>
        <Link href="/" className="mt-5 inline-block text-blue-600">
          Back to rooms
        </Link>
      </main>
    );
  }

  const bookedCount = date
    ? getBookedCount(String(room.id), date, timeSlot)
    : 0;

  const availableSpaces = 4 - bookedCount;

  return (
    <main className="min-h-screen bg-[#f0f8ff]">
      <nav className="border-b border-blue-100 bg-white px-5 py-4">
        <div className="mx-auto flex max-w-5xl items-center justify-between">
          <Link href="/" className="text-2xl font-extrabold text-blue-700">
            Campus<span className="text-sky-400">Rooms</span>
          </Link>
          <Link href="/my-bookings" className="text-sm font-semibold text-blue-700">
            My Bookings
          </Link>
        </div>
      </nav>

      <section className="mx-auto max-w-5xl px-5 py-10">
        <Link href="/" className="text-sm font-semibold text-blue-600">
          ← Back to rooms
        </Link>

        <div className="mt-5 grid gap-7 md:grid-cols-2">
          <div className="flex min-h-64 items-center justify-center rounded-2xl bg-gradient-to-br from-blue-100 to-sky-200">
            <span className="text-8xl">🏫</span>
          </div>

          <div className="rounded-2xl border border-blue-100 bg-white p-6 shadow-sm">
            <p className="text-sm font-semibold uppercase text-blue-600">
              {room.building}
            </p>

            <h1 className="mt-2 text-3xl font-bold text-slate-800">
              {room.name}
            </h1>

            <p className="mt-4 text-slate-600">
              Capacity: <strong>{room.capacity} people</strong>
            </p>

            <div className="mt-7 border-t border-slate-100 pt-5">
              <h2 className="text-lg font-bold">Book this room</h2>

              <label className="mt-4 block text-sm font-semibold">
                Select date
              </label>
              <input
                type="date"
                min={new Date().toLocaleDateString("en-CA")}
                value={date}
                onChange={(e) => setDate(e.target.value)}
                className="mt-2 w-full rounded-lg border border-slate-200 bg-slate-50 p-3 outline-none focus:border-blue-500"
              />

              <label className="mt-4 block text-sm font-semibold">
                Select time
              </label>
              <select
                value={timeSlot}
                onChange={(e) => setTimeSlot(e.target.value)}
                className="mt-2 w-full rounded-lg border border-slate-200 bg-slate-50 p-3 outline-none focus:border-blue-500"
              >
                {timeSlots.map((slot) => (
                  <option key={slot} value={slot}>
                    {slot}
                  </option>
                ))}
              </select>

              <p className="mt-4 text-sm text-slate-600">
                {date
                  ? `${availableSpaces} of 4 booking spaces available for this slot.`
                  : "Choose a date to check availability."}
              </p>

              <button
                disabled={!date || availableSpaces <= 0}
                onClick={() =>
                  router.push(
                    `/booking?roomId=${encodeURIComponent(String(room.id))}&date=${encodeURIComponent(date)}&timeSlot=${encodeURIComponent(timeSlot)}`
                  )
                }
                className="mt-5 w-full rounded-lg bg-blue-600 px-4 py-3 font-bold text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:bg-slate-300"
              >
                Continue to Booking
              </button>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}

export default function RoomDetailsPage() {
  return (
    <Suspense fallback={<div className="p-10 text-center">Loading room...</div>}>
      <RoomDetailsContent />
    </Suspense>
  );
}
