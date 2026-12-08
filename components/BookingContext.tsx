
"use client";

import {
  createContext,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";

export type Booking = {
  id: string;
  roomId: string;
  roomName: string;
  studentName: string;
  date: string;
  timeSlot: string;
  purpose: string;
};

type BookingContextType = {
  bookings: Booking[];
  getBookedCount: (roomId: string, date: string, timeSlot: string) => number;
  addBooking: (booking: Omit<Booking, "id">) => boolean;
  cancelBooking: (id: string) => void;
};

const BookingContext = createContext<BookingContextType | undefined>(undefined);

export function BookingProvider({ children }: { children: ReactNode }) {
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    try {
      const saved = localStorage.getItem("campusBookings");
      if (saved) setBookings(JSON.parse(saved));
    } catch {
      console.error("Could not load bookings");
    }
    setLoaded(true);
  }, []);

  useEffect(() => {
    if (loaded) {
      localStorage.setItem("campusBookings", JSON.stringify(bookings));
    }
  }, [bookings, loaded]);

  const getBookedCount = (
    roomId: string,
    date: string,
    timeSlot: string
  ) =>
    bookings.filter(
      (booking) =>
        booking.roomId === roomId &&
        booking.date === date &&
        booking.timeSlot === timeSlot
    ).length;

  const addBooking = (booking: Omit<Booking, "id">): boolean => {
    if (getBookedCount(booking.roomId, booking.date, booking.timeSlot) >= 4) {
      return false;
    }

    const newBooking: Booking = {
      ...booking,
      id: crypto.randomUUID(),
    };

    setBookings((previous) => [...previous, newBooking]);
    return true;
  };

  const cancelBooking = (id: string) => {
    setBookings((previous) =>
      previous.filter((booking) => booking.id !== id)
    );
  };

  return (
    <BookingContext.Provider
      value={{ bookings, getBookedCount, addBooking, cancelBooking }}
    >
      {children}
    </BookingContext.Provider>
  );
}

export function useBookings() {
  const context = useContext(BookingContext);

  if (!context) {
    throw new Error("useBookings must be used inside BookingProvider");
  }

  return context;
}
