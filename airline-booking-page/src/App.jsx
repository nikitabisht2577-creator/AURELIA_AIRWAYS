import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import FlightResults from "./pages/FlightResults";
import PassengerDetails from "./pages/PassengerDetails";
import BookingSummary from "./pages/BookingSummary";
import BookingConfirmation from "./pages/BookingConfirmation";
import "./index.css";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/flights" element={<FlightResults />} />
        <Route path="/passenger-details" element={<PassengerDetails />} />
        <Route path="/booking-summary" element={<BookingSummary />} />
        <Route path="/booking-confirmation" element={<BookingConfirmation />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;