import React from "react";
import { useLocation } from "react-router-dom";
import { useNavigate } from "react-router-dom";

function FlightResults() {
  const location = useLocation();
  const navigate = useNavigate();

  const searchData = location.state || {};

  const from = searchData.from || "Delhi";
  const to = searchData.to || "Paris";
  const date = searchData.date || "";
  const travelClass = searchData.travelClass || "Economy";

  const flightData = [
    {
      id: 1,
      airline: "Aurelia Premium",
      departure: "06:00 AM",
      arrival: "11:30 AM",
      duration: "8h 30m",
      price: 45000,
    },
    {
      id: 2,
      airline: "Aurelia Business",
      departure: "10:00 AM",
      arrival: "03:30 PM",
      duration: "8h 30m",
      price: 58000,
    },
    {
      id: 3,
      airline: "Aurelia Royal",
      departure: "08:00 PM",
      arrival: "01:30 AM",
      duration: "8h 30m",
      price: 65000,
    },
  ];

  const flights = flightData.map((flight) => ({
    ...flight,
    from,
    to,
    price:
      travelClass === "Business"
        ? flight.price * 1.5
        : travelClass === "First Class"
        ? flight.price * 2
        : flight.price,
  }));

  return (
    <div className="flight-results">
      <div className="results-heading">
        <p>YOUR JOURNEY BEGINS HERE</p>
        <h1>Available Flights</h1>
        <span>
          {from} → {to}
          {date && ` | ${date}`}
          {" | "}{travelClass}
        </span>
      </div>

      <div className="flight-list">
        {flights.map((flight) => (
          <div className="flight-card" key={flight.id}>
            <div className="flight-airline">
              <h3>{flight.airline}</h3>
              <span>Premium Experience</span>
            </div>

            <div className="flight-time">
              <h3>{flight.departure}</h3>
              <p>{flight.from}</p>
            </div>

            <div className="flight-duration">
              <span>{flight.duration}</span>
              <div className="flight-line"></div>
              <small>Non-stop</small>
            </div>

            <div className="flight-time">
              <h3>{flight.arrival}</h3>
              <p>{flight.to}</p>
            </div>

            <div className="flight-price">
              <h2>
                ₹{flight.price.toLocaleString("en-IN")}
              </h2>
              <button
                onClick={()=>navigate("/passenger-details",{
                    state: {flight, searchData}
                })}
              >
                Select Flight
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default FlightResults;
