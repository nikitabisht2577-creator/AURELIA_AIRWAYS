import React from "react";

function Navbar() {
  return (
    <nav className="navbar">
      <div className="logo">
        AURELIA<span> AIRWAYS</span>
      </div>

      <div className="nav-links">
        <a href="/">Home</a>
        <a href="#flights">Flights</a>
        <a href="#destinations">Destinations</a>
        <a href="#experience">Experience</a>
      </div>

      <button className="login-btn">
        Sign In
      </button>
    </nav>
  );
}

export default Navbar;
