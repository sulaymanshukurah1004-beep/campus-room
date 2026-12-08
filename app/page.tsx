
"use client";

import { useState } from "react";
import Link from "next/link";
import { rooms } from "./data/data";
import RoomCard from "@/components/RoomCard";

export default function HomePage() {
  const [search, setSearch] = useState("");
  const [building, setBuilding] = useState("All");
  const [capacity, setCapacity] = useState("All");

  const buildings = [
    "All",
    ...Array.from(new Set(rooms.map((room) => room.building))),
  ];

  const filteredRooms = rooms.filter((room) => {
    const matchesSearch = room.name
      .toLowerCase()
      .includes(search.toLowerCase());

    const matchesBuilding =
      building === "All" || room.building === building;

    const matchesCapacity =
      capacity === "All" ||
      (capacity === "Small" && room.capacity <= 10) ||
      (capacity === "Medium" && room.capacity > 10 && room.capacity <= 25) ||
      (capacity === "Large" && room.capacity > 25);

    return matchesSearch && matchesBuilding && matchesCapacity;
  });

  return (
    <main className="min-h-screen bg-[#f0f8ff] text-slate-800">
      <nav className="border-b border-blue-100 bg-white">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4">
          <Link href="/" className="text-2xl font-extrabold text-blue-700">
            Campus<span className="text-sky-400">Rooms</span>
          </Link>

          <Link
            href="/my-bookings"
            className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-semibold text-white hover:bg-blue-700"
          >
            My Bookings
          </Link>
        </div>
      </nav>

      <section className="mx-auto max-w-7xl px-5 py-8">
        <div className="rounded-2xl bg-gradient-to-r from-blue-700 to-sky-500 px-7 py-9 text-white shadow-md">
          <p className="mb-2 text-sm font-medium text-blue-100">
            YOUR CAMPUS SPACE, MADE SIMPLE
          </p>
          <h1 className="text-3xl font-extrabold md:text-4xl">
            Find Your Perfect Study Space.
          </h1>
          <p className="mt-3 max-w-xl text-sm leading-6 text-blue-50">
            Discover comfortable campus rooms, check availability, and reserve
            your preferred space with ease.
          </p>
          <a
            href="#rooms"
            className="mt-5 inline-block rounded-lg bg-white px-5 py-2.5 text-sm font-bold text-blue-700 hover:bg-blue-50"
          >
            Explore Rooms →
          </a>
        </div>
      </section>

      <section id="rooms" className="mx-auto max-w-7xl px-5 pb-12">
        <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="text-2xl font-bold">Available Rooms</h2>
            <p className="mt-1 text-sm text-slate-500">
              Choose a space that works for you.
            </p>
          </div>
          <span className="rounded-full bg-blue-100 px-4 py-2 text-sm font-semibold text-blue-700">
            {filteredRooms.length} rooms found
          </span>
        </div>

        <div className="mb-7 grid gap-3 rounded-xl border border-blue-100 bg-white p-4 shadow-sm md:grid-cols-3">
          <input
            type="text"
            placeholder="Search for a room..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full rounded-lg border border-slate-200 bg-slate-50 px-4 py-3 text-sm outline-none focus:border-blue-500"
          />

          <select
            value={building}
            onChange={(e) => setBuilding(e.target.value)}
            className="w-full rounded-lg border border-slate-200 bg-slate-50 px-4 py-3 text-sm outline-none focus:border-blue-500"
          >
            {buildings.map((item) => (
              <option key={item} value={item}>
                {item === "All" ? "All Buildings" : item}
              </option>
            ))}
          </select>

          <select
            value={capacity}
            onChange={(e) => setCapacity(e.target.value)}
            className="w-full rounded-lg border border-slate-200 bg-slate-50 px-4 py-3 text-sm outline-none focus:border-blue-500"
          >
            <option value="All">All Capacities</option>
            <option value="Small">Small (1–10 people)</option>
            <option value="Medium">Medium (11–25 people)</option>
            <option value="Large">Large (26+ people)</option>
          </select>
        </div>

        {filteredRooms.length > 0 ? (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {filteredRooms.map((room) => (
              <RoomCard key={room.id} room={room} />
            ))}
          </div>
        ) : (
          <div className="rounded-xl border border-blue-100 bg-white px-5 py-12 text-center">
            <h3 className="text-lg font-bold">No rooms found</h3>
            <p className="mt-2 text-sm text-slate-500">
              Try another search or change your filters.
            </p>
          </div>
        )}
      </section>

      <footer className="border-t border-blue-100 bg-white px-5 py-5 text-center text-sm text-slate-500">
        © {new Date().getFullYear()} CampusRooms. Making campus bookings easier.
      </footer>
    </main>
  );
}
