
import Link from "next/link";

type Room = {
  id: string | number;
  name: string;
  building: string;
  capacity: number;
};

function getRoomImage(name: string) {
  const roomName = name.toLowerCase();

  if (roomName.includes("lecture") || roomName.includes("class")) {
    return "https://images.unsplash.com/photo-1509062522246-3755977927d7?w=1000&q=85";
  }

  if (roomName.includes("meeting") || roomName.includes("conference")) {
    return "https://images.unsplash.com/photo-1497366811353-6870744d04b2?w=1000&q=85";
  }

  if (roomName.includes("library") || roomName.includes("study")) {
    return "https://images.unsplash.com/photo-1507842217343-583bb7270b66?w=1000&q=85";
  }

  if (roomName.includes("computer") || roomName.includes("lab")) {
    return "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=1000&q=85";
  }

  if (roomName.includes("seminar")) {
    return "https://images.unsplash.com/photo-1517502884422-41eaead166d4?w=1000&q=85";
  }

  return "https://images.unsplash.com/photo-1497366754035-f200968a6e72?w=1000&q=85";
}

export default function RoomCard({ room }: { room: Room }) {
  return (
    <article className="overflow-hidden rounded-2xl border border-blue-100 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-lg">
      <div className="h-48 overflow-hidden bg-blue-100">
        <img
          src={getRoomImage(room.name)}
          alt={`Photograph of ${room.name}`}
          className="h-full w-full object-cover transition duration-500 hover:scale-105"
        />
      </div>

      <div className="p-5">
        <p className="text-xs font-bold uppercase tracking-wide text-blue-600">
          {room.building}
        </p>

        <h3 className="mt-2 text-lg font-bold text-slate-800">
          {room.name}
        </h3>

        <p className="mt-3 text-sm text-slate-500">
          👥 Capacity: {room.capacity} people
        </p>

        <Link
          href={`/rooms/${room.id}`}
          className="mt-5 block rounded-lg bg-blue-600 px-4 py-3 text-center text-sm font-bold text-white hover:bg-blue-700"
        >
          View Room Details
        </Link>
      </div>
    </article>
  );
}
