import { useState } from "react";

function BookingForm({ availableTimes, dispatch, setBookingData }) {
  const [formData, setFormData] = useState({
    date: "",
    time: "",
    guests: 1,
    occasion: "Birthday",
  });

  const [errors, setErrors] = useState({});

  const validate = () => {
    let newErrors = {};

    if (!formData.date) newErrors.date = "Date is required";
    if (!formData.time) newErrors.time = "Time is required";
    if (formData.guests < 1 || formData.guests > 10)
      newErrors.guests = "Guests must be between 1 and 10";

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (validate()) {
      setBookingData(formData);
    }
  };

  return (
    <section>
      <form onSubmit={handleSubmit}>
        <label htmlFor="date">Choose Date</label>
        <input
          type="date"
          id="date"
          value={formData.date}
          onChange={(e) => setFormData({ ...formData, date: e.target.value })}
        />
        {errors.date && <p className="error">{errors.date}</p>}

        <label htmlFor="time">Choose Time</label>
        <select
          id="time"
          value={formData.time}
          onChange={(e) => setFormData({ ...formData, time: e.target.value })}
        >
          <option value="">Select Time</option>
          {availableTimes.map((time) => (
            <option key={time} value={time}>
              {time}
            </option>
          ))}
        </select>
        {errors.time && <p className="error">{errors.time}</p>}

        <label htmlFor="guests">Number of Guests</label>
        <input
          type="number"
          id="guests"
          min="1"
          max="10"
          value={formData.guests}
          onChange={(e) =>
            setFormData({ ...formData, guests: Number(e.target.value) })
          }
        />
        {errors.guests && <p>{errors.guests}</p>}

        <label htmlFor="occasion">Occasion</label>
        <select
          id="occasion"
          value={formData.occasion}
          onChange={(e) =>
            setFormData({ ...formData, occasion: e.target.value })
          }
        >
          <option value="Birthday">Birthday</option>
          <option value="Anniversary">Anniversary</option>
          <option value="Teams Meet">Teams Meet</option>
        </select>
        <button type="submit">Book Table</button>
      </form>
    </section>
  );
}

export default BookingForm;
