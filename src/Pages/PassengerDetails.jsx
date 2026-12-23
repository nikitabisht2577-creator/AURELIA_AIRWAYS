import React from "react";
import { useLocation, useNavigate } from "react-router-dom";

function PassengerDetails() {
  const location = useLocation();
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();

    const passenger = {
      fullName: e.target.fullName.value,
      email: e.target.email.value,
      phone: e.target.phone.value,
      dob: e.target.dob.value,
      gender: e.target.gender.value,
    };

    navigate("/booking-summary", {
      state: {
        flight: location.state?.flight,
        passenger: passenger,
      },
    });
  };

  return (
    <div className="passenger-page">
      <div className="passenger-container">
        <p className="passenger-subtitle">
          COMPLETE YOUR JOURNEY
        </p>

        <h1>Passenger Details</h1>
        <p>Please enter passenger information below.</p>

        <form onSubmit={handleSubmit}>
          <label>Full Name</label>
          <input
            type="text"
            name="fullName"
            placeholder="Enter full name"
            required
          />

          <label>Email Address</label>
          <input
            type="email"
            name="email"
            placeholder="Enter email address"
            required
          />

          <label>Phone Number</label>
          <input
            type="tel"
            name="phone"
            placeholder="Enter phone number"
            pattern="[0-9]{10}"
            required
          />

          <label>Date of Birth</label>
          <input type="date" name="dob" required />

          <label>Gender</label>
          <select name="gender" required defaultValue="">
            <option value="" disabled>Select gender</option>
            <option value="Female">Female</option>
            <option value="Male">Male</option>
            <option value="Other">Other</option>
            <option value="Prefer not to say">
              Prefer not to say
            </option>
          </select>

          <button type="submit">Continue</button>
        </form>
      </div>
    </div>
  );
}

export default PassengerDetails;
