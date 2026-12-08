
"use client";

import { Suspense, useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { rooms } from "../data/data";
import { useBookings } from "@/components/BookingContext";

function BookingForm() {
  const params = useSearchParams();
  const router = useRouter();
  const { addBooking, getBookedCount } = useBookings();

  const roomId = params.get("roomId") || "";
  const room = rooms.find((item) => String(item.id) === roomId);

  const [studentName, setStudentName] = useState("");
  const [purpose, setPurpose] = useState("");
  const [date, setDate] = useState(params.get("date") || "");
  const [timeSlot, setTimeSlot] = useState(
    params.get("timeSlot") || "9:00 AM - 11:00 AM"
  );
  const [message, setMessage] = useState("");

  const slots = [
    "9:00 AM - 11:00 AM",
    "11:00 AM - 1:00 PM",
    "1:00 PM - 3:00 PM",
    "3:00 PM - 5:00 PM",
  ];

  if (!room) {
    return (
      <div className="rounded-xl bg-white p-8 text-center">
        <h2 className="text-xl font-bold">Room not found</h2>
        <Link href="/" className="mt-4 inline-block text-blue-600">
          Return home
        </Link>
      </div>
    );
  }

  function handleBooking() {
    if (!studentName.trim() || !purpose.trim() || !date) {
      setMessage("Please complete all the fields.");
      return;
    }

    const success = addBooking({
      roomId: String(room.id),
      roomName: room.name,
      studentName: studentName.trim(),
      date,
      timeSlot,
      purpose: purpose.trim(),
    });

    if (!success) {
      setMessage("Sorry, this time slot is fully booked. Choose another.");
      return;
    }

    router.push("/my-bookings");
  }

  const available = date
    ? 4 - getBookedCount(String(room.id), date, timeSlot)
    : 4;

  return (
    <div className="mx-auto max-w-2xl rounded-2xl border border-blue-100 bg-white p-6 shadow-sm">
      <p className="text-sm font-bold text-blue-600">ROOM RESERVATION</p>
      <h1 className="mt-2 text-2xl font-bold text-slate-800">
        Complete Your Booking
      </h1>
      <p className="mt-2 text-slate-500">
        Reserve your preferred campus space.
      </p>

      <div className="mt-6 rounded-xl bg-blue-50 p-4">
        <p className="text-sm text-blue-600">Selected room</p>
        <h2 className="mt-1 text-lg font-bold">{room.name}</h2>
        <p className="text-sm text-slate-600">{room.building}</p>
      </div>

      <div className="mt-5 space-y-4">
        <div>
          <label className="text-sm font-semibold">Student name</label>
          <input
            value={studentName}
            onChange={(e) => setStudentName(e.target.value)}
            placeholder="Enter your full name"
            className="mt-2 w-full rounded-lg border border-slate-200 p-3 outline-none focus:border-blue-500"
          />
        </div>

        <div>
          <label className="text-sm font-semibold">Booking date</label>
          <input
            type="date"
            min={new Date().toLocaleDateString("en-CA")}
            value={date}
            onChange={(e) => setDate(e.target.value)}
            className="mt-2 w-full rounded-lg border border-slate-200 p-3 outline-none focus:border-blue-500"
          />
        </div>

        <div>
          <label className="text-sm font-semibold">Time slot</label>
          <select
            value={timeSlot}
            onChange={(e) => setTimeSlot(e.target.value)}
            className="mt-2 w-full rounded-lg border border-slate-200 p-3 outline-none focus:border-blue-500"
          >
            {slots.map((slot) => (
              <option key={slot}>{slot}</option>
            ))}
          </select>
          <p className="mt-2 text-sm text-slate-500">
            {available} of 4 booking spaces available.
          </p>
        </div>

        <div>
          <label className="text-sm font-semibold">Purpose of booking</label>
          <textarea
            value={purpose}
            onChange={(e) => setPurpose(e.target.value)}
            placeholder="e.g. Group study, project meeting..."
            rows={3}
            className="mt-2 w-full rounded-lg border border-slate-200 p-3 outline-none focus:border-blue-500"
          />
        </div>

        {message && (
          <p className="rounded-lg bg-red-50 p-3 text-sm text-red-600">
            {message}
          </p>
        )}

        <button
          onClick={handleBooking}
          disabled={!date || available <= 0}
          className="w-full rounded-lg bg-blue-600 p-3 font-bold text-white hover:bg-blue-700 disabled:bg-slate-300"
        >
          Confirm Booking
        </button>

        <Link
          href={`/rooms/${room.id}`}
          className="block text-center text-sm font-semibold text-slate-500"
        >
          Go back
        </Link>
      </div>
    </div>
  );
}

export default function BookingPage() {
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
      <section className="px-5 py-10">
        <Suspense fallback={<p className="text-center">Loading booking form...</p>}>
          <BookingForm />
        </Suspense>
      </section>
    </main>
  );
}
