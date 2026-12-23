function TravelExperience() {
  return (
    <section className="travel-experience">

      <div className="experience-image">
        <img
          src="https://images.unsplash.com/photo-1540962351504-03099e0a754b?w=1200"
          alt="Luxury airplane experience"
        />
      </div>

      <div className="experience-content">

        <p className="experience-subtitle">
          EXPERIENCE THE EXTRAORDINARY
        </p>

        <h2>
          Travel Beyond
          <span> Ordinary.</span>
        </h2>

        <p className="experience-description">
          Discover a new level of luxury with Aurelia Airways.
          From premium seating to exceptional hospitality,
          every detail is designed around your comfort.
        </p>

        <div className="experience-feature">
          <span>✦</span>
          <div>
            <h3>First Class Experience</h3>
            <p>Relax in beautifully designed premium cabins.</p>
          </div>
        </div>

        <div className="experience-feature">
          <span>◇</span>
          <div>
            <h3>World-Class Dining</h3>
            <p>Enjoy carefully curated onboard dining.</p>
          </div>
        </div>

        <div className="experience-feature">
          <span>◎</span>
          <div>
            <h3>Exceptional Hospitality</h3>
            <p>Experience thoughtful service throughout your journey.</p>
          </div>
        </div>

        <a href="#flights" className="experience-btn">
          Explore Flights →
        </a>

      </div>

    </section>
  );
}

export default TravelExperience;
