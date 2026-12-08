
"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import { rooms } from "../../data/data";

type Room = {
  id: string | number;
  name: string;
  building: string;
  capacity: number;
  description?: string;
};

function getRoomImage(name: string) {
  const roomName = name.toLowerCase();

  if (roomName.includes("lecture") || roomName.includes("class")) {
    return "https://images.unsplash.com/photo-1509062522246-3755977927d7?w=1200&q=85";
  }

  if (roomName.includes("meeting") || roomName.includes("conference")) {
    return "https://images.unsplash.com/photo-1497366811353-6870744d04b2?w=1200&q=85";
  }

  if (roomName.includes("library") || roomName.includes("study")) {
    return "https://images.unsplash.com/photo-1507842217343-583bb7270b66?w=1200&q=85";
  }

  if (roomName.includes("computer") || roomName.includes("lab")) {
    return "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=1200&q=85";
  }

  if (roomName.includes("seminar")) {
    return "https://images.unsplash.com/photo-1517502884422-41eaead166d4?w=1200&q=85";
  }

  return "https://images.unsplash.com/photo-1497366754035-f200968a6e72?w=1200&q=85";
}

export default function RoomDetailsPage() {
  const params = useParams();
  const roomId = String(params.id);

  const room = (rooms as Room[]).find(
    (item) => String(item.id) === roomId
  );

  if (!room) {
    return (
      <main className="min-h-screen bg-slate-50 p-8">
        <div className="mx-auto max-w-3xl rounded-2xl bg-white p-8 text-center shadow-sm">
          <h1 className="text-2xl font-bold text-slate-800">
            Room not found
          </h1>
          <p className="mt-3 text-slate-600">
            This room may no longer be available.
          </p>
          <Link
            href="/"
            className="mt-6 inline-block rounded-lg bg-blue-600 px-5 py-3 text-white"
          >
            Back to Home
          </Link>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-slate-50 px-4 py-8">
      <div className="mx-auto max-w-5xl">
        <Link href="/" className="mb-6 inline-block text-blue-600 hover:underline">
          ← Back to Rooms
        </Link>

        <div className="overflow-hidden rounded-2xl bg-white shadow-sm">
          <img
            src={getRoomImage(room.name)}
            alt={room.name}
            className="h-72 w-full object-cover sm:h-96"
          />

          <div className="p-6 sm:p-8">
            <p className="text-sm font-semibold uppercase tracking-wide text-blue-600">
              {room.building}
            </p>

            <h1 className="mt-2 text-3xl font-bold text-slate-900">
              {room.name}
            </h1>

            <p className="mt-4 text-slate-600">
              {room.description || "A comfortable campus space available for student bookings."}
            </p>

            <div className="mt-6 rounded-xl bg-blue-50 p-4">
              <p className="text-sm text-slate-500">Room capacity</p>
              <p className="mt-1 text-2xl font-bold text-slate-900">
                {room.capacity} people
              </p>
            </div>

            <Link
              href={`/booking?roomId=${room.id}`}
              className="mt-8 inline-block rounded-xl bg-blue-600 px-7 py-3 font-semibold text-white transition hover:bg-blue-700"
            >
              Book This Room
            </Link>
          </div>
        </div>
      </div>
    </main>
  );
}
