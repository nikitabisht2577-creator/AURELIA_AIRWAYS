import React from "react";
import { useLocation, useNavigate } from "react-router-dom";

function BookingConfirmation() {
  const location = useLocation();
  const navigate = useNavigate();

  const { flight, passenger, bookingId } = location.state || {};

  if (!flight || !passenger) {
    return (
      <div className="confirmation-page">
        <h2>Booking details not found</h2>
        <button onClick={() => navigate("/")}>
          Back to Home
        </button>
      </div>
    );
  }

  return (
    <div className="confirmation-page">
      <div className="confirmation-container">

        <div className="success-icon">✓</div>

        <p className="confirmation-subtitle">
          AURELIA AIRWAYS
        </p>

        <h1>Booking Confirmed!</h1>

        <p>
          Thank you, {passenger.fullName}.
          Your demo booking has been confirmed.
        </p>

        <div className="boarding-pass">

          <div className="ticket-main">

            <div className="ticket-header">
              <h2>AURELIA AIRWAYS</h2>
              <span>BOARDING PASS</span>
            </div>

            <p className="ticket-booking-id">
              BOOKING ID: {bookingId}
            </p>

            <div className="ticket-route">
              <div>
                <h1>{flight.from}</h1>
                <p>FROM</p>
              </div>

              <span className="route-arrow">✈</span>

              <div>
                <h1>{flight.to}</h1>
                <p>TO</p>
              </div>
            </div>

            <div className="ticket-info">
              <div>
                <span>PASSENGER</span>
                <strong>{passenger.fullName}</strong>
              </div>

              <div>
                <span>AIRLINE</span>
                <strong>{flight.airline}</strong>
              </div>

              <div>
                <span>DEPARTURE</span>
                <strong>{flight.departure}</strong>
              </div>

              <div>
                <span>ARRIVAL</span>
                <strong>{flight.arrival}</strong>
              </div>

              <div>
                <span>TRAVEL CLASS</span>
                <strong>{flight.travelClass || "As selected"}</strong>
              </div>

              <div>
                <span>PRICE</span>
                <strong>
                  ₹{Number(flight.price).toLocaleString("en-IN")}
                </strong>
              </div>
            </div>

          </div>

          <div className="ticket-stub">
            <p>YOUR JOURNEY</p>
            <h2>AURELIA</h2>
            <span>TRAVEL IN ELEGANCE</span>
            <div className="ticket-stub-line"></div>
            <strong>{bookingId}</strong>
          </div>

        </div>

        <button onClick={() => window.print()}>
          Print / Save Ticket
        </button>

        <button onClick={() => navigate("/")}>
          Back to Home
        </button>

      </div>
    </div>
  );
}

export default BookingConfirmation;
