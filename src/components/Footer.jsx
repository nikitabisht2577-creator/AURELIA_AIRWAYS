import React from "react";

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container">

        <div className="footer-about">
          <h2>AURELIA AIRWAYS</h2>
          <p>
            Experience luxury in every journey.
            Discover the world with comfort,
            elegance and exceptional service.
          </p>
        </div>

        <div className="footer-links">
          <h3>Quick Links</h3>
          <a href="/">Home</a>
          <a href="#destinations">Destinations</a>
          <a href="#offers">Special Offers</a>
          <a href="#reviews">Reviews</a>
        </div>

        <div className="footer-links">
          <h3>Support</h3>
          <a href="#contact">Contact Us</a>
          <a href="#help">Help Center</a>
          <a href="#faq">FAQs</a>
        </div>

        <div className="footer-contact">
          <h3>Contact</h3>
          <p>Email: support@aureliaairways.com</p>
          <p>Phone: +91 98765 43210</p>
          <p>Delhi, India</p>
        </div>

      </div>

      <div className="footer-bottom">
        <p>© 2026 Aurelia Airways. All Rights Reserved.</p>
      </div>
    </footer>
  );
}

export default Footer;
