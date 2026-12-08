
# CampusRooms 🏫

CampusRooms is a campus room booking web application that allows students to explore available rooms, check booking availability, and reserve spaces conveniently.

## Features

- Browse available campus rooms.
- View room details and capacity.
- Search for rooms.
- Filter rooms by building and capacity.
- Select booking dates and time slots.
- Reserve campus rooms.
- Maximum of four bookings per room, date, and time slot.
- View personal bookings.
- Cancel existing bookings.
- Save bookings using browser local storage.
- Responsive interface for different screen sizes.

## Technologies Used

- Next.js
- React
- TypeScript
- Tailwind CSS
- JavaScript
- Browser Local Storage

## Getting Started

Clone the repository:

```bash
git clone https://github.com/sulaymanshukurah1004-beep/campus-room.git
```

Move into the project folder:

```bash
cd campus-room
```

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

Open http://localhost:3000 in your browser.

## Project Structure

```text
campus/
├── app/
│   ├── booking/
│   ├── data/
│   ├── my-bookings/
│   ├── rooms/
│   ├── globals.css
│   ├── layout.tsx
│   └── page.tsx
├── components/
│   ├── BookingContext.tsx
│   └── RoomCard.tsx
├── package.json
└── README.md
```

## Booking Information

Bookings are stored in the user's browser using Local Storage.

This project currently uses frontend storage and does not have a central database.

## Author

Student Project

## Purpose

Developed as an educational project to demonstrate frontend development and room reservation functionality.
