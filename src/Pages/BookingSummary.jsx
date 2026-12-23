import React from "react";
import { useLocation, useNavigate } from "react-router-dom";

function BookingSummary() {
  const location = useLocation();
  const navigate = useNavigate();

  const { flight, passenger } = location.state || {};

  if (!flight || !passenger) {
    return (
      <div className="booking-summary">
        <h2>Booking details not found</h2>
        <button onClick={() => navigate("/")}>Go Home</button>
      </div>
    );
  }

  const bookingId = `AUR-${Date.now().toString().slice(-8)}`;

  return (
    <div className="booking-summary">
      <div className="summary-container">
        <p className="summary-subtitle">AURELIA AIRWAYS</p>
        <h1>Booking Summary</h1>
        <p>Please review your journey details.</p>

        <div className="summary-section">
          <h2>Booking Reference</h2>
          <p><strong>Booking ID:</strong> {bookingId}</p>
        </div>

        <div className="summary-section">
          <h2>Flight Details</h2>
          <p><strong>Airline:</strong> {flight.airline}</p>
          <p><strong>From:</strong> {flight.from}</p>
          <p><strong>To:</strong> {flight.to}</p>
          <p><strong>Departure:</strong> {flight.departure}</p>
          <p><strong>Arrival:</strong> {flight.arrival}</p>
          <p><strong>Duration:</strong> {flight.duration}</p>
          <p>
            <strong>Travel Class:</strong>{" "}
            {flight.travelClass || "As selected"}
          </p>
          <h3>
            Total Price: ₹{Number(flight.price).toLocaleString("en-IN")}
          </h3>
        </div>

        <div className="summary-section">
          <h2>Passenger Details</h2>
          <p><strong>Name:</strong> {passenger.fullName}</p>
          <p><strong>Email:</strong> {passenger.email}</p>
          <p><strong>Phone:</strong> {passenger.phone}</p>
          <p><strong>Date of Birth:</strong> {passenger.dob}</p>
          <p><strong>Gender:</strong> {passenger.gender}</p>
        </div>

        <button
          onClick={() =>
            navigate("/booking-confirmation", {
              state: { flight, passenger, bookingId },
            })
          }
        >
          Confirm Booking
        </button>
      </div>
    </div>
  );
}

export default BookingSummary;
