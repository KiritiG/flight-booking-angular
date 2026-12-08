# Angular Capstone Project – Flight Booking

A module-based Angular + TypeScript flight booking application with JSON Server backend.

## Requirements
- Node.js (LTS)
- Angular CLI 16
- Visual Studio Code

## Setup

Open a terminal in this project folder and run:

```bash
npm install
```

### Terminal 1 – start the backend

```bash
npm run server
```

The JSON Server API runs at `http://localhost:1020`.

### Terminal 2 – start Angular

```bash
npm start
```

Open `http://localhost:4200`.

Keep both terminals running while using the application.

## Routes
- `/book` – Book a flight
- `/view` – View and delete bookings

## API endpoints
- `GET http://localhost:1020/flights`
- `POST http://localhost:1020/bookings`
- `PATCH http://localhost:1020/flights/:id`
- `GET http://localhost:1020/bookings`
- `DELETE http://localhost:1020/bookings/:id`

## Business rules implemented
- Passenger name is required.
- Ticket count is required and must be at least 1.
- Flight ID must match `AAA-999`, for example `IND-105`.
- Flight must exist and must not be cancelled.
- Requested ticket count cannot exceed available seats.
- Total fare = flight fare × ticket count.
- On successful booking, available seats are reduced.
- Delete is enabled only when booking amount is below ₹5,000.

## Important notes
- The sample `db.json` contains demo flights and bookings. Change the sample data if your supplied capstone ZIP contains a different flight data schema.
- The screenshots specify the endpoint port and the main behavior, but do not show every backend field name. This implementation uses `flightId`, `availableSeats`, `fare`, `status`, `passengerName`, `noOfTickets`, and `amount`.
- For a real production system, booking creation and seat decrement should be performed atomically on the backend to prevent two users from booking the same last seat at the same time.
