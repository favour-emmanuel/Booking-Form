// components/BookingForm.js
import React, { useState } from "react";

function BookingForm({ bookings, setBookings }) {
  const [formData, setFormData] = useState({
    date: "",
    time: "",
    guests: 1,
    occasion: "Birthday",
  });

  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setError("");

    if (!formData.date || !formData.time) {
      alert("Please fill in all required fields.");
      return;
    }

    // Check for double booking
    const conflict = bookings.some(
      (b) => b.date === formData.date && b.time === formData.time,
    );

    if (conflict) {
      setError(
        "⚠ This date and time is already booked. Please choose another.",
      );
      return;
    }

    // Add new booking to shared state
    setBookings([...bookings, formData]);
    setSubmitted(true);
  };

  return (
    <div>
      <h2>Little Lemon Table Booking</h2>

      {submitted ? (
        <h2>✅ Reservation confirmed!</h2>
      ) : (
        <form onSubmit={handleSubmit}>
          {error && <p style={{ color: "red" }}>{error}</p>}

          <label>
            Choose Date:
            <input
              type="date"
              name="date"
              value={formData.date}
              onChange={handleChange}
              required
            />
          </label>
          <br />

          <label>
            Choose Time:
            <input
              type="time"
              name="time"
              value={formData.time}
              onChange={handleChange}
              required
            />
          </label>
          <br />

          <label>
            Number of Guests:
            <input
              type="number"
              name="guests"
              min="1"
              max="10"
              value={formData.guests}
              onChange={handleChange}
            />
          </label>
          <br />

          <label>
            Occasion:
            <select
              name="occasion"
              value={formData.occasion}
              onChange={handleChange}
            >
              <option>Birthday</option>
              <option>Anniversary</option>
            </select>
          </label>
          <br />

          <button type="submit">Book Table</button>
        </form>
      )}
    </div>
  );
}

export default BookingForm;
