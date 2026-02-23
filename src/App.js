import React, { useState } from "react";
import BookingForm from "./components/BookingForm";
import AvailableBookings from "./components/AvailableBookings";

function App() {
  const [bookings, setBookings] = useState([]);

  return (
    <div>
      <h1>Little Lemon Booking Page</h1>

      {/* 1 & 2. Booking form */}
      <BookingForm bookings={bookings} setBookings={setBookings} />

      {/* 2. Component for viewing available bookings */}
      <AvailableBookings bookings={bookings} />
    </div>
  );
}

export default App;
