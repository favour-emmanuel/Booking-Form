import React from "react";

function AvailableBookings({ bookings }) {
  return (
    <div>
      <h2>Available Bookings</h2>
      {bookings.length === 0 ? (
        <p>No bookings yet.</p>
      ) : (
        <ul>
          {bookings.map((b, index) => (
            <li key={index}>
              {b.date} at {b.time} — {b.guests} guests ({b.occasion})
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default AvailableBookings;
