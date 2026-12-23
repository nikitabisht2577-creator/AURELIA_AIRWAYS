import React from "react";
import { useNavigate } from "react-router-dom";
import { useState } from "react";
import Navbar from "../components/Navbar";
import PopularDestinations from "../components/PopularDestinations";
import SpecialOffers from "../components/SpecialOffers";
import WhyChoose from "../components/WhyChoose";
import TravelExperience from "../components/TravelExperience";
import CustomerReview from "../components/CustomerReview";
import Footer from "../components/Footer";

function Home() {
  const navigate = useNavigate();
  const [from, setFrom] = useState("Delhi");
  const [to, setTo] = useState("");
  const [date, setDate] = useState("");
  const [travelClass, setTravelClass] = useState("Economy");
  return (
    <div className="home">
      <Navbar />

      <section className="hero">
        <div className="hero-content">
          <p className="subtitle">
            DISCOVER THE WORLD IN LUXURY
          </p>

          <h1>
            Journey Beyond <br />
            <span>Expectations.</span>
          </h1>

          <p className="hero-text">
            Experience exceptional journeys,
            comfort and unforgettable destinations.
          </p>

          <a href="#flights" className="explore-btn">
            Explore Flights →
          </a>
        </div>
      </section>

      <section className="booking-section" id="flights">
        <h2>Where would you like to go?</h2>

        <div className="booking-form">
          <input
            placeholder="From"
            value={from}
            onChange={(e) => setFrom(e.target.value)}
          />

          <input
            placeholder="To"
            value={to}
            onChange={(e) => setTo(e.target.value)}
          />

          <input
            type="date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
          />

          <select
            value={travelClass}
            onChange={(e) => setTravelClass(e.target.value)}
          >
            <option>Economy</option>
            <option>Business</option>
            <option>First Class</option>
          </select>

          <button
            onClick={() =>
              navigate("/flights", {
                state: { from, to, date, travelClass }
              })
            }
          >
            Search Flights
          </button>
        </div>
      </section>
      <PopularDestinations />
      <SpecialOffers />
      <WhyChoose />
      <TravelExperience />
      <CustomerReview />
      <Footer />
    </div>
  );
}

export default Home;
