import React, { useReducer, useState } from "react";
import BookingForm from "./components/BookingForm";

// Initialize times
export const initializeTimes = () => {
  return ["17:00", "18:00", "19:00", "20:00", "21:00"];
};

// Reducer
export const updateTimes = (state, action) => {
  switch (action.type) {
    case "UPDATE_TIMES":
      return state;
    default:
      return state;
  }
};

function App() {
  const [availableTimes, dispatch] = useReducer(
    updateTimes,
    [],
    initializeTimes,
  );

  const [bookingData, setBookingData] = useState(null);

  return (
    <>
      <header>
        <h1>Reserve a Table</h1>
        <p>Fill in the details to reserve a table</p>
      </header>

      <main>
        <section>
          {!bookingData ? (
            <BookingForm
              availableTimes={availableTimes}
              dispatch={dispatch}
              setBookingData={setBookingData}
            />
          ) : (
            <section className="confirmation-card">
              <h2>Booking Confirmed 🎉</h2>
              <p>
                <strong>Date:</strong> {bookingData.date}
              </p>
              <p>
                <strong>Time:</strong> {bookingData.time}
              </p>
              <p>
                <strong>Guests:</strong> {bookingData.guests}
              </p>
              <p>
                <strong>Occasion:</strong> {bookingData.occasion}
              </p>

              <button onClick={() => setBookingData(null)}>
                Book Another Table
              </button>
            </section>
          )}
        </section>
      </main>

      <footer>
        <p>© 2026 Little Lemon</p>
      </footer>
    </>
  );
}

export default App;
