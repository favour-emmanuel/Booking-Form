import { render, screen, fireEvent } from "@testing-library/react";
import BookingForm from "./BookingForm";

const mockDispatch = jest.fn();

test("Renders the booking form heading", () => {
  render(<BookingForm availableTimes={["17:00"]} dispatch={mockDispatch} />);
  expect(screen.getByText("Reserve a Table")).toBeInTheDocument();
});

test("Validates required fields", () => {
  render(<BookingForm availableTimes={["17:00"]} dispatch={mockDispatch} />);

  fireEvent.click(screen.getByText("Book Table"));

  expect(screen.getByText("Date is required")).toBeInTheDocument();
});

test("Guests input has correct attributes", () => {
  render(<BookingForm availableTimes={["17:00"]} dispatch={mockDispatch} />);

  const guestsInput = screen.getByLabelText("Number of Guests");
  expect(guestsInput).toHaveAttribute("min", "1");
  expect(guestsInput).toHaveAttribute("max", "10");
});
