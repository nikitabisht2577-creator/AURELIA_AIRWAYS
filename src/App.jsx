import { HashRouter, Routes, Route } from "react-router-dom";
import Home from "./Pages/Home";
import FlightResults from "./Pages/FlightResults";
import PassengerDetails from "./Pages/PassengerDetails";
import BookingSummary from "./Pages/BookingSummary";
import BookingConfirmation from "./Pages/BookingConfirmation";
import "./index.css";

function App() {
  return (
    <HashRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/flights" element={<FlightResults />} />
        <Route path="/passenger-details" element={<PassengerDetails />} />
        <Route path="/booking-summary" element={<BookingSummary />} />
        <Route path="/booking-confirmation" element={<BookingConfirmation />} />
      </Routes>
    </HashRouter>
  );
}

export default App;
